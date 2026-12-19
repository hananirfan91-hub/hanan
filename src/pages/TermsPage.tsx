import React from 'react';
import { PageId } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import { FileText, ArrowLeft, ArrowRight, Mail, Globe2, ExternalLink } from 'lucide-react';

interface TermsPageProps {
  onNavigate?: (page: PageId) => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigate }) => {
  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('home');
    }
  };

  const handlePrivacyClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('privacy-policy');
    }
  };

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10 text-[#d4d0e6]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <a
          href="/"
          onClick={handleHomeClick}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#161026]/80 border border-[#382c54] hover:border-[#c9a65e] text-xs font-semibold text-[#f6f4fc] hover:text-[#e0c37f] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </a>
        <a
          href="/privacy-policy"
          onClick={handlePrivacyClick}
          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#c9a65e] hover:text-[#e0c37f] transition-colors"
        >
          <span>Privacy Policy</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>

      <header className="space-y-4 border-b border-[#382c54] pb-7">
        <div className="flex items-center gap-2 text-[#c9a65e] text-xs font-mono font-semibold uppercase tracking-wider">
          <FileText className="w-4 h-4" />
          <span>Legal Documentation</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black font-display text-[#f6f4fc] tracking-tight">
          Terms and Conditions
        </h1>
        <p className="text-xs font-mono text-[#a8a2c2]">
          Last Updated: December 4, 2026
        </p>
        <p className="text-sm sm:text-base text-[#d4d0e6] leading-relaxed">
          Welcome to the personal portfolio website of Hanan Irfan. These Terms and Conditions govern your access to and use of this website. By visiting or using this website, you agree to these terms.
        </p>
      </header>

      <div className="space-y-8 text-sm sm:text-[15px] leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#f6f4fc]">
            1. Website Purpose
          </h2>
          <p>
            This website presents the professional profile, skills, achievements, projects, development work, and services of Hanan Irfan.
          </p>
          <p>
            It may also provide information about software applications, games, digital products, experiments, and other projects.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#f6f4fc]">
            2. Acceptance of Terms
          </h2>
          <p>
            By accessing this website, you agree to follow these Terms and Conditions and applicable laws.
          </p>
          <p>
            If you do not agree with these terms, please discontinue using the website.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#f6f4fc]">
            3. Intellectual Property
          </h2>
          <p>
            Unless otherwise stated, original content on this website belongs to Hanan Irfan.
          </p>
          <p>This includes:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Original written content and descriptions.</li>
            <li>Website design and original graphics.</li>
            <li>Personal branding materials.</li>
            <li>Original project presentations.</li>
            <li>Original software and development work.</li>
          </ul>
          <p>
            You may not reproduce, distribute, modify, or commercially use original content without prior written permission.
          </p>
          <p>
            Third-party trademarks and materials remain the property of their respective owners.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#f6f4fc]">
            4. Acceptable Use
          </h2>
          <p>You agree not to:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Use this website for unlawful activities.</li>
            <li>Attempt unauthorized access to website systems.</li>
            <li>Disrupt website functionality or security.</li>
            <li>Upload malicious code or harmful content.</li>
            <li>Copy or misuse original website content.</li>
            <li>Send spam, abusive messages, or misleading information through contact channels.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#f6f4fc]">
            5. Projects and Applications
          </h2>
          <p>
            This portfolio may contain links to applications, games, tools, and other digital projects.
          </p>
          <p>
            Each project may have separate features, availability, requirements, and terms.
          </p>
          <p>
            Features and project information may change without prior notice.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#f6f4fc]">
            6. Third-Party Websites
          </h2>
          <p>
            This website may contain links to external websites and services.
          </p>
          <p>
            I do not own or control these external platforms and am not responsible for their content, availability, security, or policies.
          </p>
          <p>
            Users access third-party services at their own discretion.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#f6f4fc]">
            7. Availability
          </h2>
          <p>
            Reasonable efforts are made to keep this website accessible. However, uninterrupted availability cannot be guaranteed.
          </p>
          <p>
            The website may be updated, modified, suspended, or temporarily unavailable.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#f6f4fc]">
            8. Professional Services
          </h2>
          <p>
            Information about development, AI integration, SEO, AEO, GEO, and other services is provided for general informational purposes.
          </p>
          <p>
            Project scope, pricing, deliverables, and timelines must be agreed upon separately.
          </p>
          <p>
            Submitting an inquiry does not automatically establish a contractual relationship.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#f6f4fc]">
            9. Limitation of Liability
          </h2>
          <p>
            To the extent permitted by applicable law, Hanan Irfan shall not be responsible for indirect losses or damages arising from the use of this website or reliance on its information.
          </p>
          <p>
            Nothing in these terms excludes liability that cannot legally be excluded.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#f6f4fc]">
            10. Privacy
          </h2>
          <p>
            Your use of this website is also subject to the{' '}
            <a
              href="/privacy-policy"
              onClick={handlePrivacyClick}
              className="text-[#c9a65e] hover:text-[#e0c37f] underline font-medium"
            >
              Privacy Policy
            </a>
            , which explains how personal information may be handled.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#f6f4fc]">
            11. Changes to These Terms
          </h2>
          <p>
            These Terms and Conditions may be updated when necessary. Revised versions will be published on this page with an updated date.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#f6f4fc]">
            12. Governing Law
          </h2>
          <p>
            These terms are intended to be interpreted in accordance with applicable laws of Pakistan, subject to mandatory legal requirements.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold font-display text-[#f6f4fc]">
            13. Contact Information
          </h2>
          <div className="p-5 sm:p-6 rounded-2xl surface-card space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-xs font-mono text-[#a8a2c2] block">Name</span>
                <span className="font-bold text-[#f6f4fc]">{PERSONAL_INFO.name}</span>
              </div>
              <div>
                <span className="text-xs font-mono text-[#a8a2c2] block">Email</span>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-[#c9a65e] hover:text-[#e0c37f] underline inline-flex items-center gap-1.5 font-medium break-all"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  <span>{PERSONAL_INFO.email}</span>
                </a>
              </div>
              <div>
                <span className="text-xs font-mono text-[#a8a2c2] block">Website</span>
                <a
                  href="https://hanan56.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#c9a65e] hover:text-[#e0c37f] underline inline-flex items-center gap-1.5 font-medium"
                >
                  <Globe2 className="w-3.5 h-3.5 shrink-0" />
                  <span>https://hanan56.vercel.app</span>
                </a>
              </div>
              <div>
                <span className="text-xs font-mono text-[#a8a2c2] block">LinkedIn</span>
                <a
                  href="https://linkedin.com/in/hananirfan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#c9a65e] hover:text-[#e0c37f] underline inline-flex items-center gap-1.5 font-medium"
                >
                  <span>https://linkedin.com/in/hananirfan</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </div>
          </div>

          <p className="text-sm font-medium text-[#f6f4fc] pt-1">
            Thank you for visiting my portfolio.
          </p>
        </section>
      </div>

      <footer className="pt-6 border-t border-[#382c54] flex flex-wrap items-center justify-between gap-3">
        <a
          href="/"
          onClick={handleHomeClick}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#c9a65e] hover:bg-[#e0c37f] text-[#07060d] text-xs font-bold transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </a>
        {onNavigate && (
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('privacy-policy')}
              className="px-4 py-2.5 rounded-xl bg-[#161026]/80 border border-[#382c54] hover:border-[#c9a65e] text-[#f6f4fc] hover:text-[#e0c37f] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Read Privacy Policy</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('disclaimer')}
              className="px-4 py-2.5 rounded-xl bg-[#161026]/80 border border-[#382c54] hover:border-[#c9a65e] text-[#f6f4fc] hover:text-[#e0c37f] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Read Disclaimer</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </footer>
    </article>
  );
};
