import React from 'react';
import { PageId } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import {
  Gamepad2,
  FileText,
  ArrowLeft,
  ArrowRight,
  Mail,
  Globe2,
  ExternalLink,
} from 'lucide-react';

interface BlockMasterTermsPageProps {
  onNavigate?: (page: PageId) => void;
}

export const BlockMasterTermsPage: React.FC<BlockMasterTermsPageProps> = ({
  onNavigate,
}) => {
  const handleNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: PageId
  ) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(page);
    }
  };

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10 text-[#B9D5F5]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <a
          href="/"
          onClick={(e) => handleNav(e, 'home')}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#263B58]/80 border border-[#344B69] hover:border-[#63A9FF] text-xs font-semibold text-[#F4F7FB] hover:text-[#8BC5FF] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </a>
        <a
          href="/block-master/privacy-policy"
          onClick={(e) => handleNav(e, 'block-master-privacy-policy')}
          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#63A9FF] hover:text-[#8BC5FF] transition-colors"
        >
          <span>BLOCK MASTER Privacy Policy</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>

      <header className="space-y-4 border-b border-[#344B69] pb-7">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider">
          <span className="inline-flex items-center gap-1.5 text-[#A78BFA]">
            <Gamepad2 className="w-4 h-4" />
            <span>BLOCK MASTER Game Project</span>
          </span>
          <span aria-hidden="true" className="text-[#344B69]">
            &middot;
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#63A9FF]">
            <FileText className="w-4 h-4" />
            <span>Terms and Conditions</span>
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black font-display text-[#F4F7FB] tracking-tight">
          Terms and Conditions — BLOCK MASTER
        </h1>

        <p className="text-xs font-mono text-[#AAB8CA]">
          Last Updated: December 4, 2026 &bull; Developer: {PERSONAL_INFO.name}
        </p>

        <p className="text-sm sm:text-base text-[#B9D5F5] leading-relaxed">
          These Terms and Conditions govern your access to, installation of, closed testing participation in, and gameplay use of the{' '}
          <strong className="text-[#F4F7FB]">BLOCK MASTER</strong> mobile puzzle game developed by{' '}
          <strong className="text-[#F4F7FB]">{PERSONAL_INFO.name}</strong>. By downloading or using BLOCK MASTER, you agree to these terms.
        </p>
      </header>

      <div className="space-y-8 text-sm sm:text-[15px] leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            1. License to Play
          </h2>
          <p>
            Subject to your compliance with these Terms and applicable app-store rules, {PERSONAL_INFO.name} grants you a limited, personal, non-exclusive, non-transferable, revocable license to download, install, and play BLOCK MASTER on compatible personal mobile devices for non-commercial entertainment.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            2. Closed Testing &amp; Pre-Release Builds
          </h2>
          <p>
            During Google Play Closed Testing or early-access phases, BLOCK MASTER may include experimental mechanics, unfinished visuals, or gameplay balance adjustments.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Features, difficulty curves, and UI layouts may change without prior notice.</li>
            <li>Local scores or game states from pre-release testing builds may be reset between major updates.</li>
            <li>Feedback shared by testers may be used freely to improve BLOCK MASTER without compensation or obligation.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            3. Intellectual Property
          </h2>
          <p>
            All original source code, game architecture, visual design, puzzle board assets, branding, audio/UI elements, and promotional descriptions associated with BLOCK MASTER are the intellectual property of {PERSONAL_INFO.name}, unless otherwise credited.
          </p>
          <p>
            You may not copy, resell, redistribute, publish, or claim ownership over any part of BLOCK MASTER without prior written permission.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            4. Fair Play &amp; Acceptable Use
          </h2>
          <p>When using BLOCK MASTER, you agree not to:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Decompile, reverse engineer, modify, or repackage the application binary (APK/AAB).</li>
            <li>Use automation tools, memory editors, cheats, or scripts to manipulate gameplay or scores.</li>
            <li>Distribute unofficial or tampered copies of BLOCK MASTER.</li>
            <li>Use the game for unlawful, abusive, or harmful purposes.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            5. App Store &amp; Platform Terms
          </h2>
          <p>
            If you download or test BLOCK MASTER via Google Play, your use of the distribution platform is also governed by Google Play&apos;s Terms of Service. Google is not responsible for providing maintenance or direct developer support for the game.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            6. Updates &amp; Availability
          </h2>
          <p>
            The developer reserves the right to update, modify, suspend, or discontinue BLOCK MASTER (or specific features) at any time. Continued use after an update constitutes acceptance of the updated build and terms.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            7. Disclaimer of Warranties
          </h2>
          <p>
            BLOCK MASTER is provided on an &quot;as is&quot; and &quot;as available&quot; basis without warranties of any kind, whether express or implied, including merchantability, fitness for a particular purpose, or uninterrupted error-free operation across all hardware devices.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            8. Limitation of Liability
          </h2>
          <p>
            To the fullest extent permitted by applicable law, {PERSONAL_INFO.name} shall not be liable for any indirect, incidental, consequential, or data-loss damages arising from your installation, testing, or use of BLOCK MASTER. Nothing in these terms limits liability that cannot legally be excluded.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            9. Privacy
          </h2>
          <p>
            Your use of BLOCK MASTER is also governed by the{' '}
            <a
              href="/block-master/privacy-policy"
              onClick={(e) => handleNav(e, 'block-master-privacy-policy')}
              className="text-[#63A9FF] hover:text-[#8BC5FF] underline font-medium"
            >
              BLOCK MASTER Privacy Policy
            </a>
            , which describes how local game data and voluntary tester feedback are handled.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            10. Changes &amp; Governing Law
          </h2>
          <p>
            These Terms and Conditions may be updated as BLOCK MASTER progresses. Updated versions will appear on this page with a new effective date. These terms are intended to be interpreted in accordance with the applicable laws of Pakistan, subject to mandatory consumer laws in your region.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            11. Developer Contact Information
          </h2>
          <div className="p-5 sm:p-6 rounded-2xl surface-card space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-xs font-mono text-[#AAB8CA] block">Developer</span>
                <span className="font-bold text-[#F4F7FB]">{PERSONAL_INFO.name}</span>
              </div>
              <div>
                <span className="text-xs font-mono text-[#AAB8CA] block">Game Project</span>
                <span className="font-bold text-[#A78BFA]">BLOCK MASTER</span>
              </div>
              <div>
                <span className="text-xs font-mono text-[#AAB8CA] block">Support Email</span>
                <a
                  href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('BLOCK MASTER Terms Inquiry')}`}
                  className="text-[#63A9FF] hover:text-[#8BC5FF] underline inline-flex items-center gap-1.5 font-medium break-all"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  <span>{PERSONAL_INFO.email}</span>
                </a>
              </div>
              <div>
                <span className="text-xs font-mono text-[#AAB8CA] block">Portfolio Website</span>
                <a
                  href="https://hanan56.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#63A9FF] hover:text-[#8BC5FF] underline inline-flex items-center gap-1.5 font-medium"
                >
                  <Globe2 className="w-3.5 h-3.5 shrink-0" />
                  <span>https://hanan56.vercel.app</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </div>
            </div>
          </div>

          <p className="text-sm font-medium text-[#F4F7FB] pt-1">
            Thank you for testing and playing BLOCK MASTER.
          </p>
        </section>
      </div>

      <footer className="pt-6 border-t border-[#344B69] flex flex-wrap items-center justify-between gap-3">
        <a
          href="/"
          onClick={(e) => handleNav(e, 'home')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#63A9FF] hover:bg-[#8BC5FF] text-[#101827] text-xs font-bold transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </a>
        <div className="flex flex-wrap gap-3">
          <a
            href="/block-master/privacy-policy"
            onClick={(e) => handleNav(e, 'block-master-privacy-policy')}
            className="px-4 py-2.5 rounded-xl bg-[#263B58]/80 border border-[#344B69] hover:border-[#A78BFA] text-[#F4F7FB] hover:text-[#DDD6FE] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            <span>BLOCK MASTER Privacy Policy</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="/terms-and-conditions"
            onClick={(e) => handleNav(e, 'terms-and-conditions')}
            className="px-4 py-2.5 rounded-xl bg-[#263B58]/80 border border-[#344B69] hover:border-[#63A9FF] text-[#F4F7FB] hover:text-[#8BC5FF] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Portfolio Terms</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </footer>
    </article>
  );
};
