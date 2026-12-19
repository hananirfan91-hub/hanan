import React from 'react';
import { PageId } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ArrowUp, Mail, MapPin, ExternalLink } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

function getPathForPage(page: PageId): string {
  if (page === 'home') return '/';
  if (page === 'privacy') return '/privacy-policy';
  if (page === 'terms') return '/terms-and-conditions';
  if (page === 'block-master-privacy-policy') return '/block-master/privacy-policy';
  if (page === 'block-master-terms-and-conditions') return '/block-master/terms-and-conditions';
  return `/${page}`;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInternalNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: PageId
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(page);
    scrollToTop();
  };

  return (
    <footer className="relative z-10 bg-[#08060f] border-t border-[#2d2342] pt-14 pb-28 lg:pb-12 safe-bottom text-[#d4d0e6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#2d2342]/85">
          <div className="lg:col-span-2 space-y-4">
            <a
              href="/"
              onClick={(e) => handleInternalNav(e, 'home')}
              className="text-left group inline-flex items-center gap-3 cursor-pointer"
            >
              <div className="w-11 h-11 rounded-xl overflow-hidden border border-[#382c54] group-hover:border-[#c9a65e] shrink-0 bg-[#161026] transition-colors">
                <img
                  src="/avatar.webp"
                  alt="Hanan Irfan portrait"
                  width={44}
                  height={44}
                  loading="lazy"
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
                <h2 className="text-xl font-black font-display text-[#f6f4fc] group-hover:text-[#c9a65e] transition-colors">
                  {PERSONAL_INFO.name}
                </h2>
                <span className="text-xs font-mono text-[#a8a2c2] block">
                  AI Developer | SEO, AEO and GEO Specialist
                </span>
              </div>
            </a>

            <div className="space-y-2 max-w-sm">
              <p className="text-sm text-[#d4d0e6] leading-relaxed">
                Professional portfolio showcasing development projects, AI solutions, technical expertise, and digital work.
              </p>
              <p className="text-xs text-[#a8a2c2] leading-relaxed">
                {PERSONAL_INFO.education.degree} ({PERSONAL_INFO.education.semester}, CGPA {PERSONAL_INFO.education.cgpa}) at KFUEIT. Founder &amp; AI Developer of The Sports Room.
              </p>
            </div>

            <div className="space-y-2 text-xs text-[#a8a2c2] font-mono pt-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#c9a65e] shrink-0" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#c9a65e] shrink-0" />
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-[#f6f4fc] hover:text-[#e0c37f] transition-colors"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
            </div>
          </div>

          <nav aria-label="Footer portfolio navigation">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#f6f4fc] font-bold mb-4">
              Portfolio
            </h3>
            <ul className="space-y-2.5 text-xs font-medium">
              {(
                [
                  { id: 'home', label: 'Home' },
                  { id: 'about', label: 'About' },
                  { id: 'projects', label: 'Projects' },
                  { id: 'skills', label: 'Skills & Stack' },
                  { id: 'experience', label: 'Experience' },
                  { id: 'services', label: 'Services' },
                  { id: 'contact', label: 'Contact' },
                ] as { id: PageId; label: string }[]
              ).map((item) => (
                <li key={item.id}>
                  <a
                    href={getPathForPage(item.id)}
                    onClick={(e) => handleInternalNav(e, item.id)}
                    className="text-[#d4d0e6] hover:text-[#e0c37f] transition-colors cursor-pointer inline-block"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#f6f4fc] font-bold mb-4">
              Connect
            </h3>
            <ul className="space-y-2.5 text-xs font-medium">
              {[
                PERSONAL_INFO.socials.linkedin,
                PERSONAL_INFO.socials.github,
                PERSONAL_INFO.socials.x,
                PERSONAL_INFO.socials.instagram,
                PERSONAL_INFO.socials.facebook,
                PERSONAL_INFO.socials.tiktok,
              ].map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#d4d0e6] hover:text-[#e0c37f] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>
                      {social.name} ({social.handle})
                    </span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer legal and quick navigation">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#f6f4fc] font-bold mb-4">
              Legal &amp; Trust
            </h3>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <a
                  href="/privacy-policy"
                  onClick={(e) => handleInternalNav(e, 'privacy-policy')}
                  className="text-[#d4d0e6] hover:text-[#e0c37f] transition-colors cursor-pointer inline-block"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms-and-conditions"
                  onClick={(e) => handleInternalNav(e, 'terms-and-conditions')}
                  className="text-[#d4d0e6] hover:text-[#e0c37f] transition-colors cursor-pointer inline-block"
                >
                  Terms and Conditions
                </a>
              </li>
              <li>
                <a
                  href="/block-master/privacy-policy"
                  onClick={(e) => handleInternalNav(e, 'block-master-privacy-policy')}
                  className="text-[#d4d0e6] hover:text-[#e0c37f] transition-colors cursor-pointer inline-block"
                >
                  BLOCK MASTER Privacy
                </a>
              </li>
              <li>
                <a
                  href="/block-master/terms-and-conditions"
                  onClick={(e) => handleInternalNav(e, 'block-master-terms-and-conditions')}
                  className="text-[#d4d0e6] hover:text-[#e0c37f] transition-colors cursor-pointer inline-block"
                >
                  BLOCK MASTER Terms
                </a>
              </li>
              <li>
                <a
                  href="/disclaimer"
                  onClick={(e) => handleInternalNav(e, 'disclaimer')}
                  className="text-[#d4d0e6] hover:text-[#e0c37f] transition-colors cursor-pointer inline-block"
                >
                  Disclaimer
                </a>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#d4d0e6] hover:text-[#e0c37f] transition-colors inline-block"
                >
                  XML Sitemap
                </a>
              </li>
              <li>
                <a
                  href="/robots.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#d4d0e6] hover:text-[#e0c37f] transition-colors inline-block"
                >
                  Robots.txt
                </a>
              </li>
              <li>
                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#d4d0e6] hover:text-[#e0c37f] transition-colors inline-block"
                >
                  AI Context (llms.txt)
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {/* Clean Primary Footer Navigation Strip & Copyright */}
        <div className="pt-8 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#a8a2c2]">
            <p>Copyright 2026 Hanan Irfan. All rights reserved.</p>

            <nav aria-label="Quick footer links" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium">
              <a
                href="/"
                onClick={(e) => handleInternalNav(e, 'home')}
                className="text-[#d4d0e6] hover:text-[#e0c37f] transition-colors"
              >
                Home
              </a>
              <a
                href="/privacy-policy"
                onClick={(e) => handleInternalNav(e, 'privacy-policy')}
                className="text-[#d4d0e6] hover:text-[#e0c37f] transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="/terms-and-conditions"
                onClick={(e) => handleInternalNav(e, 'terms-and-conditions')}
                className="text-[#d4d0e6] hover:text-[#e0c37f] transition-colors"
              >
                Terms and Conditions
              </a>
              <a
                href="https://linkedin.com/in/hananirfan"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#d4d0e6] hover:text-[#e0c37f] transition-colors inline-flex items-center gap-1"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3 opacity-65" />
              </a>
              <a
                href="/contact"
                onClick={(e) => handleInternalNav(e, 'contact')}
                className="text-[#d4d0e6] hover:text-[#e0c37f] transition-colors"
              >
                Contact
              </a>
            </nav>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#a8a2c2]">
            <span className="font-mono text-[11px] text-[#a8a2c2]">
              BSCS @ KFUEIT &bull; Rahim Yar Khan, Pakistan
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="px-3 py-2 rounded-xl bg-[#161026]/80 border border-[#382c54] text-[#f6f4fc] hover:text-[#e0c37f] hover:border-[#c9a65e] transition-colors flex items-center gap-1.5 cursor-pointer"
              id="btn-back-to-top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span className="font-mono text-[11px] font-semibold">TOP</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
