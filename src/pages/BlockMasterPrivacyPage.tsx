import React from 'react';
import { PageId } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import {
  Gamepad2,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  Mail,
  Globe2,
  ExternalLink,
} from 'lucide-react';

interface BlockMasterPrivacyPageProps {
  onNavigate?: (page: PageId) => void;
}

export const BlockMasterPrivacyPage: React.FC<BlockMasterPrivacyPageProps> = ({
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
          href="/block-master/terms-and-conditions"
          onClick={(e) => handleNav(e, 'block-master-terms-and-conditions')}
          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#A78BFA] hover:text-[#DDD6FE] transition-colors"
        >
          <span>BLOCK MASTER Terms &amp; Conditions</span>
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
            <ShieldCheck className="w-4 h-4" />
            <span>Privacy Policy</span>
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black font-display text-[#F4F7FB] tracking-tight">
          Privacy Policy — BLOCK MASTER
        </h1>

        <p className="text-xs font-mono text-[#AAB8CA]">
          Last Updated: December 4, 2026 &bull; Developer: {PERSONAL_INFO.name}
        </p>

        <p className="text-sm sm:text-base text-[#B9D5F5] leading-relaxed">
          This Privacy Policy explains how information is handled when you download, install, test, or play the{' '}
          <strong className="text-[#F4F7FB]">BLOCK MASTER</strong> mobile block puzzle game developed by{' '}
          <strong className="text-[#F4F7FB]">{PERSONAL_INFO.name}</strong> and distributed through Google Play (including Closed Testing and public releases).
        </p>
      </header>

      <div className="space-y-8 text-sm sm:text-[15px] leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            1. Overview &amp; Game Data Principles
          </h2>
          <p>
            BLOCK MASTER is designed as an enjoyable, lightweight block puzzle game. Respecting player privacy is a core priority. The game does not require you to create an account, sign in with a social profile, or submit sensitive personal information to play.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            2. Information Stored Locally on Your Device
          </h2>
          <p>
            To provide smooth gameplay continuity, BLOCK MASTER stores essential game state locally on your device, which may include:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>High scores, current puzzle board state, and completed game progress.</li>
            <li>In-game preferences such as audio, sound effects, haptics, or visual theme settings.</li>
          </ul>
          <p>
            This local game data remains on your device and is not sold or transferred as personal profile data.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            3. Closed Testing &amp; Voluntary Feedback
          </h2>
          <p>
            If you participate in the Google Play Closed Testing program for BLOCK MASTER or contact the developer with bug reports, feature suggestions, or crash feedback:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Your Google Play account email address may be used solely to authorize closed-testing opt-in access on Google Play Console.
            </li>
            <li>
              Any messages, screenshots, or feedback you voluntarily send via email or messaging channels are used exclusively to respond to you and improve BLOCK MASTER.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            4. Platform Diagnostics &amp; Third-Party Services
          </h2>
          <p>
            When installed from Google Play, Android and Google Play Services may collect standard platform-level technical diagnostics (such as app install counts, anonymized crash reports, ANR logs, device model, and Android OS version) according to Google&apos;s own privacy policy and your device privacy settings.
          </p>
          <p>
            If future updates integrate additional third-party analytics, leaderboards, or advertising SDKs, this Privacy Policy will be updated transparently prior to release.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            5. Device Permissions
          </h2>
          <p>
            BLOCK MASTER is engineered to request only minimal permissions needed to run reliably. It does not request access to your contacts, SMS, call logs, microphone, camera, files unrelated to gameplay, or precise background location.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            6. Information Sharing &amp; Security
          </h2>
          <p>
            I do not sell, rent, or trade players&apos; personal information. Voluntary tester inquiries and feedback are kept confidential and used strictly for game development, troubleshooting, or legal compliance when required.
          </p>
          <p>
            Reasonable technical practices are followed to safeguard any communication shared with the developer, though no digital transmission method guarantees absolute security.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            7. Data Retention &amp; Your Controls
          </h2>
          <p>
            You can delete locally saved BLOCK MASTER game progress at any time by clearing the app&apos;s storage in Android Settings or uninstalling the game.
          </p>
          <p>
            If you shared feedback or requested closed-testing access via email and would like your correspondence deleted or updated, contact me using the details below.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            8. Children&apos;s Privacy
          </h2>
          <p>
            BLOCK MASTER does not knowingly collect personally identifiable information from children under 13 years of age (or the applicable age of consent in your jurisdiction). If you believe a child has voluntarily submitted personal information via direct support channels, please contact me so it can be promptly removed.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            9. Changes to This Privacy Policy
          </h2>
          <p>
            This Privacy Policy may be revised as BLOCK MASTER evolves from closed testing to public release. Updates will be published directly on this page with an updated &quot;Last Updated&quot; date.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            10. Developer Contact Information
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
                  href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('BLOCK MASTER Privacy Inquiry')}`}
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
            By installing or playing BLOCK MASTER, you acknowledge that you have read this Privacy Policy.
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
            href="/block-master/terms-and-conditions"
            onClick={(e) => handleNav(e, 'block-master-terms-and-conditions')}
            className="px-4 py-2.5 rounded-xl bg-[#263B58]/80 border border-[#344B69] hover:border-[#A78BFA] text-[#F4F7FB] hover:text-[#DDD6FE] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            <span>BLOCK MASTER Terms</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="/privacy-policy"
            onClick={(e) => handleNav(e, 'privacy-policy')}
            className="px-4 py-2.5 rounded-xl bg-[#263B58]/80 border border-[#344B69] hover:border-[#63A9FF] text-[#F4F7FB] hover:text-[#8BC5FF] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Portfolio Privacy Policy</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </footer>
    </article>
  );
};
