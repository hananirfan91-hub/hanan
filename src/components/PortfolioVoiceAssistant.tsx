import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId, Project } from '../types';
import { PROJECTS } from '../data/portfolioData';
import { STARTER_PROMPTS } from '../data/assistantKnowledgeBase';
import { queryPortfolioAssistant, AssistantReply } from '../lib/assistantEngine';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Send,
  X,
  Sparkles,
  RotateCcw,
  ArrowUpRight,
  ExternalLink,
  MessageSquare,
} from 'lucide-react';

interface PortfolioVoiceAssistantProps {
  onNavigate: (page: PageId) => void;
  onSelectProject: (project: Project) => void;
}

interface ChatMessage {
  uid: string;
  role: 'user' | 'assistant';
  text: string;
  reply?: AssistantReply;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionInstanceLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort?: () => void;
}

type SpeechRecognitionConstructorLike = new () => SpeechRecognitionInstanceLike;

function getSpeechRecognitionConstructor(): SpeechRecognitionConstructorLike | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructorLike;
    webkitSpeechRecognition?: SpeechRecognitionConstructorLike;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

function createInitialGreeting(): ChatMessage {
  return {
    uid: 'assistant-welcome',
    role: 'assistant',
    text: "Hi! I'm Hanan Irfan's interactive portfolio assistant. Ask me via voice or text about his projects, KFUEIT education, certifications, SEO/AEO/GEO expertise, or how to connect.",
    reply: {
      id: 'welcome',
      title: 'Portfolio Voice & Q&A Assistant',
      answer:
        "Hi! I'm Hanan Irfan's interactive portfolio assistant. Ask me via voice or text about his projects, KFUEIT education, certifications, SEO/AEO/GEO expertise, or how to connect.",
      spokenSummary:
        "Hi! I'm Hanan Irfan's portfolio assistant. Ask me about his projects, education, certifications, or how to connect.",
      followUps: STARTER_PROMPTS.slice(0, 3),
      matched: true,
    },
  };
}

export const PortfolioVoiceAssistant: React.FC<PortfolioVoiceAssistantProps> = ({
  onNavigate,
  onSelectProject,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [createInitialGreeting()]);
  const [inputValue, setInputValue] = useState('');
  const [voiceOutputEnabled, setVoiceOutputEnabled] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingMessageUid, setSpeakingMessageUid] = useState<string | null>(null);
  const [voiceStatusNote, setVoiceStatusNote] = useState<string | null>(null);

  const speechSupported =
    typeof window !== 'undefined' && getSpeechRecognitionConstructor() !== null;
  const synthesisSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const recognitionRef = useRef<SpeechRecognitionInstanceLike | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const stopSpeaking = useCallback(() => {
    if (synthesisSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore speechSynthesis cleanup errors in restricted browsers
      }
    }
    setIsSpeaking(false);
    setSpeakingMessageUid(null);
  }, [synthesisSupported]);

  const speakText = useCallback(
    (text: string, uid?: string) => {
      if (!synthesisSupported || !text.trim()) return;
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 1.02;
        utterance.pitch = 1;
        utterance.onstart = () => {
          setIsSpeaking(true);
          if (uid) setSpeakingMessageUid(uid);
        };
        utterance.onend = () => {
          setIsSpeaking(false);
          setSpeakingMessageUid(null);
        };
        utterance.onerror = () => {
          setIsSpeaking(false);
          setSpeakingMessageUid(null);
        };
        window.speechSynthesis.speak(utterance);
      } catch {
        setIsSpeaking(false);
        setSpeakingMessageUid(null);
      }
    },
    [synthesisSupported]
  );

  const stopListening = useCallback(() => {
    const rec = recognitionRef.current;
    if (rec) {
      try {
        rec.stop();
      } catch {
        // Ignore if already stopped
      }
    }
    setIsListening(false);
  }, []);

  const submitQuery = useCallback(
    (rawText: string, forceSpeak = false) => {
      const trimmed = rawText.trim();
      if (!trimmed) return;

      const userUid = `user-${Date.now()}`;
      const reply = queryPortfolioAssistant(trimmed);
      const assistantUid = `assistant-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

      setMessages((prev) => [
        ...prev,
        { uid: userUid, role: 'user', text: trimmed },
        {
          uid: assistantUid,
          role: 'assistant',
          text: reply.answer,
          reply,
        },
      ]);
      setInputValue('');
      setVoiceStatusNote(null);

      if ((voiceOutputEnabled || forceSpeak) && synthesisSupported) {
        speakText(reply.spokenSummary || reply.answer, assistantUid);
      }
    },
    [voiceOutputEnabled, synthesisSupported, speakText]
  );

  const handleToggleListening = () => {
    if (!speechSupported) {
      setVoiceStatusNote('Voice input is not supported in this browser — type a question below.');
      return;
    }

    if (isListening) {
      stopListening();
      return;
    }

    stopSpeaking();
    const SpeechRec = getSpeechRecognitionConstructor();
    if (!SpeechRec) return;

    try {
      const recognition = new SpeechRec();
      recognition.lang = 'en-US';
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;
      recognition.continuous = false;

      let latestTranscript = '';

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        let combined = '';
        let hasFinal = false;
        for (let i = 0; i < event.results.length; i += 1) {
          const res = event.results[i];
          if (res && res[0]) {
            combined += res[0].transcript;
            if (res.isFinal) hasFinal = true;
          }
        }
        latestTranscript = combined.trim();
        setInputValue(latestTranscript);

        if (hasFinal && latestTranscript) {
          stopListening();
          submitQuery(latestTranscript, true);
        }
      };

      recognition.onerror = (event: { error?: string }) => {
        setIsListening(false);
        if (event?.error === 'not-allowed' || event?.error === 'service-not-allowed') {
          setVoiceStatusNote('Microphone access blocked. You can still type your question below.');
        } else if (event?.error === 'no-speech') {
          setVoiceStatusNote('No speech detected. Tap the mic again or type a question.');
        } else {
          setVoiceStatusNote('Voice capture ended. Feel free to type your question.');
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      setVoiceStatusNote('Listening... speak your question about Hanan Irfan.');
      setIsListening(true);
      recognition.start();
    } catch {
      setIsListening(false);
      setVoiceStatusNote('Unable to start microphone here — type your question below.');
    }
  };

  const handleReset = () => {
    stopListening();
    stopSpeaking();
    setMessages([createInitialGreeting()]);
    setInputValue('');
    setVoiceStatusNote(null);
  };

  const handleClose = useCallback(() => {
    stopListening();
    stopSpeaking();
    setIsOpen(false);
  }, [stopListening, stopSpeaking]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  useEffect(() => {
    return () => {
      stopListening();
      stopSpeaking();
    };
  }, [stopListening, stopSpeaking]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    submitQuery(inputValue);
  };

  const handleActionClick = (action: { page?: PageId; projectId?: string }) => {
    if (action.projectId) {
      const target = PROJECTS.find((p) => p.id === action.projectId);
      if (target) {
        onSelectProject(target);
        return;
      }
    }
    if (action.page) {
      onNavigate(action.page);
    }
  };

  const lastAssistantMsg = [...messages].reverse().find((m) => m.role === 'assistant');
  const activeQuickPrompts =
    lastAssistantMsg?.reply?.followUps && lastAssistantMsg.reply.followUps.length > 0
      ? lastAssistantMsg.reply.followUps
      : STARTER_PROMPTS.slice(0, 3);

  return (
    <>
      {/* Floating Assistant Trigger Button */}
      {!isOpen && (
        <motion.button
          type="button"
          id="btn-voice-assistant-launcher"
          onClick={() => setIsOpen(true)}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          aria-label="Open Portfolio Voice Assistant"
          className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-40 safe-bottom rounded-full px-4 py-2.5 bg-[#263B58] hover:bg-[#2E486B] border border-[#63A9FF]/70 hover:border-[#8BC5FF] text-[#F4F7FB] shadow-[0_12px_30px_-8px_rgba(8,13,24,0.85),0_0_24px_rgba(99,169,255,0.22)] flex items-center gap-2.5 transition-all cursor-pointer"
        >
          <span className="relative w-8 h-8 rounded-full bg-[#63A9FF] text-[#101827] flex items-center justify-center shrink-0">
            <Mic className="w-4 h-4" />
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#8BC5FF] ring-2 ring-[#263B58]" />
          </span>
          <span className="text-left leading-tight pr-0.5">
            <span className="block text-xs font-display font-bold text-[#F4F7FB]">
              Ask Assistant
            </span>
            <span className="hidden sm:block text-[10px] font-mono text-[#B9D5F5]">
              Voice &amp; Instant Q&amp;A
            </span>
          </span>
        </motion.button>
      )}

      {/* Expandable Assistant Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            role="dialog"
            aria-modal="false"
            aria-label="Hanan Irfan Portfolio Voice Assistant"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="fixed bottom-20 right-4 left-4 sm:left-auto sm:w-[410px] lg:bottom-6 lg:right-6 z-50 safe-bottom rounded-3xl bg-[#101827]/96 backdrop-blur-xl border border-[#344B69] shadow-[0_24px_60px_-12px_rgba(6,10,20,0.9),0_0_32px_rgba(99,169,255,0.18)] flex flex-col overflow-hidden max-h-[75vh] sm:max-h-[580px]"
          >
            {/* Header */}
            <div className="px-4 py-3.5 bg-[#263B58] border-b border-[#344B69] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#63A9FF]/20 border border-[#63A9FF]/50 flex items-center justify-center text-[#63A9FF] shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-bold font-display text-[#F4F7FB] truncate">
                    Portfolio Assistant
                  </h2>
                  <p className="text-[11px] font-mono text-[#B9D5F5] truncate">
                    {isListening
                      ? 'Listening to voice...'
                      : isSpeaking
                      ? 'Speaking response...'
                      : 'Voice & Knowledge Base Q&A'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {synthesisSupported && (
                  <button
                    type="button"
                    onClick={() => {
                      if (voiceOutputEnabled) stopSpeaking();
                      setVoiceOutputEnabled((v) => !v);
                    }}
                    aria-label={voiceOutputEnabled ? 'Mute spoken answers' : 'Enable spoken answers'}
                    title={voiceOutputEnabled ? 'Mute voice playback' : 'Enable voice playback'}
                    className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                      voiceOutputEnabled
                        ? 'bg-[#101827]/75 border-[#63A9FF]/45 text-[#63A9FF]'
                        : 'bg-[#101827]/60 border-[#344B69] text-[#AAB8CA] hover:text-[#F4F7FB]'
                    }`}
                  >
                    {voiceOutputEnabled ? (
                      <Volume2 className="w-4 h-4" />
                    ) : (
                      <VolumeX className="w-4 h-4" />
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset conversation"
                  title="Reset conversation"
                  className="p-2 rounded-xl bg-[#101827]/60 border border-[#344B69] text-[#B9D5F5] hover:text-[#F4F7FB] hover:border-[#63A9FF]/50 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close Portfolio Assistant"
                  className="p-2 rounded-xl bg-[#101827]/60 border border-[#344B69] text-[#B9D5F5] hover:text-[#F4F7FB] hover:border-[#63A9FF]/50 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Conversation Transcript */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs sm:text-sm">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                const isCurrentlySpeaking = speakingMessageUid === msg.uid && isSpeaking;

                return (
                  <div
                    key={msg.uid}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                        isUser
                          ? 'bg-[#63A9FF] text-[#101827] font-semibold rounded-br-sm'
                          : 'bg-[#263B58] border border-[#344B69] text-[#F4F7FB] rounded-bl-sm'
                      }`}
                    >
                      {!isUser && msg.reply?.title && msg.uid !== 'assistant-welcome' && (
                        <div className="text-[11px] font-mono font-bold text-[#63A9FF] uppercase tracking-wider mb-1">
                          {msg.reply.title}
                        </div>
                      )}

                      <p className={isUser ? 'text-xs sm:text-[13px]' : 'text-xs sm:text-[13px] text-[#B9D5F5]'}>
                        {msg.text}
                      </p>

                      {!isUser && (
                        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                          {msg.reply?.actions?.map((action) =>
                            action.externalUrl ? (
                              <a
                                key={action.label}
                                href={action.externalUrl}
                                target={action.externalUrl.startsWith('mailto:') ? undefined : '_blank'}
                                rel={action.externalUrl.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                                className="px-2.5 py-1 rounded-lg bg-[#101827]/85 border border-[#344B69] hover:border-[#63A9FF] text-[#8BC5FF] text-[11px] font-mono font-semibold inline-flex items-center gap-1 transition-colors"
                              >
                                <span>{action.label}</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            ) : (
                              <button
                                key={action.label}
                                type="button"
                                onClick={() => handleActionClick(action)}
                                className="px-2.5 py-1 rounded-lg bg-[#101827]/85 border border-[#344B69] hover:border-[#63A9FF] text-[#8BC5FF] text-[11px] font-mono font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
                              >
                                <span>{action.label}</span>
                                <ArrowUpRight className="w-3 h-3" />
                              </button>
                            )
                          )}

                          {synthesisSupported && (
                            <button
                              type="button"
                              onClick={() => {
                                if (isCurrentlySpeaking) {
                                  stopSpeaking();
                                } else {
                                  speakText(msg.reply?.spokenSummary || msg.text, msg.uid);
                                }
                              }}
                              className="px-2.5 py-1 rounded-lg bg-[#101827]/65 border border-[#344B69] hover:border-[#63A9FF] text-[#AAB8CA] hover:text-[#F4F7FB] text-[11px] font-mono inline-flex items-center gap-1 transition-colors cursor-pointer"
                            >
                              {isCurrentlySpeaking ? (
                                <>
                                  <VolumeX className="w-3 h-3 text-[#63A9FF]" />
                                  <span>Stop</span>
                                </>
                              ) : (
                                <>
                                  <Volume2 className="w-3 h-3 text-[#63A9FF]" />
                                  <span>Listen</span>
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Quick Suggested Questions */}
              <div className="pt-1 space-y-1.5">
                <span className="text-[10px] font-mono text-[#AAB8CA] uppercase tracking-wider flex items-center gap-1">
                  <MessageSquare className="w-3 h-3 text-[#63A9FF]" />
                  <span>Suggested Questions</span>
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeQuickPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => submitQuery(prompt)}
                      className="px-2.5 py-1.5 rounded-xl bg-[#263B58]/70 hover:bg-[#263B58] border border-[#344B69] hover:border-[#63A9FF]/70 text-[#B9D5F5] hover:text-[#F4F7FB] text-[11px] font-medium text-left transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>

              <div ref={messagesEndRef} />
            </div>

            {/* Status Hint */}
            {voiceStatusNote && (
              <div className="px-4 py-1.5 bg-[#263B58]/80 border-t border-[#344B69] text-[11px] font-mono text-[#8BC5FF]">
                {voiceStatusNote}
              </div>
            )}

            {/* Voice + Text Input Composer */}
            <form
              onSubmit={handleFormSubmit}
              className="p-3 bg-[#101827] border-t border-[#344B69] flex items-center gap-2"
            >
              <button
                type="button"
                onClick={handleToggleListening}
                aria-label={isListening ? 'Stop voice input' : 'Ask with voice'}
                title={
                  speechSupported
                    ? isListening
                      ? 'Stop listening'
                      : 'Ask with voice'
                    : 'Voice recognition unavailable in this browser'
                }
                className={`p-2.5 rounded-xl border transition-all shrink-0 cursor-pointer ${
                  isListening
                    ? 'bg-[#63A9FF] border-[#8BC5FF] text-[#101827] animate-pulse'
                    : 'bg-[#263B58] border-[#344B69] text-[#B9D5F5] hover:text-[#F4F7FB] hover:border-[#63A9FF]'
                }`}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>

              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={isListening ? 'Listening...' : 'Ask about projects, skills, CV...'}
                aria-label="Ask Hanan Irfan's portfolio assistant"
                className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-[#263B58]/70 border border-[#344B69] text-[#F4F7FB] placeholder-[#AAB8CA]/80 text-xs focus:outline-none focus:border-[#63A9FF]"
              />

              <button
                type="submit"
                disabled={!inputValue.trim()}
                aria-label="Send question"
                className="p-2.5 rounded-xl bg-[#63A9FF] hover:bg-[#8BC5FF] disabled:opacity-45 disabled:hover:bg-[#63A9FF] text-[#101827] font-bold transition-colors shrink-0 cursor-pointer disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};
