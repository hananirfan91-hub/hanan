import {
  ASSISTANT_KNOWLEDGE_BASE,
  AssistantAction,
  AssistantEntry,
  STARTER_PROMPTS,
} from '../data/assistantKnowledgeBase';
import { PERSONAL_INFO } from '../data/portfolioData';

export interface AssistantReply {
  id: string;
  title: string;
  answer: string;
  spokenSummary: string;
  followUps: string[];
  actions?: AssistantAction[];
  matched: boolean;
}

const GREETING_PATTERNS = [
  'hi',
  'hello',
  'hey',
  'salam',
  'assalam',
  'assalamualaikum',
  'good morning',
  'good afternoon',
  'good evening',
  'greetings',
];

const THANKS_PATTERNS = ['thank', 'thanks', 'thank you', 'appreciate', 'great', 'awesome', 'helpful'];

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9\s@.-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(input: string): string[] {
  return normalizeText(input)
    .split(' ')
    .filter((token) => token.length > 1);
}

function fuzzyTokenMatch(queryToken: string, keywordToken: string): boolean {
  if (queryToken === keywordToken) return true;
  if (queryToken.length >= 4 && keywordToken.startsWith(queryToken)) return true;
  if (keywordToken.length >= 4 && queryToken.startsWith(keywordToken)) return true;
  return false;
}

function scoreEntry(queryNorm: string, queryTokens: string[], entry: AssistantEntry): number {
  let score = 0;
  const titleNorm = normalizeText(entry.title);

  // Exact or substring phrase hits carry highest signal
  if (queryNorm === titleNorm) score += 25;
  for (const phrase of entry.phrases) {
    const p = normalizeText(phrase);
    if (!p) continue;
    if (queryNorm === p) {
      score += 24;
    } else if (queryNorm.includes(p) || (queryNorm.length >= 4 && p.includes(queryNorm))) {
      score += 14;
    }
  }

  // Keyword token scoring
  const matchedKeywords = new Set<string>();
  for (const qToken of queryTokens) {
    for (const rawKw of entry.keywords) {
      const kwParts = normalizeText(rawKw).split(' ');
      for (const kw of kwParts) {
        if (!kw) continue;
        if (qToken === kw) {
          if (!matchedKeywords.has(kw)) {
            score += 6;
            matchedKeywords.add(kw);
          }
        } else if (fuzzyTokenMatch(qToken, kw)) {
          if (!matchedKeywords.has(kw)) {
            score += 3;
            matchedKeywords.add(kw);
          }
        }
      }
    }
  }

  // Slight boost if multiple distinct keywords match
  if (matchedKeywords.size >= 2) {
    score += matchedKeywords.size * 2;
  }

  return score;
}

export function queryPortfolioAssistant(rawQuery: string): AssistantReply {
  const queryNorm = normalizeText(rawQuery);
  const queryTokens = tokenize(rawQuery);

  if (!queryNorm) {
    return {
      id: 'empty',
      title: 'Portfolio Assistant Ready',
      answer: `Ask me anything about ${PERSONAL_INFO.name}'s projects, KFUEIT education, certifications, skills, services, or direct contact channels.`,
      spokenSummary: `Ask me anything about Hanan Irfan's projects, education, certifications, skills, or contact details.`,
      followUps: STARTER_PROMPTS.slice(0, 3),
      matched: true,
    };
  }

  // Quick greeting check (only if short or purely conversational)
  if (
    queryTokens.length <= 3 &&
    GREETING_PATTERNS.some((g) => queryNorm === g || queryNorm.startsWith(`${g} `))
  ) {
    return {
      id: 'greeting',
      title: `Welcome to ${PERSONAL_INFO.name}'s Portfolio`,
      answer: `Hello! I'm Hanan Irfan's portfolio assistant. You can ask by voice or text about his projects (like The Sports Room & NEXA POS), KFUEIT BSCS academic honors, Google AI Professional Certificate, SEO/AEO/GEO expertise, or how to get in touch.`,
      spokenSummary: `Hello! I am Hanan Irfan's portfolio assistant. Ask me about his projects, education at KFUEIT, certifications, skills, or how to get in touch.`,
      followUps: [
        'Who is Hanan Irfan?',
        'Tell me about The Sports Room',
        'What certifications does he hold?',
      ],
      actions: [
        { label: 'Explore Projects', page: 'projects' },
        { label: 'Contact Hanan', page: 'contact' },
      ],
      matched: true,
    };
  }

  // Gratitude / sign-off check
  if (
    queryTokens.length <= 4 &&
    THANKS_PATTERNS.some((t) => queryNorm === t || queryNorm.includes(t))
  ) {
    return {
      id: 'thanks',
      title: "You're Welcome",
      answer: `Glad to help! If you'd like to collaborate or ask Hanan directly, email ${PERSONAL_INFO.email} or open the Contact page.`,
      spokenSummary: `You're welcome! Feel free to reach out to Hanan directly by email or on the Contact page anytime.`,
      followUps: ['How can I contact Hanan?', 'Show all portfolio projects'],
      actions: [{ label: 'Open Contact Page', page: 'contact' }],
      matched: true,
    };
  }

  // Assistant capabilities meta-question
  if (
    queryNorm.includes('what can you do') ||
    queryNorm.includes('how do you work') ||
    queryNorm.includes('help')
  ) {
    return {
      id: 'help',
      title: 'How This Assistant Works',
      answer:
        'I answer questions directly from Hanan Irfan’s verified portfolio knowledge base — covering projects, skills, leadership at ACM KFUEIT and The Sports Room, certificates, services, and contact info. You can type or tap the microphone button to ask hands-free.',
      spokenSummary:
        'I answer questions directly from Hanan Irfan’s portfolio data, covering his projects, skills, certifications, leadership roles, and contact channels. You can type or use the microphone button.',
      followUps: STARTER_PROMPTS.slice(0, 3),
      matched: true,
    };
  }

  // Score all knowledge base entries
  let bestEntry: AssistantEntry | null = null;
  let bestScore = 0;

  for (const entry of ASSISTANT_KNOWLEDGE_BASE) {
    const score = scoreEntry(queryNorm, queryTokens, entry);
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore >= 6) {
    return {
      id: bestEntry.id,
      title: bestEntry.title,
      answer: bestEntry.answer,
      spokenSummary: bestEntry.spokenSummary,
      followUps: bestEntry.followUps,
      actions: bestEntry.actions,
      matched: true,
    };
  }

  // Grounded fallback when outside scope
  return {
    id: 'fallback',
    title: 'Try Asking About Hanan’s Work',
    answer: `I didn't find a direct match for "${rawQuery.trim()}" in Hanan's portfolio knowledge base. Try asking about his background, The Sports Room, NEXA POS System, KFUEIT education & Dean's Honor Certificate, Google AI Professional Certificate, SEO/AEO/GEO skills, or contact channels.`,
    spokenSummary: `I didn't find a direct match for that in Hanan's portfolio. You can ask about his projects, education at KFUEIT, Google AI certification, technical skills, or contact details.`,
    followUps: STARTER_PROMPTS.slice(0, 4),
    actions: [
      { label: 'View Projects', page: 'projects' },
      { label: 'Contact Hanan', page: 'contact' },
    ],
    matched: false,
  };
}
