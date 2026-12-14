import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Menu, X, Volume2, VolumeX, ArrowUpRight, ArrowLeft, Search } from 'lucide-react';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  audioEnabled: boolean;
  toggleAudio: () => void;
}

function getPathForPage(page: PageId): string {
  if (page === 'home') return '/';
  if (page === 'privacy') return '/privacy-policy';
  if (page === 'terms') return '/terms-and-conditions';
  if (page === 'block-master-privacy-policy') return '/block-master/privacy-policy';
  if (page === 'block-master-terms-and-conditions') return '/block-master/terms-and-conditions';
  return `/${page}`;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  audioEnabled,
  toggleAudio,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: PageId
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    handleNavClick(page);
  };

  return (
    <>
      <header
        className={`sticky top-0 left-0 right-0 z-50 safe-top transition-all duration-300 ${
          scrolled
            ? 'bg-[#101827]/95 backdrop-blur-md border-b border-[#344B69] py-3 shadow-[0_8px_32px_rgba(8,13,24,0.65)]'
            : 'bg-[#101827]/88 backdrop-blur-sm border-b border-[#344B69]/75 py-4'
        }`}
      >
        <div
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#63A9FF] to-[#8BC5FF] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />

        {/* Desktop Header (Unchanged on lg+) */}
        <div className="hidden lg:flex max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="group text-left flex items-center gap-3 shrink-0 cursor-pointer"
            id="nav-brand-logo"
          >
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-[#344B69] group-hover:border-[#63A9FF] transition-colors shrink-0 bg-[#263B58]">
              <img
                src="/avatar.webp"
                alt="Hanan Irfan portrait"
                width={40}
                height={40}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.endsWith('/avatar.jpg')) {
                    target.src = '/avatar.jpg';
                  }
                }}
                className="w-full h-full object-cover aspect-square"
              />
            </div>
            <div>
              <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-[#F4F7FB] group-hover:text-[#63A9FF] transition-colors block leading-none whitespace-nowrap">
                {PERSONAL_INFO.name}
              </span>
              <span className="text-[11px] font-mono text-[#AAB8CA] block mt-0.5 whitespace-nowrap">
                Developer &amp; SEO Specialist
              </span>
            </div>
          </a>

          <nav aria-label="Primary navigation" className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={getPathForPage(item.id)}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  id={`nav-link-${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#101827] font-bold'
                      : 'text-[#B9D5F5] hover:text-[#F4F7FB] hover:bg-[#263B58]/60'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-tab"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#63A9FF] shadow-[0_0_20px_rgba(99,169,255,0.22)] -z-10"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">

            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={toggleAudio}
              className="p-2.5 rounded-xl bg-[#263B58]/70 border border-[#344B69] text-[#B9D5F5] hover:text-[#F4F7FB] hover:border-[#63A9FF] transition-colors cursor-pointer"
              title={audioEnabled ? 'Mute background music' : 'Play background music'}
              aria-label={audioEnabled ? 'Mute background music' : 'Play background music'}
              id="btn-audio-toggle"
            >
              {audioEnabled ? (
                <Volume2 className="w-4 h-4 text-[#63A9FF]" />
              ) : (
                <VolumeX className="w-4 h-4 text-[#AAB8CA]" />
              )}
            </motion.button>

            <motion.a
              href="/contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={(e) => handleLinkClick(e, 'contact')}
              id="btn-nav-contact"
              className="rounded-xl px-4 py-2.5 text-xs font-bold bg-[#63A9FF] hover:bg-[#8BC5FF] text-[#101827] shadow-[0_0_24px_rgba(99,169,255,0.18)] transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Connect</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </motion.a>
          </div>
        </div>

        {/* Mobile App-Style Top Bar (< lg) */}
        <div className="flex lg:hidden items-center justify-between px-4 gap-2">
          <div className="w-20 flex items-center">
            {currentPage !== 'home' ? (
              <button
                type="button"
                onClick={() => handleNavClick('home')}
                aria-label="Back to Home"
                className="p-2 rounded-xl bg-[#263B58]/80 border border-[#344B69] text-[#F4F7FB] hover:border-[#63A9FF] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleNavClick('projects')}
                aria-label="Browse Projects"
                className="p-2 rounded-xl bg-[#263B58]/80 border border-[#344B69] text-[#B9D5F5] hover:text-[#F4F7FB] hover:border-[#63A9FF] transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 cursor-pointer"
            aria-label="Hanan Irfan Home"
          >
            <div className="w-8 h-8 rounded-xl overflow-hidden border border-[#63A9FF]/50 bg-[#263B58] shadow-[0_0_16px_rgba(99,169,255,0.18)]">
              <img
                src="/avatar.webp"
                alt="Hanan Irfan"
                width={32}
                height={32}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.endsWith('/avatar.jpg')) {
                    target.src = '/avatar.jpg';
                  }
                }}
                className="w-full h-full object-cover aspect-square"
              />
            </div>
            <span className="font-display font-black text-base tracking-tight text-[#F4F7FB]">
              {PERSONAL_INFO.primaryBrand}
            </span>
          </button>

          <div className="w-20 flex items-center justify-end gap-1.5">
            <button
              type="button"
              onClick={toggleAudio}
              aria-label={audioEnabled ? 'Mute background music' : 'Play background music'}
              className="p-2 rounded-xl bg-[#263B58]/80 border border-[#344B69] text-[#F4F7FB] cursor-pointer"
            >
              {audioEnabled ? <Volume2 className="w-4 h-4 text-[#63A9FF]" /> : <VolumeX className="w-4 h-4 text-[#AAB8CA]" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="btn-mobile-menu-toggle"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="p-2 rounded-xl bg-[#263B58]/80 border border-[#344B69] text-[#F4F7FB] hover:border-[#63A9FF] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] safe-top bg-[#101827]/98 pt-4 pb-24 px-6 flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-[#344B69]">
                <span className="font-display font-black text-base tracking-tight text-[#F4F7FB]">
                  {PERSONAL_INFO.primaryBrand}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-2 rounded-xl bg-[#263B58] border border-[#344B69] text-[#F4F7FB] hover:border-[#63A9FF] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#AAB8CA] mb-3">
                  More Pages
                </p>
                <div className="flex flex-col divide-y divide-[#344B69]/70">
                  {(
                    [
                      { id: 'experience', label: 'Experience' },
                      { id: 'services', label: 'Services' },
                    ] as { id: PageId; label: string }[]
                  ).map((item) => {
                    const isActive = currentPage === item.id;
                    return (
                      <a
                        key={item.id}
                        href={getPathForPage(item.id)}
                        onClick={(e) => handleLinkClick(e, item.id)}
                        className={`text-left text-lg font-display font-bold py-3.5 transition-colors flex items-center justify-between cursor-pointer ${
                          isActive ? 'text-[#63A9FF]' : 'text-[#F4F7FB] hover:text-[#8BC5FF]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="w-4 h-4 text-[#AAB8CA]" />
                      </a>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#AAB8CA] mb-2">
                  Specialties &amp; Legal
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {(
                    [
                      { id: 'web-development', label: 'Web Development' },
                      { id: 'seo-expert', label: 'SEO & AEO' },
                      { id: 'graphic-design', label: 'UI & Design' },
                      { id: 'privacy-policy', label: 'Privacy Policy' },
                      { id: 'terms-and-conditions', label: 'Terms' },
                      { id: 'block-master-privacy-policy', label: 'BLOCK MASTER Privacy' },
                      { id: 'block-master-terms-and-conditions', label: 'BLOCK MASTER Terms' },
                      { id: 'disclaimer', label: 'Disclaimer' },
                    ] as { id: PageId; label: string }[]
                  ).map((sub) => {
                    const isSubActive = currentPage === sub.id;
                    return (
                      <a
                        key={sub.id}
                        href={getPathForPage(sub.id)}
                        onClick={(e) => handleLinkClick(e, sub.id)}
                        className={`text-left px-3 py-2.5 rounded-xl border font-medium transition-colors cursor-pointer block ${
                          isSubActive
                            ? 'bg-[#63A9FF]/18 border-[#63A9FF] text-[#63A9FF]'
                            : 'bg-[#263B58]/80 border-[#344B69] text-[#F4F7FB] hover:border-[#63A9FF]'
                        }`}
                      >
                        {sub.label}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#344B69]">
              <p className="text-center text-xs text-[#AAB8CA] font-mono">
                {PERSONAL_INFO.location} &bull; {PERSONAL_INFO.education.semester}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
