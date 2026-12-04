import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { PageId } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import {
  Gamepad2,
  Sparkles,
  ArrowUpRight,
  Mail,
  MessageSquare,
  X,
  CheckCircle2,
  Users,
} from 'lucide-react';

interface BlockMasterAnnouncementProps {
  onNavigate: (page: PageId) => void;
}

const TESTER_EMAIL_HREF = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
  'BLOCK MASTER — Closed Testing Request (Google Play)'
)}&body=${encodeURIComponent(
  'Hi Hanan,\n\nI would like to join as one of the 12 testers for BLOCK MASTER on Google Play.\n\nMy Google Play email address is: '
)}`;

const TESTER_WHATSAPP_HREF =
  'https://wa.me/923066687519?text=Hi%20Hanan%2C%20I%20would%20like%20to%20join%20as%20one%20of%20the%2012%20testers%20for%20BLOCK%20MASTER%20on%20Google%20Play!';

// 8x8 decorative block puzzle board showcasing classic L, T, 2x2, and bar pieces
const PUZZLE_GRID: (null | 'blue' | 'purple' | 'ice' | 'violet')[][] = [
  ['blue', 'blue', null, null, 'purple', 'purple', 'purple', null],
  ['blue', null, null, 'ice', null, 'purple', null, null],
  ['blue', null, 'ice', 'ice', 'ice', null, null, 'violet'],
  [null, null, null, null, null, 'blue', 'blue', 'violet'],
  ['purple', 'purple', null, 'violet', 'violet', 'blue', 'blue', 'violet'],
  ['purple', 'purple', null, null, 'violet', null, null, null],
  [null, 'ice', 'ice', 'ice', 'ice', null, 'purple', 'purple'],
  ['blue', 'blue', 'blue', null, null, null, 'purple', null],
];

const TILE_CLASSES: Record<'blue' | 'purple' | 'ice' | 'violet', string> = {
  blue: 'bg-gradient-to-br from-[#63A9FF] to-[#3B82F6] border-[#93C5FD]/60 shadow-[0_0_12px_rgba(99,169,255,0.35)]',
  purple: 'bg-gradient-to-br from-[#A78BFA] to-[#7C3AED] border-[#C4B5FD]/60 shadow-[0_0_12px_rgba(139,92,246,0.35)]',
  ice: 'bg-gradient-to-br from-[#B9D5F5] to-[#63A9FF] border-[#F4F7FB]/60 shadow-[0_0_10px_rgba(185,213,245,0.3)]',
  violet: 'bg-gradient-to-br from-[#8B5CF6] to-[#63A9FF] border-[#C4B5FD]/50 shadow-[0_0_12px_rgba(124,58,237,0.3)]',
};

export const BlockMasterAnnouncement: React.FC<BlockMasterAnnouncementProps> = ({ onNavigate }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  return (
    <section
      aria-labelledby="block-master-announcement-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-3xl border border-[#7C3AED]/40 bg-gradient-to-br from-[#1B2842] via-[#222B4A] to-[#101827] p-6 sm:p-8 lg:p-10 shadow-[0_18px_46px_-14px_rgba(8,13,24,0.85),0_0_36px_-10px_rgba(139,92,246,0.22)]">
        {/* Subtle purple & ice-blue ambient glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-20 w-72 h-72 rounded-full opacity-40 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(139, 92, 246, 0.35), transparent 70%)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-16 w-80 h-80 rounded-full opacity-35 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(99, 169, 255, 0.32), transparent 70%)' }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#7C3AED]/20 border border-[#A78BFA]/45 text-[#DDD6FE] font-semibold">
                <Gamepad2 className="w-3.5 h-3.5 text-[#A78BFA]" />
                <span>Google Play Closed Testing</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#63A9FF]/15 border border-[#63A9FF]/40 text-[#B9D5F5] font-semibold">
                <Users className="w-3.5 h-3.5 text-[#63A9FF]" />
                <span>12 Testers Needed</span>
              </span>
            </div>

            <div className="space-y-3">
              <h2
                id="block-master-announcement-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-black font-display tracking-tight text-[#F4F7FB] leading-tight"
              >
                BLOCK MASTER IS LOOKING FOR 12 TESTERS
              </h2>

              <div className="space-y-2.5 text-sm sm:text-base text-[#B9D5F5] leading-relaxed max-w-2xl">
                <p>
                  I am looking for 12 testers to try <strong className="text-[#F4F7FB]">BLOCK MASTER</strong>, my block puzzle game, before its wider release on Google Play.
                </p>
                <p>
                  Explore the gameplay, test its features, identify issues, and share your valuable feedback to help improve the overall gaming experience.
                </p>
                <p className="text-[#DDD6FE] font-medium">
                  Your feedback matters and will help make BLOCK MASTER better.
                </p>
              </div>
            </div>

            <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <motion.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                onClick={() => setModalOpen(true)}
                id="btn-block-master-join-tester"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#63A9FF] to-[#8B5CF6] hover:from-[#8BC5FF] hover:to-[#A78BFA] text-[#101827] font-extrabold text-xs sm:text-sm tracking-wide shadow-[0_0_26px_rgba(124,58,237,0.3)] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>JOIN AS A TESTER</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.button>

              <p className="text-xs font-mono text-[#AAB8CA] inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#A78BFA] shrink-0" />
                <span>Be part of the BLOCK MASTER testing journey.</span>
              </p>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono text-[#AAB8CA]">
              <a
                href="/block-master/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('block-master-privacy-policy');
                }}
                className="text-[#B9D5F5] hover:text-[#8BC5FF] underline underline-offset-4 transition-colors"
              >
                Game Privacy Policy
              </a>
              <span aria-hidden="true" className="text-[#344B69]">&middot;</span>
              <a
                href="/block-master/terms-and-conditions"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('block-master-terms-and-conditions');
                }}
                className="text-[#B9D5F5] hover:text-[#A78BFA] underline underline-offset-4 transition-colors"
              >
                Game Terms &amp; Conditions
              </a>
            </div>
          </div>

          {/* Right Attractive Block Puzzle Visual */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[300px] sm:max-w-[320px] rounded-2xl border border-[#344B69] bg-[#101827]/90 p-4 shadow-[0_14px_34px_rgba(8,13,24,0.75)] space-y-3">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="font-bold tracking-wider text-[#F4F7FB]">BLOCK MASTER</span>
                <span className="text-[#A78BFA] font-semibold">EARLY ACCESS</span>
              </div>

              <div
                aria-hidden="true"
                className="grid grid-cols-8 gap-1.5 p-2.5 rounded-xl bg-[#0B1220] border border-[#344B69]/80"
              >
                {PUZZLE_GRID.map((row, rIdx) =>
                  row.map((cell, cIdx) => (
                    <motion.div
                      key={`${rIdx}-${cIdx}`}
                      initial={shouldReduceMotion ? false : { opacity: 0.75, scale: 0.92 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.25,
                        delay: shouldReduceMotion ? 0 : (rIdx + cIdx) * 0.015,
                      }}
                      className={`aspect-square rounded-[5px] border ${
                        cell
                          ? TILE_CLASSES[cell]
                          : 'bg-[#172338]/75 border-[#263B58]/60'
                      }`}
                    />
                  ))
                )}
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-[#AAB8CA] pt-0.5">
                <span>Google Play Closed Beta</span>
                <span className="text-[#63A9FF] font-semibold">12 Slots</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tester Opt-In Request Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="block-master-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="fixed inset-0 bg-[#101827]/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="relative z-10 w-full max-w-lg rounded-3xl bg-[#263B58]/95 border border-[#7C3AED]/45 p-6 sm:p-8 shadow-2xl text-[#F4F7FB] space-y-5"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close tester opt-in dialog"
                className="absolute top-5 right-5 p-2 rounded-full bg-[#101827]/75 border border-[#344B69] text-[#B9D5F5] hover:text-[#F4F7FB] hover:border-[#63A9FF] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-2 pr-8">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#A78BFA] uppercase tracking-wider">
                  <Gamepad2 className="w-3.5 h-3.5" />
                  <span>BLOCK MASTER Beta Access</span>
                </span>
                <h3 id="block-master-modal-title" className="text-2xl font-black font-display text-[#F4F7FB]">
                  Join the 12-Tester Cohort
                </h3>
                <p className="text-xs sm:text-sm text-[#B9D5F5] leading-relaxed">
                  Share your Google Play account email with Hanan Irfan via email or WhatsApp to get added to the BLOCK MASTER closed testing list on Google Play.
                </p>
              </div>

              <div className="rounded-2xl bg-[#101827]/75 border border-[#344B69] p-4 space-y-2 text-xs text-[#B9D5F5]">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#63A9FF] shrink-0 mt-0.5" />
                  <span>Try full block puzzle gameplay before public release.</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" />
                  <span>Report bugs, UI suggestions, and feature feedback directly.</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={TESTER_WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-4 py-3 rounded-xl bg-gradient-to-r from-[#63A9FF] to-[#8B5CF6] hover:from-[#8BC5FF] hover:to-[#A78BFA] text-[#101827] text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Join via WhatsApp</span>
                </a>
                <a
                  href={TESTER_EMAIL_HREF}
                  className="flex-1 px-4 py-3 rounded-xl bg-[#101827]/85 border border-[#344B69] hover:border-[#63A9FF] text-[#F4F7FB] hover:text-[#8BC5FF] text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#63A9FF]" />
                  <span>Email Request</span>
                </a>
              </div>

              <div className="pt-2 border-t border-[#344B69] flex items-center justify-between text-xs font-mono text-[#AAB8CA]">
                <span>{PERSONAL_INFO.email}</span>
                <button
                  type="button"
                  onClick={() => {
                    setModalOpen(false);
                    onNavigate('contact');
                  }}
                  className="text-[#63A9FF] hover:text-[#8BC5FF] font-semibold cursor-pointer"
                >
                  Contact Page &rarr;
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
