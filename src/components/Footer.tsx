import React from 'react';
import { PageId } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ArrowUp, Mail, MapPin, ExternalLink } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-[#101827] border-t border-[#344B69] pt-14 pb-24 lg:pb-10 safe-bottom text-[#B9D5F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#344B69]/80">
          <div className="lg:col-span-2 space-y-4">
            <button
              type="button"
              onClick={() => {
                onNavigate('home');
                scrollToTop();
              }}
              className="text-left group flex items-center gap-3 cursor-pointer"
            >
              <div className="w-11 h-11 rounded-xl overflow-hidden border border-[#344B69] group-hover:border-[#63A9FF] shrink-0 bg-[#263B58] transition-colors">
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
                <h2 className="text-xl font-black font-display text-[#F4F7FB] group-hover:text-[#63A9FF] transition-colors">
                  {PERSONAL_INFO.name}
                </h2>
                <span className="text-xs font-mono text-[#AAB8CA] block">
                  Multidisciplinary Developer &amp; SEO Specialist
                </span>
              </div>
            </button>

            <p className="text-sm text-[#B9D5F5] max-w-sm leading-relaxed">
              {PERSONAL_INFO.education.degree} ({PERSONAL_INFO.education.semester}, CGPA {PERSONAL_INFO.education.cgpa}) at KFUEIT. Founder &amp; AI Developer of The Sports Room.
            </p>

            <div className="space-y-2 text-xs text-[#AAB8CA] font-mono pt-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#63A9FF] shrink-0" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#63A9FF] shrink-0" />
                <a href={`mailto:${PERSONAL_INFO.email}`} className="text-[#F4F7FB] hover:text-[#8BC5FF] transition-colors">
                  {PERSONAL_INFO.email}
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#F4F7FB] font-bold mb-4">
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
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate(item.id);
                      scrollToTop();
                    }}
                    className="text-[#B9D5F5] hover:text-[#8BC5FF] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#F4F7FB] font-bold mb-4">
              Connect
            </h3>
            <ul className="space-y-2.5 text-xs font-medium">
              {[
                PERSONAL_INFO.socials.github,
                PERSONAL_INFO.socials.linkedin,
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
                    className="text-[#B9D5F5] hover:text-[#8BC5FF] transition-colors inline-flex items-center gap-1.5"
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

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#F4F7FB] font-bold mb-4">
              Legal &amp; Trust
            </h3>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('privacy-policy');
                    scrollToTop();
                  }}
                  className="text-[#B9D5F5] hover:text-[#8BC5FF] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('terms-and-conditions');
                    scrollToTop();
                  }}
                  className="text-[#B9D5F5] hover:text-[#8BC5FF] transition-colors cursor-pointer"
                >
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('disclaimer');
                    scrollToTop();
                  }}
                  className="text-[#B9D5F5] hover:text-[#8BC5FF] transition-colors cursor-pointer"
                >
                  Disclaimer
                </button>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#B9D5F5] hover:text-[#8BC5FF] transition-colors"
                >
                  XML Sitemap
                </a>
              </li>
              <li>
                <a
                  href="/robots.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#B9D5F5] hover:text-[#8BC5FF] transition-colors"
                >
                  Robots.txt
                </a>
              </li>
              <li>
                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#B9D5F5] hover:text-[#8BC5FF] transition-colors"
                >
                  AI Context (llms.txt)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#AAB8CA]">
          <p>© {new Date().getFullYear()} Hanan Irfan. All rights reserved.</p>

          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] text-[#AAB8CA]">
              BSCS @ KFUEIT &bull; Rahim Yar Khan, Pakistan
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="px-3 py-2 rounded-xl bg-[#263B58]/80 border border-[#344B69] text-[#F4F7FB] hover:text-[#8BC5FF] hover:border-[#63A9FF] transition-colors flex items-center gap-1.5 cursor-pointer"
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
