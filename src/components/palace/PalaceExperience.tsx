import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ChevronDown,
  ChevronUp,
  DoorOpen,
  Eye,
  BookOpen,
  Compass,
  ExternalLink,
  Mail,
  Rotate3d,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { PageId, Project } from '../../types';
import { PROJECTS, PERSONAL_INFO, EXPERIENCE_ITEMS } from '../../data/portfolioData';
import { PalaceRoomOverlay } from './PalaceRoomOverlay';
import { PALACE_ROOMS, PalaceZone } from './palaceTypes';

gsap.registerPlugin(ScrollTrigger);

interface PalaceExperienceProps {
  scrollProgressRef: React.MutableRefObject<number>;
  moveInputRef: React.MutableRefObject<{ forward: number; right: number }>;
  doorsOpened: boolean;
  activeZone: PalaceZone;
  orbitEnabled: boolean;
  sceneReady: boolean;
  hoverLabel: string | null;
  reducedMotion: boolean;
  onEnterPalace: () => void;
  onReturnExterior: () => void;
  onSelectRoom: (zone: PalaceZone) => void;
  onToggleOrbit: () => void;
  onNavigate: (page: PageId) => void;
  onSelectProject: (project: Project) => void;
}

const CRAWLABLE_SKILLS = [
  'AI Development and Integration',
  'Frontend Development',
  'Full-Stack Development',
  'React and TypeScript',
  'Supabase and Firebase',
  'Technical SEO',
  'On-Page SEO',
  'Keyword Research',
  'SEO Content Strategy',
  'Answer Engine Optimization (AEO)',
  'Generative Engine Optimization (GEO)',
  'Database Management',
  'UI/UX Design',
];

const CORE_AEO_QA = [
  {
    q: 'Who is Hanan Irfan?',
    a: 'Hanan Irfan (Abdul Hanan Irfan) is an AI Developer, Full-Stack Web Developer, Entrepreneur, and SEO, AEO & GEO Specialist based in Rahim Yar Khan, Punjab, Pakistan. He is pursuing a BS in Computer Science at KFUEIT (5th Semester, CGPA 3.65), founded The Sports Room under HI Digital Group, heads the ACM KFUEIT Development Team, and serves as Campus Ambassador for D\'Educationist.',
  },
  {
    q: 'What does Hanan Irfan specialize in?',
    a: 'Hanan Irfan specializes in AI development and integration, frontend and full-stack web engineering with React, Next.js, TypeScript, Supabase, and Firebase, database management, UI/UX design, Technical SEO, On-Page SEO, Keyword Research, SEO Content Strategy, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO).',
  },
  {
    q: 'What AI development services and projects has Hanan Irfan worked on?',
    a: 'Hanan Irfan holds the Google AI Professional Certificate (8-course Coursera specialization) and builds practical AI-powered web tools and workflows including The Sports Room (AI-assisted sports media and analytics platform), AI Tool Guide (curated AI discovery directory), and AI Course by Hanan Irfan.',
  },
  {
    q: "What are Hanan Irfan's SEO, AEO and GEO skills?",
    a: 'He focuses on crawlable Technical SEO, XML sitemaps, robots rules, canonical tags, Core Web Vitals, Google Search Console diagnostics, On-Page SEO, keyword clustering, content strategy, AEO direct-answer structuring, and GEO entity graphs with Schema.org JSON-LD so both traditional and generative AI search engines index and cite content accurately.',
  },
  {
    q: 'What projects has Hanan Irfan developed?',
    a: 'His live portfolio includes The Sports Room, NEXA POS System, ACM KFUEIT, Free Tools Hub, AI Tool Guide, HI Digital Group, Caesar 2026, Garden Layout Tips, Punch Monkey, AI Course by Hanan Irfan, and his official portfolio website at https://hanan56.vercel.app/.',
  },
];

export const PalaceExperience: React.FC<PalaceExperienceProps> = ({
  scrollProgressRef,
  moveInputRef,
  doorsOpened,
  activeZone,
  orbitEnabled,
  sceneReady,
  hoverLabel,
  reducedMotion,
  onEnterPalace,
  onReturnExterior,
  onSelectRoom,
  onToggleOrbit,
  onNavigate,
  onSelectProject,
}) => {
  const scrollTrackRef = useRef<HTMLDivElement | null>(null);

  const [scrollUi, setScrollUi] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [hudCollapsed, setHudCollapsed] = useState(false);

  // Sync drawer cleanly when room changes externally (e.g. clicking a 3D hotspot inside the palace)
  useEffect(() => {
    if (!doorsOpened || activeZone === 'exterior' || activeZone === 'entrance' || activeZone === 'grand-hall') {
      setDrawerOpen(false);
    }
  }, [doorsOpened, activeZone]);

  // Turn off drawer while user actively rotates the scene in 360° mode
  useEffect(() => {
    if (orbitEnabled) {
      setDrawerOpen(false);
    }
  }, [orbitEnabled]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'h' || e.key === 'H') {
        setHudCollapsed((prev) => !prev);
      } else if (e.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  useEffect(() => {
    if (doorsOpened || orbitEnabled) return;
    const track = scrollTrackRef.current;
    if (!track) return;

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;
        setScrollUi(self.progress);
      },
    });

    const handleNativeScroll = () => {
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / scrollable));
      scrollProgressRef.current = p;
      setScrollUi(p);
    };
    window.addEventListener('scroll', handleNativeScroll, { passive: true });
    handleNativeScroll();

    return () => {
      trigger.kill();
      window.removeEventListener('scroll', handleNativeScroll);
    };
  }, [doorsOpened, orbitEnabled, scrollProgressRef]);

  const handleRoomButton = useCallback(
    (zone: PalaceZone) => {
      if (zone === 'exterior' || zone === 'entrance') {
        setDrawerOpen(false);
        setScrollUi(0);
        onReturnExterior();
        return;
      }
      onSelectRoom(zone);
      setDrawerOpen(zone !== 'grand-hall');
    },
    [onReturnExterior, onSelectRoom]
  );

  const handleReturnExteriorClick = useCallback(() => {
    setDrawerOpen(false);
    setScrollUi(0);
    onReturnExterior();
  }, [onReturnExterior]);

  const handleEnterPalaceClick = useCallback(() => {
    setDrawerOpen(false);
    setScrollUi(1);
    onEnterPalace();
  }, [onEnterPalace]);

  const handleScrollToEntrance = () => {
    const track = scrollTrackRef.current;
    if (!track) return;
    const targetY = track.offsetTop + Math.max(0, track.offsetHeight - window.innerHeight);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const activeContentRoom =
    drawerOpen &&
    !orbitEnabled &&
    activeZone !== 'exterior' &&
    activeZone !== 'entrance' &&
    activeZone !== 'grand-hall'
      ? activeZone
      : null;

  const showLandingText = !doorsOpened && !orbitEnabled && scrollUi < 0.34;
  const showEntrancePrompt = !doorsOpened && !orbitEnabled && scrollUi >= 0.68;

  return (
    <div className="relative text-[#f3f1fa] pointer-events-none">
      {/* Scroll Track for Exterior Drone Approach (collapses once inside or orbiting freely) */}
      <div
        ref={scrollTrackRef}
        className={
          doorsOpened || orbitEnabled
            ? 'relative h-screen pointer-events-none'
            : 'relative h-[290vh] sm:h-[320vh] pointer-events-none'
        }
      >
        {/* Sticky Full-Viewport HUD Overlay over the persistent 3D Palace Stage */}
        <div className="sticky top-0 left-0 w-full h-screen overflow-hidden pointer-events-none">
          {/* Subtle cinematic radial vignette keeping center palace completely crisp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(7,6,13,0) 46%, rgba(7,6,13,0.62) 100%)',
            }}
          />

          {/* 360° Free Look / Orbit Status Pill */}
          <AnimatePresence>
            {orbitEnabled && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="pointer-events-none fixed top-20 left-1/2 -translate-x-1/2 z-30 px-4 py-1.5 rounded-lg bg-[#100b1e]/94 border border-[#c9a65e]/55 text-xs font-medium text-[#f4efe0] tracking-wide whitespace-nowrap max-w-[94vw] truncate"
              >
                {doorsOpened
                  ? '360° Free Walk — Drag to look · WASD / Arrows to move · Click any book or main frame'
                  : '360° Exterior Orbit — Drag to rotate · Scroll to zoom'}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Compact Touch / Mouse Walk Pad (only when inside palace in 360° Free Walk mode) */}
          <AnimatePresence>
            {orbitEnabled && doorsOpened && (
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                className="pointer-events-auto fixed bottom-28 right-5 z-40 grid grid-cols-3 gap-1.5 select-none"
                aria-label="Walk movement controls"
              >
                <div />
                <button
                  type="button"
                  aria-label="Move forward"
                  onPointerDown={() => {
                    moveInputRef.current.forward = 1;
                  }}
                  onPointerUp={() => {
                    moveInputRef.current.forward = 0;
                  }}
                  onPointerLeave={() => {
                    moveInputRef.current.forward = 0;
                  }}
                  className="w-10 h-10 rounded-lg bg-[#140e24]/92 border border-[#c9a65e]/45 text-[#f4efe0] hover:bg-[#2a1f45] flex items-center justify-center cursor-pointer"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <div />
                <button
                  type="button"
                  aria-label="Strafe left"
                  onPointerDown={() => {
                    moveInputRef.current.right = -1;
                  }}
                  onPointerUp={() => {
                    moveInputRef.current.right = 0;
                  }}
                  onPointerLeave={() => {
                    moveInputRef.current.right = 0;
                  }}
                  className="w-10 h-10 rounded-lg bg-[#140e24]/92 border border-[#c9a65e]/45 text-[#f4efe0] hover:bg-[#2a1f45] flex items-center justify-center cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Move backward"
                  onPointerDown={() => {
                    moveInputRef.current.forward = -1;
                  }}
                  onPointerUp={() => {
                    moveInputRef.current.forward = 0;
                  }}
                  onPointerLeave={() => {
                    moveInputRef.current.forward = 0;
                  }}
                  className="w-10 h-10 rounded-lg bg-[#140e24]/92 border border-[#c9a65e]/45 text-[#f4efe0] hover:bg-[#2a1f45] flex items-center justify-center cursor-pointer"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Strafe right"
                  onPointerDown={() => {
                    moveInputRef.current.right = 1;
                  }}
                  onPointerUp={() => {
                    moveInputRef.current.right = 0;
                  }}
                  onPointerLeave={() => {
                    moveInputRef.current.right = 0;
                  }}
                  className="w-10 h-10 rounded-lg bg-[#140e24]/92 border border-[#c9a65e]/45 text-[#f4efe0] hover:bg-[#2a1f45] flex items-center justify-center cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ================= LANDING HERO INTRODUCTORY TEXT ================= */}
          <AnimatePresence>
            {showLandingText && (
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute inset-x-0 top-20 sm:top-24 px-6 flex flex-col items-center text-center z-10"
              >
                <p className="text-xs sm:text-sm tracking-[0.28em] uppercase text-[#d8b66e] mb-2">
                  Welcome to My World
                </p>
                <h1
                  className="text-4xl sm:text-6xl lg:text-7xl font-semibold font-royal tracking-[0.12em] text-[#f8f7fd] leading-[1.06]"
                  style={{ textShadow: '0 6px 36px rgba(10,6,24,0.85)' }}
                >
                  HANAN IRFAN
                </h1>
                <p className="mt-3 text-sm sm:text-base text-[#dfdcf0] tracking-wide max-w-xl">
                  AI Developer | SEO, AEO &amp; GEO Specialist
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Minimal Scroll Instruction */}
          <AnimatePresence>
            {showLandingText && !hudCollapsed && (
              <motion.button
                type="button"
                onClick={handleScrollToEntrance}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="pointer-events-auto absolute bottom-24 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 text-xs tracking-[0.2em] uppercase text-[#efe9db] hover:text-white transition-colors cursor-pointer"
              >
                <span>Scroll to Explore</span>
                <ChevronDown className="w-4 h-4 text-[#d8b66e]" />
              </motion.button>
            )}
          </AnimatePresence>

          {/* Interactive Entrance Prompt at Palace Doors */}
          <AnimatePresence>
            {showEntrancePrompt && (
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.35 }}
                className="pointer-events-auto absolute bottom-28 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3 text-center px-4"
              >
                <p className="text-xs tracking-[0.22em] uppercase text-[#d8b66e]">
                  The Royal Entrance
                </p>
                <button
                  type="button"
                  onClick={handleEnterPalaceClick}
                  id="btn-enter-palace"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#d6b66f] hover:bg-[#e5c884] text-[#0c0816] text-sm font-semibold tracking-wide shadow-[0_12px_40px_rgba(201,166,94,0.38)] transition-all cursor-pointer whitespace-nowrap"
                >
                  <DoorOpen className="w-4 h-4" />
                  <span>Enter My World</span>
                </button>
                <p className="text-xs text-[#cbc7de]">
                  Or click directly on the palace doors
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Room 1: Executive Introduction Hall overlay when inside Grand Hall */}
          <AnimatePresence>
            {doorsOpened && !drawerOpen && !orbitEnabled && activeZone === 'grand-hall' && !hudCollapsed && (
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="pointer-events-none absolute top-20 sm:top-24 inset-x-0 z-10 flex flex-col items-center text-center px-4 gap-2"
              >
                <p className="text-xs tracking-[0.26em] uppercase text-[#d8b66e]">
                  Room 00 — Executive Introduction Hall
                </p>
                <p className="text-xs sm:text-sm text-[#e7e4f2] max-w-lg">
                  Multidisciplinary Developer, SEO Specialist and Entrepreneur based in Pakistan.
                </p>
                <div className="pointer-events-auto pt-1 flex flex-wrap justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleRoomButton('projects')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#d6b66f] hover:bg-[#e5c884] text-[#0c0816] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>Explore Portfolio</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRoomButton('about')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#161026]/92 border border-[#c9a65e]/45 text-[#f3eefc] text-xs font-medium hover:border-[#e5c884] transition-colors cursor-pointer"
                  >
                    <span>Read Full Bio</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Interactive 3D Hover Tooltip */}
          <AnimatePresence>
            {hoverLabel && !drawerOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="pointer-events-none absolute top-24 right-6 z-20 px-3.5 py-2 rounded-lg bg-[#100b1e]/94 border border-[#c9a65e]/55 text-xs font-medium text-[#f4efe0]"
              >
                {hoverLabel}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Active Interior Chamber Content Drawer (100% Real Portfolio Data) */}
          <div className={activeContentRoom ? 'pointer-events-auto' : 'pointer-events-none'}>
            <PalaceRoomOverlay
              room={activeContentRoom}
              reducedMotion={reducedMotion}
              onClose={() => setDrawerOpen(false)}
              onSelectRoom={handleRoomButton}
              onSelectProject={onSelectProject}
              onNavigate={onNavigate}
            />
          </div>

          {/* ================= COLLAPSIBLE UNIFIED BOTTOM CONTROL DOCK ================= */}
          <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[min(1040px,95vw)] flex flex-col items-center pointer-events-none">
            <button
              type="button"
              onClick={() => setHudCollapsed((c) => !c)}
              className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#110c1f]/92 border border-[#3e3059] text-[11px] font-medium text-[#d4cfe6] hover:text-white hover:border-[#c9a65e]/60 transition-colors cursor-pointer"
            >
              {hudCollapsed ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5" />
                  <span>Show Controls</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5" />
                  <span>Hide Controls</span>
                </>
              )}
            </button>

            <AnimatePresence initial={false}>
              {!hudCollapsed && (
                <motion.nav
                  aria-label="Palace room navigation"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 24 }}
                  transition={{ duration: 0.2 }}
                  className="pointer-events-auto w-full rounded-xl bg-[#0e0a1b]/95 border border-[#c9a65e]/35 shadow-[0_18px_48px_rgba(3,2,8,0.85)] px-2 sm:px-3 py-2 flex items-center justify-between gap-2 overflow-x-auto"
                >
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={handleReturnExteriorClick}
                      className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                        !doorsOpened
                          ? 'bg-[#d6b66f] text-[#0c0816] font-semibold'
                          : 'text-[#ccc8df] hover:text-white hover:bg-[#1e1633]'
                      }`}
                    >
                      <Compass className="w-3.5 h-3.5" />
                      <span>Exterior</span>
                    </button>

                    {PALACE_ROOMS.map((rm) => {
                      const active = doorsOpened && activeZone === rm.id;
                      return (
                        <button
                          key={rm.id}
                          type="button"
                          onClick={() => handleRoomButton(rm.id)}
                          className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-[#d6b66f] text-[#0c0816] font-semibold'
                              : 'text-[#ccc8df] hover:text-white hover:bg-[#1e1633]'
                          }`}
                        >
                          <span className="hidden sm:inline">{rm.label}</span>
                          <span className="sm:hidden">{rm.shortLabel}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 pl-2 border-l border-[#342a4b]">

                    <button
                      type="button"
                      onClick={onToggleOrbit}
                      aria-pressed={orbitEnabled}
                      className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                        orbitEnabled
                          ? 'bg-[#c9a65e] text-[#0c0816] font-semibold border border-[#e5c884]'
                          : 'bg-[#1a132c] border border-[#4a3a6b] text-[#e6e1f4] hover:border-[#c9a65e]/70 hover:text-white'
                      }`}
                    >
                      <Rotate3d className="w-3.5 h-3.5" />
                      <span>{orbitEnabled ? 'Exit 360°' : doorsOpened ? '360° Walk' : '360° Rotate'}</span>
                    </button>

                    {doorsOpened && activeZone !== 'grand-hall' && !orbitEnabled && (
                      <button
                        type="button"
                        onClick={() => setDrawerOpen((o) => !o)}
                        className="px-3 py-2 rounded-lg bg-[#22183a] border border-[#c9a65e]/45 text-xs font-medium text-[#f2ecdf] hover:border-[#e5c884] transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
                      >
                        {drawerOpen ? <Eye className="w-3.5 h-3.5" /> : <BookOpen className="w-3.5 h-3.5" />}
                        <span>{drawerOpen ? 'View 3D' : 'Open Info'}</span>
                      </button>
                    )}

                    {!doorsOpened && !orbitEnabled && (
                      <button
                        type="button"
                        onClick={handleEnterPalaceClick}
                        className="px-3 py-2 rounded-lg bg-[#d6b66f] hover:bg-[#e5c884] text-[#0c0816] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Enter
                      </button>
                    )}
                  </div>
                </motion.nav>
              )}
            </AnimatePresence>
          </div>

          {/* ================= CINEMATIC LOADING OVERLAY ================= */}
          <AnimatePresence>
            {!sceneReady && (
              <motion.div
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="pointer-events-auto fixed inset-0 z-[70] bg-[#07060d] flex flex-col items-center justify-center px-6 text-center"
              >
                <p className="text-xs tracking-[0.3em] uppercase text-[#d8b66e] mb-3">
                  Entering the Palace
                </p>
                <h2 className="text-3xl sm:text-5xl font-royal font-semibold tracking-[0.14em] text-[#f5f3fc]">
                  {PERSONAL_INFO.name.toUpperCase()}
                </h2>
                <div className="mt-8 w-44 h-[1px] bg-[#2a2042] overflow-hidden relative">
                  <motion.div
                    initial={{ x: '-100%' }}
                    animate={{ x: '100%' }}
                    transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-[#d8b66e] to-transparent"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ================= FULL SEMANTIC HTML DOM PORTFOLIO DIRECTORY (SEO / AEO / GEO) ================= */}
      {!doorsOpened && !orbitEnabled && (
        <section className="pointer-events-auto relative z-10 bg-[#090612] border-t border-[#c9a65e]/25 py-16 px-5 sm:px-8">
          <div className="max-w-6xl mx-auto space-y-16">
            {/* Overview & Rooms */}
            <div className="space-y-6 text-center max-w-3xl mx-auto">
              <p className="text-xs tracking-[0.26em] uppercase text-[#d8b66e]">
                {PERSONAL_INFO.location}
              </p>
              <h2 className="text-3xl sm:text-4xl font-royal font-semibold text-[#f7f6fc]">
                {PERSONAL_INFO.name} — {PERSONAL_INFO.title}
              </h2>
              <p className="text-sm sm:text-base text-[#d4d0e6] leading-relaxed">
                {PERSONAL_INFO.bioSummary}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {PALACE_ROOMS.filter((r) => r.id !== 'grand-hall').map((room) => (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => handleRoomButton(room.id)}
                  className="p-4 rounded-xl bg-[#130e22] border border-[#382c54] hover:border-[#c9a65e]/65 text-left space-y-1.5 transition-colors cursor-pointer"
                >
                  <div className="text-xs font-mono text-[#d8b66e]">{room.number}</div>
                  <div className="text-sm font-semibold text-[#f6f5fc]">{room.label}</div>
                  <div className="text-xs text-[#c2bfd6] leading-relaxed">{room.subtitle}</div>
                </button>
              ))}
            </div>

            {/* Crawlable Core Expertise (No Invented Percentages) */}
            <div className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#2d2342] pb-3">
                <h2 className="text-2xl sm:text-3xl font-royal font-semibold text-[#f7f6fc]">
                  Core Skills &amp; Expertise
                </h2>
                <a
                  href="/skills"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('skills');
                  }}
                  className="text-xs text-[#d8b66e] hover:text-white underline underline-offset-4"
                >
                  Open Full Skills Page
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm text-[#e4e1f2]">
                {CRAWLABLE_SKILLS.map((sk) => (
                  <div
                    key={sk}
                    className="px-4 py-3 rounded-lg bg-[#140e24] border border-[#32274a]"
                  >
                    {sk}
                  </div>
                ))}
              </div>
            </div>

            {/* Crawlable Projects Directory */}
            <div className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#2d2342] pb-3">
                <h2 className="text-2xl sm:text-3xl font-royal font-semibold text-[#f7f6fc]">
                  Featured Live Projects
                </h2>
                <a
                  href="/projects"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('projects');
                  }}
                  className="text-xs text-[#d8b66e] hover:text-white underline underline-offset-4"
                >
                  Browse All {PROJECTS.length} Projects
                </a>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {PROJECTS.slice(0, 6).map((p) => (
                  <article
                    key={p.id}
                    className="p-4 rounded-xl bg-[#140e24] border border-[#32274a] flex flex-col gap-2"
                  >
                    <div className="text-xs text-[#d8b66e]">{p.category} · {p.status}</div>
                    <h3 className="text-base font-royal font-semibold text-[#f6f5fc]">{p.title}</h3>
                    <p className="text-xs text-[#c8c4dc] leading-relaxed flex-1">{p.description}</p>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#e3c686] hover:text-white pt-1"
                    >
                      <span>Visit Live Project</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </article>
                ))}
              </div>
            </div>

            {/* Crawlable Experience Summary */}
            <div className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#2d2342] pb-3">
                <h2 className="text-2xl sm:text-3xl font-royal font-semibold text-[#f7f6fc]">
                  Experience, Education &amp; Leadership
                </h2>
                <a
                  href="/experience"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('experience');
                  }}
                  className="text-xs text-[#d8b66e] hover:text-white underline underline-offset-4"
                >
                  View Full Timeline &amp; Certificates
                </a>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {EXPERIENCE_ITEMS.slice(0, 4).map((item) => (
                  <article
                    key={item.id}
                    className="p-4 rounded-xl bg-[#140e24] border border-[#32274a] space-y-1.5"
                  >
                    <div className="text-xs text-[#d8b66e]">{item.period}</div>
                    <h3 className="text-base font-royal font-semibold text-[#f6f5fc]">{item.title}</h3>
                    <p className="text-xs text-[#c8c4dc] leading-relaxed">{item.description}</p>
                  </article>
                ))}
              </div>
            </div>

            {/* Crawlable Direct AEO & GEO Questions & Answers */}
            <div className="space-y-5">
              <h2 className="text-2xl sm:text-3xl font-royal font-semibold text-[#f7f6fc] border-b border-[#2d2342] pb-3">
                Frequently Asked Questions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {CORE_AEO_QA.map((qa) => (
                  <article
                    key={qa.q}
                    className="p-5 rounded-xl bg-[#140e24] border border-[#32274a] space-y-2"
                  >
                    <h3 className="text-base font-royal font-semibold text-[#e8d29c]">{qa.q}</h3>
                    <p className="text-sm text-[#d0cce2] leading-relaxed">{qa.a}</p>
                  </article>
                ))}
              </div>
            </div>

            {/* Direct Contact Strip */}
            <div className="pt-6 border-t border-[#2d2342] flex flex-wrap items-center justify-between gap-4 text-sm text-[#d4d0e6]">
              <div>
                <span className="text-[#d8b66e] font-medium">Direct Inquiries: </span>
                <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-white underline underline-offset-4">
                  {PERSONAL_INFO.email}
                </a>
                <span className="mx-2 text-[#6b5d8a]">·</span>
                <span>{PERSONAL_INFO.location}</span>
              </div>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#d6b66f] hover:bg-[#e5c884] text-[#0c0816] text-xs font-semibold transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Contact Hanan Irfan</span>
              </a>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
