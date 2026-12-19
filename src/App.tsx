import React, { useState, useEffect, useRef, useCallback, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Eye,
  BookOpen,
  Rotate3d,
  X,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { PageId, Project } from './types';
import { PROJECTS } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SmoothLenis } from './components/animations/SmoothLenis';
import { BackgroundMusicControl } from './components/BackgroundMusicControl';
import { ErrorBoundary } from './components/ErrorBoundary';
import { OfflineIndicator } from './components/OfflineIndicator';
import { MobileBottomNav } from './components/MobileBottomNav';
import { AnnouncementBanner } from './components/AnnouncementBanner';
import { applyPageSeo } from './lib/seo';
import { PALACE_ROOMS, PalaceZone } from './components/palace/palaceTypes';
import { ABOUT_BOOKS, type SkillBookData, type AboutBookData } from './components/palace/palaceGeometry';

const PalaceScene = lazy(() =>
  import('./components/palace/PalaceScene').then((m) => ({ default: m.PalaceScene }))
);
const PalaceExperience = lazy(() =>
  import('./components/palace/PalaceExperience').then((m) => ({ default: m.PalaceExperience }))
);

const ProjectModal = lazy(() => import('./components/ProjectModal').then((m) => ({ default: m.ProjectModal })));
const PWAInstallModal = lazy(() => import('./components/PWAInstallModal').then((m) => ({ default: m.PWAInstallModal })));
const PortfolioVoiceAssistant = lazy(() =>
  import('./components/PortfolioVoiceAssistant').then((m) => ({
    default: m.PortfolioVoiceAssistant,
  }))
);
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const SkillsPage = lazy(() => import('./pages/SkillsPage').then((m) => ({ default: m.SkillsPage })));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage').then((m) => ({ default: m.ExperiencePage })));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })));
const WebDevelopmentPage = lazy(() => import('./pages/WebDevelopmentPage').then((m) => ({ default: m.WebDevelopmentPage })));
const SeoPage = lazy(() => import('./pages/SeoPage').then((m) => ({ default: m.SeoPage })));
const GraphicDesignPage = lazy(() => import('./pages/GraphicDesignPage').then((m) => ({ default: m.GraphicDesignPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import('./pages/TermsPage').then((m) => ({ default: m.TermsPage })));
const BlockMasterPrivacyPage = lazy(() =>
  import('./pages/BlockMasterPrivacyPage').then((m) => ({ default: m.BlockMasterPrivacyPage }))
);
const BlockMasterTermsPage = lazy(() =>
  import('./pages/BlockMasterTermsPage').then((m) => ({ default: m.BlockMasterTermsPage }))
);
const DisclaimerPage = lazy(() => import('./pages/DisclaimerPage').then((m) => ({ default: m.DisclaimerPage })));

function getPageFromPath(path: string): PageId {
  const cleanPath = path.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (cleanPath === '' || cleanPath === 'home') return 'home';
  if (
    cleanPath === 'block-master/privacy-policy' ||
    cleanPath === 'block-master/privacy' ||
    cleanPath === 'block-master-privacy-policy'
  ) {
    return 'block-master-privacy-policy';
  }
  if (
    cleanPath === 'block-master/terms-and-conditions' ||
    cleanPath === 'block-master/terms' ||
    cleanPath === 'block-master-terms-and-conditions'
  ) {
    return 'block-master-terms-and-conditions';
  }
  if (cleanPath === 'privacy' || cleanPath === 'privacy-policy') return 'privacy-policy';
  if (cleanPath === 'terms' || cleanPath === 'terms-and-conditions') return 'terms-and-conditions';
  if (cleanPath === 'disclaimer') return 'disclaimer';

  const validPages: PageId[] = [
    'about',
    'skills',
    'experience',
    'projects',
    'services',
    'web-development',
    'seo-expert',
    'graphic-design',
    'contact',
  ];
  if (validPages.includes(cleanPath as PageId)) return cleanPath as PageId;
  return 'home';
}

function getRoomForPage(page: PageId): Exclude<PalaceZone, 'exterior' | 'entrance'> {
  switch (page) {
    case 'about':
      return 'about';
    case 'skills':
    case 'services':
    case 'web-development':
    case 'seo-expert':
      return 'skills';
    case 'projects':
    case 'graphic-design':
      return 'projects';
    case 'experience':
      return 'experience';
    case 'contact':
    case 'privacy-policy':
    case 'privacy':
    case 'terms-and-conditions':
    case 'terms':
    case 'block-master-privacy-policy':
    case 'block-master-terms-and-conditions':
    case 'disclaimer':
      return 'contact';
    default:
      return 'grand-hall';
  }
}

export default function App() {
  const initialPage = typeof window !== 'undefined' ? getPageFromPath(window.location.pathname) : 'home';

  const [currentPage, setCurrentPage] = useState<PageId>(initialPage);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [audioError, setAudioError] = useState(false);

  // Persistent single WebGL Palace Stage state shared across every route
  const scrollProgressRef = useRef<number>(initialPage === 'home' ? 0 : 1);
  const moveInputRef = useRef<{ forward: number; right: number }>({ forward: 0, right: 0 });
  const [sceneReady, setSceneReady] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [doorsOpened, setDoorsOpened] = useState(initialPage !== 'home');
  const [activeZone, setActiveZone] = useState<PalaceZone>(
    initialPage === 'home' ? 'exterior' : getRoomForPage(initialPage)
  );
  const [orbitEnabled, setOrbitEnabled] = useState(false);
  const [peekRoom, setPeekRoom] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [selectedSkillBook, setSelectedSkillBook] = useState<SkillBookData | null>(null);
  const [selectedAboutBook, setSelectedAboutBook] = useState<AboutBookData | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Automatically glide the persistent 3D camera into the matching palace room on every route change
  useEffect(() => {
    setOrbitEnabled(false);
    setPeekRoom(false);
    setHoverLabel(null);
    if (currentPage === 'home') {
      setDoorsOpened(false);
      setActiveZone('exterior');
      scrollProgressRef.current = 0;
    } else {
      setDoorsOpened(true);
      setActiveZone(getRoomForPage(currentPage));
      scrollProgressRef.current = 1;
    }
  }, [currentPage]);

  const handleReady = useCallback(() => {
    window.setTimeout(() => setSceneReady(true), 220);
  }, []);

  const handleWebGLUnavailable = useCallback(() => {
    setWebglUnavailable(true);
    setSceneReady(true);
  }, []);

  const handleEnterPalace = useCallback(() => {
    setOrbitEnabled(false);
    setDoorsOpened(true);
    setActiveZone('grand-hall');
    scrollProgressRef.current = 1;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleReturnExterior = useCallback(() => {
    setOrbitEnabled(false);
    setDoorsOpened(false);
    setActiveZone('exterior');
    scrollProgressRef.current = 0;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectRoom = useCallback(
    (zone: PalaceZone) => {
      if (zone === 'exterior' || zone === 'entrance') {
        handleReturnExterior();
        return;
      }
      setOrbitEnabled(false);
      setDoorsOpened(true);
      setActiveZone(zone);
      scrollProgressRef.current = 1;
    },
    [handleReturnExterior]
  );

  const handleToggleOrbit = useCallback(() => {
    setOrbitEnabled((prev) => !prev);
  }, []);

  const handleSubpageOrbitToggle = useCallback(() => {
    setOrbitEnabled((prev) => {
      const next = !prev;
      if (next) setPeekRoom(true);
      return next;
    });
  }, []);

  const handleTogglePeekRoom = useCallback(() => {
    setPeekRoom((prev) => {
      const next = !prev;
      if (!next) setOrbitEnabled(false);
      return next;
    });
  }, []);

  const handleSelectProjectById = useCallback((projectId: string) => {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) setSelectedProject(found);
  }, []);

  const handleSelectSkillBook = useCallback((skill: SkillBookData) => {
    setSelectedAboutBook(null);
    setSelectedSkillBook(skill);
  }, []);

  const handleSelectAboutBook = useCallback((book: AboutBookData) => {
    setSelectedSkillBook(null);
    setSelectedAboutBook(book);
  }, []);

  const handleLedClick = useCallback(() => {
    setSelectedSkillBook(null);
    setSelectedAboutBook(ABOUT_BOOKS[0]);
  }, []);

  const returnToGrandHall = useCallback(() => {
    setSelectedProject(null);
    setSelectedSkillBook(null);
    setSelectedAboutBook(null);
    setHoverLabel(null);
    if (currentPage === 'home') {
      setOrbitEnabled(false);
      setDoorsOpened(true);
      setActiveZone('grand-hall');
      scrollProgressRef.current = 1;
    }
  }, [currentPage]);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio || audioError) return;

    if (!audio.paused) {
      audio.pause();
      setAudioEnabled(false);
    } else {
      audio.volume = 0.35;
      audio
        .play()
        .then(() => {
          setAudioEnabled(true);
        })
        .catch(() => {
          setAudioEnabled(false);
        });
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    const handleVisibility = () => {
      if (document.hidden && audio && !audio.paused) {
        audio.pause();
        setAudioEnabled(false);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      if (audio) audio.pause();
    };
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const pageFromUrl = getPageFromPath(window.location.pathname);
      setCurrentPage(pageFromUrl);
      setSelectedProject(null);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (page: PageId, pushState = true) => {
    const normalized: PageId =
      page === 'privacy' ? 'privacy-policy' : page === 'terms' ? 'terms-and-conditions' : page;

    setCurrentPage(normalized);
    if (pushState && typeof window !== 'undefined') {
      const targetPath =
        normalized === 'home'
          ? '/'
          : normalized === 'block-master-privacy-policy'
          ? '/block-master/privacy-policy'
          : normalized === 'block-master-terms-and-conditions'
          ? '/block-master/terms-and-conditions'
          : `/${normalized}`;
      if (window.location.pathname !== targetPath) {
        try {
          window.history.pushState({ page: normalized }, '', targetPath);
        } catch {
          // Ignore pushState restrictions in sandboxed viewers
        }
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (typeof window === 'undefined' || !window.location.hash) return;
    const targetId = window.location.hash.slice(1);
    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 450);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    applyPageSeo(currentPage);
  }, [currentPage]);

  const isPalaceHome = currentPage === 'home';
  const activeRoomMeta = PALACE_ROOMS.find((r) => r.id === activeZone) ?? PALACE_ROOMS[0];

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <PalaceExperience
            scrollProgressRef={scrollProgressRef}
            moveInputRef={moveInputRef}
            doorsOpened={doorsOpened}
            activeZone={activeZone}
            orbitEnabled={orbitEnabled}
            sceneReady={sceneReady}
            hoverLabel={hoverLabel}
            reducedMotion={reducedMotion}
            onEnterPalace={handleEnterPalace}
            onReturnExterior={handleReturnExterior}
            onSelectRoom={handleSelectRoom}
            onToggleOrbit={handleToggleOrbit}
            onNavigate={handleNavigate}
            onSelectProject={(p) => setSelectedProject(p)}
          />
        );
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      case 'skills':
        return <SkillsPage />;
      case 'experience':
        return <ExperiencePage />;
      case 'projects':
        return <ProjectsPage onSelectProject={(p) => setSelectedProject(p)} onNavigate={handleNavigate} />;
      case 'services':
        return <ServicesPage onNavigate={handleNavigate} />;
      case 'web-development':
        return <WebDevelopmentPage onNavigate={handleNavigate} />;
      case 'seo-expert':
        return <SeoPage onNavigate={handleNavigate} />;
      case 'graphic-design':
        return <GraphicDesignPage onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage onNavigate={handleNavigate} />;
      case 'privacy-policy':
      case 'privacy':
        return <PrivacyPage onNavigate={handleNavigate} />;
      case 'terms-and-conditions':
      case 'terms':
        return <TermsPage onNavigate={handleNavigate} />;
      case 'block-master-privacy-policy':
        return <BlockMasterPrivacyPage onNavigate={handleNavigate} />;
      case 'block-master-terms-and-conditions':
        return <BlockMasterTermsPage onNavigate={handleNavigate} />;
      case 'disclaimer':
        return <DisclaimerPage onNavigate={handleNavigate} />;
      default:
        return (
          <PalaceExperience
            scrollProgressRef={scrollProgressRef}
            moveInputRef={moveInputRef}
            doorsOpened={doorsOpened}
            activeZone={activeZone}
            orbitEnabled={orbitEnabled}
            sceneReady={sceneReady}
            hoverLabel={hoverLabel}
            reducedMotion={reducedMotion}
            onEnterPalace={handleEnterPalace}
            onReturnExterior={handleReturnExterior}
            onSelectRoom={handleSelectRoom}
            onToggleOrbit={handleToggleOrbit}
            onNavigate={handleNavigate}
            onSelectProject={(p) => setSelectedProject(p)}
          />
        );
    }
  };

  return (
    <ErrorBoundary>
      <SmoothLenis>
        <div className="min-h-screen text-[#f4f2fc] font-sans relative overflow-x-clip selection:bg-[#8d64df]/35 selection:text-[#f8f7fd] bg-[#07060d]">
          {/* Single Persistent 3D Palace Stage mounted once across all routes */}
          <div
            className={`fixed inset-0 z-0 overflow-hidden bg-[#07060d] ${
              isPalaceHome || peekRoom ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            {!webglUnavailable ? (
              <Suspense fallback={null}>
                <PalaceScene
                  scrollProgressRef={scrollProgressRef}
                  moveInputRef={moveInputRef}
                  doorsOpened={doorsOpened}
                  activeZone={activeZone}
                  orbitEnabled={orbitEnabled}
                  reducedMotion={reducedMotion}
                  onReady={handleReady}
                  onWebGLUnavailable={handleWebGLUnavailable}
                  onDoorClick={handleEnterPalace}
                  onHoverInteractive={setHoverLabel}
                  onSelectRoom={handleSelectRoom}
                  onSelectProjectById={handleSelectProjectById}
                  onSelectSkillBook={handleSelectSkillBook}
                  onSelectAboutBook={handleSelectAboutBook}
                  onLedClick={handleLedClick}
                />
              </Suspense>
            ) : (
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  background:
                    'radial-gradient(circle at 65% 22%, rgba(201,166,94,0.18), transparent 42%), linear-gradient(180deg, #07050e 0%, #190f2f 55%, #0c0916 100%)',
                }}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 1200 500"
                  className="w-full max-w-5xl opacity-50 px-6"
                >
                  <g fill="#161124" stroke="#c9a65e" strokeWidth="1.5">
                    <polygon points="480,220 600,115 720,220" />
                    <rect x="495" y="220" width="210" height="210" />
                    <rect x="260" y="255" width="235" height="175" />
                    <rect x="705" y="255" width="235" height="175" />
                    <polygon points="210,255 240,145 270,255" />
                    <polygon points="930,255 960,145 990,255" />
                    <rect x="215" y="255" width="50" height="175" />
                    <rect x="935" y="255" width="50" height="175" />
                    <rect x="565" y="310" width="70" height="120" fill="#2c1d4c" />
                  </g>
                </svg>
              </div>
            )}
          </div>

          {/* Light non-blurring scrim behind sub-pages so the furnished 3D room glows vibrantly behind readable content */}
          {!isPalaceHome && !peekRoom && (
            <div
              aria-hidden="true"
              className="fixed inset-0 z-[1] pointer-events-none bg-[#07060d]/42"
            />
          )}

          {!isPalaceHome && !peekRoom && <AnnouncementBanner />}

          <Navbar
            currentPage={currentPage}
            onNavigate={handleNavigate}
            audioEnabled={audioEnabled}
            toggleAudio={toggleAudio}
          />

          <main
            className={
              isPalaceHome
                ? 'relative z-10 pointer-events-none'
                : peekRoom
                ? 'hidden'
                : 'relative z-10 pt-4 sm:pt-6'
            }
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, y: isPalaceHome ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: isPalaceHome ? 0 : -8 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
              >
                <Suspense
                  fallback={
                    <div className="min-h-screen flex items-center justify-center text-xs tracking-[0.26em] uppercase text-[#d8b66e]">
                      Loading...
                    </div>
                  }
                >
                  {renderPage()}
                </Suspense>
              </motion.div>
            </AnimatePresence>
          </main>

          {!peekRoom && (
            <div className={isPalaceHome ? 'relative z-10 pointer-events-auto' : 'relative z-10'}>
              <Footer onNavigate={handleNavigate} />
            </div>
          )}

          {/* Sub-page floating 3D Room & 360° Orbit control strip */}
          {!isPalaceHome && (
            <>
              <AnimatePresence>
                {orbitEnabled && peekRoom && (
                  <>
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="pointer-events-none fixed top-20 left-1/2 -translate-x-1/2 z-30 px-4 py-1.5 rounded-lg bg-[#100b1e]/94 border border-[#c9a65e]/55 text-xs font-medium text-[#f4efe0] tracking-wide whitespace-nowrap max-w-[94vw] truncate"
                    >
                      360° Free Walk — Drag to look · WASD / Arrows to move · Click any book or main frame
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      className="fixed bottom-32 right-5 z-40 grid grid-cols-3 gap-1.5 select-none"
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
                  </>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {hoverLabel && peekRoom && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="pointer-events-none fixed top-24 right-6 z-30 px-3.5 py-2 rounded-lg bg-[#100b1e]/94 border border-[#c9a65e]/55 text-xs font-medium text-[#f4efe0]"
                  >
                    {hoverLabel}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="fixed bottom-20 lg:bottom-5 left-1/2 -translate-x-1/2 z-40 rounded-xl bg-[#0e0a1b]/95 border border-[#c9a65e]/40 shadow-[0_14px_40px_rgba(3,2,8,0.85)] px-2.5 py-1.5 flex items-center gap-2 whitespace-nowrap max-w-[94vw] overflow-x-auto">
                <span className="text-[11px] font-mono tracking-wider text-[#d8b66e] px-2 hidden sm:inline">
                  Room {activeRoomMeta.number} · {activeRoomMeta.label}
                </span>
                <button
                  type="button"
                  onClick={handleTogglePeekRoom}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                    peekRoom
                      ? 'bg-[#d6b66f] text-[#0c0816] font-semibold'
                      : 'bg-[#1f1636] border border-[#c9a65e]/40 text-[#f3eefc] hover:border-[#e5c884]'
                  }`}
                >
                  {peekRoom ? <BookOpen className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{peekRoom ? 'Show Page' : 'Explore 3D Room'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSubpageOrbitToggle}
                  aria-pressed={orbitEnabled}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                    orbitEnabled
                      ? 'bg-[#c9a65e] text-[#0c0816] font-semibold'
                      : 'bg-[#1a132c] border border-[#4a3a6b] text-[#e6e1f4] hover:border-[#c9a65e]/70 hover:text-white'
                  }`}
                >
                  <Rotate3d className="w-3.5 h-3.5" />
                  <span>{orbitEnabled ? 'Exit 360°' : '360° Rotate'}</span>
                </button>
              </div>
            </>
          )}

          {!isPalaceHome && <MobileBottomNav currentPage={currentPage} onNavigate={handleNavigate} />}

          {selectedProject && (
            <Suspense fallback={null}>
              <ProjectModal project={selectedProject} onClose={returnToGrandHall} />
            </Suspense>
          )}

          {/* Interactive Skill Book Modal (opens when clicking any book on the Skills Library Shelf) */}
          <AnimatePresence>
            {selectedSkillBook && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={returnToGrandHall}
                className="fixed inset-0 z-[80] bg-[#07060d]/82 flex items-center justify-center p-4"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 12 }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-md rounded-2xl bg-[#130d24] border border-[#c9a65e]/55 shadow-[0_24px_64px_rgba(3,2,8,0.9)] p-6 space-y-4 relative"
                >
                  <button
                    type="button"
                    aria-label="Close skill book"
                    onClick={returnToGrandHall}
                    className="absolute top-4 right-4 p-1.5 rounded-lg text-[#c8c4dc] hover:text-white hover:bg-[#23193c] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="space-y-1 pr-6">
                    <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#d8b66e]">
                      {selectedSkillBook.category}
                    </p>
                    <h3 className="text-2xl font-royal font-semibold text-[#faf7f0]">
                      {selectedSkillBook.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#d8d4e8] leading-relaxed">
                    {selectedSkillBook.description}
                  </p>
                  <div className="pt-2 flex items-center justify-between gap-3 border-t border-[#2f2447]">
                    <span className="text-[11px] font-mono text-[#a99ec8]">
                      HI · Skills Library Volume
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSkillBook(null);
                        handleNavigate('skills');
                      }}
                      className="px-4 py-2 rounded-lg bg-[#d6b66f] hover:bg-[#e5c884] text-[#0c0816] text-xs font-semibold cursor-pointer"
                    >
                      Open Skills Page
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Interactive About Me Book Modal (opens instantly on Grand Hall Frame or About Me Shelf book click) */}
          <AnimatePresence>
            {selectedAboutBook && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={returnToGrandHall}
                className="fixed inset-0 z-[80] bg-[#07060d]/82 flex items-center justify-center p-4"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 12 }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-lg rounded-2xl bg-[#130d24] border border-[#c9a65e]/55 shadow-[0_24px_64px_rgba(3,2,8,0.9)] p-6 space-y-4 relative"
                >
                  <button
                    type="button"
                    aria-label="Close about book"
                    onClick={returnToGrandHall}
                    className="absolute top-4 right-4 p-1.5 rounded-lg text-[#c8c4dc] hover:text-white hover:bg-[#23193c] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="space-y-1 pr-6">
                    <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#d8b66e]">
                      {selectedAboutBook.badge} · {selectedAboutBook.category}
                    </p>
                    <h3 className="text-2xl font-royal font-semibold text-[#faf7f0]">
                      {selectedAboutBook.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#e0dced] leading-relaxed">
                    {selectedAboutBook.summary}
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#c9c4dc] border-l-2 border-[#c9a65e]/45 pl-3.5">
                    {selectedAboutBook.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#2f2447]">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {ABOUT_BOOKS.map((vol) => (
                        <button
                          key={vol.id}
                          type="button"
                          onClick={() => setSelectedAboutBook(vol)}
                          className={`px-2 py-1 rounded text-[11px] font-mono cursor-pointer transition-colors ${
                            vol.id === selectedAboutBook.id
                              ? 'bg-[#d6b66f] text-[#0c0816] font-semibold'
                              : 'bg-[#1d1533] text-[#c8c3dc] hover:bg-[#2a1e47]'
                          }`}
                        >
                          {vol.badge}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const target = selectedAboutBook.linkPage || 'about';
                        setSelectedAboutBook(null);
                        handleNavigate(target);
                      }}
                      className="px-4 py-2 rounded-lg bg-[#d6b66f] hover:bg-[#e5c884] text-[#0c0816] text-xs font-semibold cursor-pointer"
                    >
                      Open Full Page
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          <audio
            ref={audioRef}
            src="/assets/aistudio/pilot2kid-wallpaper-glow-k-pop-312341_ace7dd72.mp3"
            loop
            preload="none"
            onPlay={() => setAudioEnabled(true)}
            onPause={() => setAudioEnabled(false)}
            onError={() => {
              setAudioError(true);
              setAudioEnabled(false);
            }}
          />
          {!isPalaceHome && (
            <BackgroundMusicControl isPlaying={audioEnabled} onToggle={toggleAudio} disabled={audioError} />
          )}

          <OfflineIndicator />

          <Suspense fallback={null}>
            <PortfolioVoiceAssistant
              onNavigate={handleNavigate}
              onSelectProject={(p) => setSelectedProject(p)}
            />
          </Suspense>

          <Suspense fallback={null}>
            <PWAInstallModal />
          </Suspense>
        </div>
      </SmoothLenis>
    </ErrorBoundary>
  );
}
