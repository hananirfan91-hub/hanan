import React from 'react';
import { PageId } from '../types';
import { ShieldCheck, Mail, ArrowLeft, ArrowRight, Globe2, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface PrivacyPageProps {
  onNavigate?: (page: PageId) => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ onNavigate }) => {
  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('home');
    }
  };

  const handleTermsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('terms-and-conditions');
    }
  };

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10 text-[#B9D5F5]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <a
          href="/"
          onClick={handleHomeClick}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#263B58]/80 border border-[#344B69] hover:border-[#63A9FF] text-xs font-semibold text-[#F4F7FB] hover:text-[#8BC5FF] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </a>
        <a
          href="/terms-and-conditions"
          onClick={handleTermsClick}
          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#63A9FF] hover:text-[#8BC5FF] transition-colors"
        >
          <span>Terms and Conditions</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>

      <header className="space-y-4 border-b border-[#344B69] pb-7">
        <div className="flex items-center gap-2 text-[#63A9FF] text-xs font-mono font-semibold uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4" />
          <span>Legal Documentation</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black font-display text-[#F4F7FB] tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-xs font-mono text-[#AAB8CA]">
          Last Updated: December 4, 2026
        </p>
        <p className="text-sm sm:text-base text-[#B9D5F5] leading-relaxed">
          Welcome to the personal portfolio website of Hanan Irfan. Your privacy is important to me. This Privacy Policy explains how information may be collected, used, stored, and protected when you visit this website, use its features, or communicate with me.
        </p>
      </header>

      <div className="space-y-8 text-sm sm:text-[15px] leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            1. Information We Collect
          </h2>
          <p>
            This portfolio is designed to showcase professional skills, projects, services, and achievements.
          </p>
          <p>Depending on the features you use, information may include:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Name and email address provided through contact forms.</li>
            <li>Messages and information voluntarily submitted through communication channels.</li>
            <li>Technical information such as browser type, device type, operating system, and general usage information.</li>
            <li>Information collected through analytics or hosting services, if enabled.</li>
            <li>Information voluntarily shared through external communication platforms.</li>
          </ul>
          <p>
            I do not intentionally request sensitive personal information through this website.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            2. How Information Is Used
          </h2>
          <p>Information may be used to:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Respond to inquiries and messages.</li>
            <li>Discuss development projects and professional collaborations.</li>
            <li>Improve website performance and user experience.</li>
            <li>Maintain website security.</li>
            <li>Understand website traffic and usage where analytics are enabled.</li>
            <li>Provide requested services and communication.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            3. Cookies and Analytics
          </h2>
          <p>
            This website or its third-party providers may use cookies and similar technologies to improve functionality, analyze traffic, and maintain website performance.
          </p>
          <p>
            You can manage cookies through your browser settings. Disabling cookies may affect certain website features.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            4. Third-Party Services
          </h2>
          <p>
            This website may contain links to external services, including LinkedIn, GitHub, Google Play, Instagram, X, and other websites.
          </p>
          <p>
            These services have their own privacy policies and data practices. I do not control or take responsibility for their privacy practices.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            5. Information Sharing
          </h2>
          <p>I do not sell visitors&apos; personal information.</p>
          <p>
            Information may be shared with relevant service providers when necessary to operate the website, deliver requested services, maintain security, or comply with legal obligations.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            6. Data Security
          </h2>
          <p>
            Reasonable measures are taken to protect information provided through this website. However, no internet transmission or electronic storage method can guarantee absolute security.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            7. Data Retention
          </h2>
          <p>
            Information submitted through contact forms or other communication channels may be retained for as long as necessary to respond to inquiries, maintain communication, provide services, or meet legal requirements.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            8. Children&apos;s Privacy
          </h2>
          <p>
            This website is not specifically directed toward children under the age of 13. I do not knowingly collect personal information from children through this website.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            9. Your Privacy Rights
          </h2>
          <p>
            Depending on applicable laws, you may request access to, correction of, or deletion of personal information you have voluntarily provided.
          </p>
          <p>
            For privacy-related requests, please contact me using the information below.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            10. External Links
          </h2>
          <p>
            Links to external websites and applications are provided for convenience. I am not responsible for their content, security, availability, or privacy practices.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            11. Changes to This Privacy Policy
          </h2>
          <p>
            This Privacy Policy may be updated when website features, services, or privacy practices change. The latest version will be published on this page with an updated date.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#F4F7FB]">
            12. Contact Information
          </h2>
          <div className="p-5 sm:p-6 rounded-2xl surface-card space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-xs font-mono text-[#AAB8CA] block">Name</span>
                <span className="font-bold text-[#F4F7FB]">{PERSONAL_INFO.name}</span>
              </div>
              <div>
                <span className="text-xs font-mono text-[#AAB8CA] block">Email</span>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-[#63A9FF] hover:text-[#8BC5FF] underline inline-flex items-center gap-1.5 font-medium break-all"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  <span>{PERSONAL_INFO.email}</span>
                </a>
              </div>
              <div>
                <span className="text-xs font-mono text-[#AAB8CA] block">Website</span>
                <a
                  href="https://hanan56.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#63A9FF] hover:text-[#8BC5FF] underline inline-flex items-center gap-1.5 font-medium"
                >
                  <Globe2 className="w-3.5 h-3.5 shrink-0" />
                  <span>https://hanan56.vercel.app</span>
                </a>
              </div>
              <div>
                <span className="text-xs font-mono text-[#AAB8CA] block">LinkedIn</span>
                <a
                  href="https://linkedin.com/in/hananirfan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#63A9FF] hover:text-[#8BC5FF] underline inline-flex items-center gap-1.5 font-medium"
                >
                  <span>https://linkedin.com/in/hananirfan</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </div>
          </div>

          <p className="text-sm font-medium text-[#F4F7FB] pt-1">
            By using this website, you acknowledge that you have read this Privacy Policy.
          </p>
        </section>
      </div>

      <footer className="pt-6 border-t border-[#344B69] flex flex-wrap items-center justify-between gap-3">
        <a
          href="/"
          onClick={handleHomeClick}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#63A9FF] hover:bg-[#8BC5FF] text-[#101827] text-xs font-bold transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </a>
        {onNavigate && (
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-4 py-2.5 rounded-xl bg-[#263B58]/80 border border-[#344B69] hover:border-[#63A9FF] text-[#F4F7FB] hover:text-[#8BC5FF] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>Contact Hanan Irfan</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </footer>
    </article>
  );
};
