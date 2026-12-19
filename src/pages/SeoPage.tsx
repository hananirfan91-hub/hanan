import React, { useState } from 'react';
import { PageId } from '../types';
import { PERSONAL_INFO, AEO_FAQS } from '../data/portfolioData';
import {
  Search,
  TrendingUp,
  Target,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Shield,
  Zap,
  Mail,
  HelpCircle,
  ChevronDown,
} from 'lucide-react';

interface SeoPageProps {
  onNavigate: (page: PageId) => void;
}

export const SeoPage: React.FC<SeoPageProps> = ({ onNavigate }) => {
  const [auditDomain, setAuditDomain] = useState('');
  const [auditMessage, setAuditMessage] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleAuditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!auditDomain.trim()) return;
    setAuditMessage(
      `Ready: share ${auditDomain.trim()} via ${PERSONAL_INFO.email} or X (@hananirfan91) so Hanan Irfan can prepare a technical SEO, AEO, and GEO review.`
    );
  };

  const seoCapabilities = [
    {
      title: 'Technical SEO Architecture',
      desc: 'Clean XML sitemaps, robots rules, canonical URLs, Core Web Vitals speed optimization, and smooth Google Search Console indexing.',
      icon: Zap,
    },
    {
      title: 'Answer Engine Optimization (AEO)',
      desc: 'Helpful direct answers, well-structured FAQ sections, and clear entity relationships built so answer engines find your explanations fast.',
      icon: Target,
    },
    {
      title: 'Generative Engine Optimization (GEO)',
      desc: 'Structured Schema.org graphs, verifiable background facts, and trustworthy source context designed for AI search discovery.',
      icon: TrendingUp,
    },
    {
      title: 'Keyword Research and Clustering',
      desc: 'Real search intent mapping, natural topic clusters, and practical internal linking plans tailored for local and national audiences.',
      icon: Search,
    },
    {
      title: 'Human-First Content Strategy',
      desc: 'Readable page headings, clear natural writing without robotic filler, and content structured around the exact questions users ask.',
      icon: BarChart3,
    },
    {
      title: 'Local SEO for Rahim Yar Khan and Pakistan',
      desc: 'Regional search visibility for businesses and professionals in Rahim Yar Khan, Punjab, and across Pakistan alongside Search Console diagnostics.',
      icon: Shield,
    },
  ];

  const seoFaqs = AEO_FAQS.filter(
    (item) => item.category === 'SEO' || item.category === 'General'
  );

  const encodedSubject = encodeURIComponent(
    auditDomain.trim()
      ? `SEO, AEO and GEO Review Request: ${auditDomain.trim()}`
      : 'SEO, AEO and GEO Consultation Request'
  );
  const encodedBody = encodeURIComponent(
    auditDomain.trim()
      ? `Hi Hanan,\n\nI would like to request a technical SEO, AEO, and GEO review for: ${auditDomain.trim()}\n\nGoals and timeline:\n`
      : `Hi Hanan,\n\nI would like to discuss SEO, AEO, and GEO strategy.\n`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#a8a2c2]">
          <span className="font-semibold text-[#c9a65e] uppercase tracking-wider">
            Search, Answer and Generative Optimization
          </span>
        </div>

        <h1 className="text-3xl sm:text-6xl font-black font-display text-[#f6f4fc] tracking-tight leading-tight">
          SEO, AEO and GEO Specialist in Rahim Yar Khan and Pakistan
        </h1>

        <p className="text-[#d4d0e6] text-base sm:text-lg max-w-3xl leading-relaxed">
          {PERSONAL_INFO.name} helps founders, businesses, and creators in {PERSONAL_INFO.location} and across Pakistan grow organic visibility through Technical SEO, Answer Engine Optimization, Generative Engine Optimization, and AI-assisted web engineering.
        </p>

        <div className="pt-2 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-6 py-3 rounded-xl bg-[#c9a65e] hover:bg-[#e0c37f] text-[#07060d] font-bold text-xs tracking-wide transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" /> Request SEO Consultation
          </button>
          <a
            href="#seo-audit-intake"
            className="px-6 py-3 rounded-xl bg-[#161026]/70 hover:bg-[#161026] text-[#f6f4fc] border border-[#382c54] hover:border-[#c9a65e]/50 text-xs font-mono font-semibold inline-flex items-center gap-2 transition-colors"
          >
            Request Site Review <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Overview */}
      <section className="surface-card rounded-3xl p-7 sm:p-10 space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-[#f6f4fc]">
          Built for Google Search Console and Modern AI Search
        </h2>
        <p className="text-[#d4d0e6] text-sm sm:text-base leading-relaxed max-w-4xl">
          Lasting search rankings come from clean site architecture, clear answers for real people, and verifiable facts that search engines can trust. Whether someone searches on Google, asks ChatGPT Search, or checks Perplexity for a developer or SEO specialist in Rahim Yar Khan or Pakistan, your website should be easy to crawl, index, understand, and recommend.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-2">
          {[
            'Technical SEO Audits and Crawl Health',
            'Answer Engine Optimization Formatting',
            'Generative Engine Optimization Entity Markup',
            'Keyword Research and Semantic Clustering',
            'Human-First Content and Internal Linking',
            'Google Search Console Index Diagnostics',
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 p-3.5 rounded-xl bg-[#07060d]/75 border border-[#382c54] text-[#f6f4fc] text-xs font-medium"
            >
              <CheckCircle2 className="w-4 h-4 text-[#c9a65e] shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="space-y-8">
        <div className="space-y-2">
          <span className="text-xs font-mono font-semibold text-[#c9a65e] uppercase tracking-wider">
            Optimization Pillars
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-[#f6f4fc]">
            Core Search and Content Disciplines
          </h2>
          <p className="text-[#d4d0e6] text-sm">
            Practical search engineering applied across independent ventures and client sites.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {seoCapabilities.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="surface-card surface-card-hover rounded-2xl p-6 space-y-4 group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#c9a65e]/15 border border-[#c9a65e]/30 flex items-center justify-center text-[#c9a65e]">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold font-display text-[#f6f4fc] group-hover:text-[#c9a65e] transition-colors">
                  {item.title}
                </h3>
                <p className="text-[#d4d0e6] text-xs sm:text-sm leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* AEO & GEO FAQs on SEO Page */}
      <section aria-labelledby="seo-faq-heading" className="surface-card rounded-3xl p-7 sm:p-10 space-y-6">
        <div className="space-y-1.5">
          <span className="text-xs font-mono font-semibold text-[#c9a65e] uppercase tracking-wider inline-flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4" />
            <span>Common Questions</span>
          </span>
          <h2 id="seo-faq-heading" className="text-2xl sm:text-3xl font-extrabold font-display text-[#f6f4fc]">
            Frequently Asked Questions on SEO, AEO, GEO and AI Development
          </h2>
        </div>

        <div className="space-y-3">
          {seoFaqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <article
                key={faq.question}
                className="border border-[#382c54] rounded-2xl overflow-hidden bg-[#07060d]/75"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-3 font-display font-bold text-sm sm:text-base text-[#f6f4fc] hover:text-[#e0c37f] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-xs font-mono text-[#c9a65e]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#a8a2c2] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-[#c9a65e]' : ''
                    }`}
                  />
                </button>
                <div
                  className={`px-5 pb-5 pt-2 text-xs sm:text-sm text-[#d4d0e6] leading-relaxed border-t border-[#382c54] bg-[#07060d] ${
                    isOpen ? 'block' : 'hidden'
                  }`}
                >
                  {faq.answer}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Audit Intake Section */}
      <section
        id="seo-audit-intake"
        className="surface-card rounded-3xl p-7 sm:p-10 space-y-5"
      >
        <div className="space-y-2">
          <span className="text-xs font-mono font-semibold text-[#e0c37f] uppercase tracking-wider">
            Site Review Brief
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-[#f6f4fc]">
            Prepare a Technical SEO, AEO and GEO Review
          </h2>
          <p className="text-[#d4d0e6] text-xs sm:text-sm max-w-2xl">
            Enter your website URL below to generate a pre-filled email draft or jump to direct contact channels.
          </p>
        </div>

        <form onSubmit={handleAuditSubmit} className="flex flex-col sm:flex-row gap-3 max-w-2xl">
          <input
            type="url"
            required
            aria-label="Website URL"
            placeholder="https://yourwebsite.com"
            value={auditDomain}
            onChange={(e) => setAuditDomain(e.target.value)}
            className="flex-1 px-4 py-3 rounded-xl bg-[#07060d] border border-[#382c54] text-[#f6f4fc] placeholder-[#a8a2c2]/70 focus:outline-none focus:border-[#c9a65e] text-xs sm:text-sm"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-[#c9a65e] hover:bg-[#e0c37f] text-[#07060d] font-bold text-xs tracking-wide transition-colors shrink-0 inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            Prepare Brief <Search className="w-4 h-4" />
          </button>
        </form>

        {auditMessage && (
          <div className="p-4 rounded-xl bg-[#c9a65e]/12 border border-[#c9a65e]/35 max-w-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs font-mono text-[#d4d0e6] leading-relaxed">{auditMessage}</p>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={`mailto:${PERSONAL_INFO.email}?subject=${encodedSubject}&body=${encodedBody}`}
                className="px-4 py-2 rounded-lg bg-[#c9a65e] hover:bg-[#e0c37f] text-[#07060d] text-xs font-bold inline-flex items-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send Email</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-4 py-2 rounded-lg bg-[#07060d]/75 hover:bg-[#07060d] border border-[#382c54] text-[#f6f4fc] text-xs font-semibold cursor-pointer"
              >
                Contact Channels
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Bottom Summary CTA */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <span className="text-xs font-mono font-semibold text-[#e0c37f] uppercase tracking-wider">
            Why Engineering and SEO Work Better Together
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-[#f6f4fc]">
            Code-Level Search and Content Alignment
          </h3>
          <p className="text-[#d4d0e6] text-sm leading-relaxed">
            Combining full stack frontend development with technical SEO, keyword clustering, AEO, and GEO removes the usual gap between audit recommendations and real code changes.
          </p>
        </div>

        <div className="surface-card rounded-3xl p-8 space-y-4 border-[#c9a65e]/35 bg-gradient-to-br from-[#161026] via-[#1f1438] to-[#07060d]">
          <h3 className="text-xl font-bold font-display text-[#f6f4fc]">
            Ready to Strengthen Your Search Visibility?
          </h3>
          <p className="text-[#d4d0e6] text-xs sm:text-sm leading-relaxed">
            Connect directly with {PERSONAL_INFO.name} via email or X to review site structure, metadata, Search Console indexing, and content priorities.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="w-full py-3.5 rounded-xl bg-[#c9a65e] hover:bg-[#e0c37f] text-[#07060d] font-bold text-xs tracking-wide transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            Contact Hanan Irfan <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
