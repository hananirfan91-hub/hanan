import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SKILL_CATEGORIES, PERSONAL_INFO } from '../data/portfolioData';
import { MotionReveal } from '../components/MotionReveal';
import {
  Sparkles,
  Code,
  Cpu,
  Database,
  Search,
  Terminal,
  Layers,
  ArrowUpRight,
} from 'lucide-react';

export const SkillsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const shouldReduceMotion = useReducedMotion();

  const getCategoryIcon = (catId: string) => {
    switch (catId) {
      case 'ai':
        return <Cpu className="w-5 h-5 text-[#63A9FF]" />;
      case 'dev':
        return <Code className="w-5 h-5 text-[#8BC5FF]" />;
      case 'seo':
        return <Search className="w-5 h-5 text-[#B9D5F5]" />;
      case 'backend':
        return <Database className="w-5 h-5 text-[#63A9FF]" />;
      case 'tools':
        return <Terminal className="w-5 h-5 text-[#F4F7FB]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#63A9FF]" />;
    }
  };

  const categoriesToDisplay =
    selectedCategory === 'ALL'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="space-y-4">
        <span className="text-xs font-mono font-semibold text-[#63A9FF] uppercase tracking-wider block">
          Technical Capabilities
        </span>
        <h1 className="text-4xl sm:text-6xl font-black font-display text-[#F4F7FB] tracking-tight">
          Skills &amp; Stack
        </h1>
        <p className="text-[#B9D5F5] text-base sm:text-lg max-w-3xl leading-relaxed">
          Engineering, AI development, and search optimization disciplines applied across live web platforms by {PERSONAL_INFO.name}.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 border-b border-[#344B69]">
        <button
          type="button"
          onClick={() => setSelectedCategory('ALL')}
          className={`relative px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
            selectedCategory === 'ALL'
              ? 'text-[#101827] font-bold'
              : 'bg-[#263B58]/60 text-[#B9D5F5] border border-[#344B69] hover:border-[#63A9FF]/50 hover:text-[#F4F7FB]'
          }`}
        >
          {selectedCategory === 'ALL' && (
            <motion.span
              layoutId="skills-active-tab"
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              className="absolute inset-0 rounded-xl bg-[#63A9FF] shadow-[0_0_20px_rgba(99,169,255,0.22)] -z-10"
            />
          )}
          <span className="relative z-10">All Disciplines</span>
        </button>
        {SKILL_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.id)}
            className={`relative px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap flex items-center gap-2 cursor-pointer ${
              selectedCategory === cat.id
                ? 'text-[#101827] font-bold'
                : 'bg-[#263B58]/60 text-[#B9D5F5] border border-[#344B69] hover:border-[#63A9FF]/50 hover:text-[#F4F7FB]'
            }`}
          >
            {selectedCategory === cat.id && (
              <motion.span
                layoutId="skills-active-tab"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-xl bg-[#63A9FF] shadow-[0_0_20px_rgba(99,169,255,0.22)] -z-10"
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              <span className={selectedCategory === cat.id ? '[&>svg]:text-[#101827]' : ''}>
                {getCategoryIcon(cat.id)}
              </span>
              <span>{cat.name}</span>
            </span>
          </button>
        ))}
      </div>

      {/* Skill Categories Deep Dive */}
      <div className="space-y-14">
        {categoriesToDisplay.map((cat) => (
          <MotionReveal key={cat.id}>
            <section className="space-y-6">
              <div className="flex items-center gap-3 border-b border-[#344B69] pb-3">
                <div className="p-2.5 rounded-xl bg-[#101827]/85 border border-[#344B69]">
                  {getCategoryIcon(cat.id)}
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold font-display text-[#F4F7FB] tracking-tight">
                  {cat.name}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {cat.skills.map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                    className={`surface-card spotlight-surface surface-card-hover rounded-2xl p-5 transition-all ${
                      skill.highlight ? 'border-[#63A9FF]/50' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="space-y-1">
                        <h3 className="text-base font-bold font-display text-[#F4F7FB]">
                          {skill.name}
                        </h3>
                        {skill.highlight && (
                          <span className="text-[10px] font-mono font-semibold text-[#63A9FF] block uppercase tracking-wider">
                            Core Practice
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-mono text-[#63A9FF] font-bold shrink-0 tabular-nums">
                        {skill.level}%
                      </span>
                    </div>

                    <div className="w-full h-1.5 bg-[#101827] rounded-full overflow-hidden mb-3">
                      <motion.div
                        initial={shouldReduceMotion ? false : { scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.65, delay: Math.min(idx * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
                        className="h-full bg-gradient-to-r from-[#63A9FF] to-[#B9D5F5] rounded-full origin-left"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>

                    <p className="text-xs text-[#B9D5F5] leading-relaxed">{skill.description}</p>
                  </motion.div>
                ))}
              </div>
            </section>
          </MotionReveal>
        ))}
      </div>

      {/* Computer Science Foundations */}
      <MotionReveal>
        <div className="surface-card rounded-3xl p-7 sm:p-10 space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#63A9FF] uppercase tracking-wider">
            <Layers className="w-4 h-4" /> Academic Grounding
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-[#F4F7FB]">
            Computer Science Foundations at KFUEIT
          </h2>
          <p className="text-[#B9D5F5] text-sm sm:text-base leading-relaxed max-w-4xl">
            Alongside shipping production web applications, {PERSONAL_INFO.name} is completing a BS in Computer Science ({PERSONAL_INFO.education.semester}, CGPA {PERSONAL_INFO.education.cgpa}) at {PERSONAL_INFO.education.institution}.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs text-[#B9D5F5]">
            <div className="p-4 rounded-2xl bg-[#101827]/75 border border-[#344B69] space-y-1">
              <span className="text-[#63A9FF] font-bold block">Data Structures &amp; Algorithms</span>
              <span>Arrays, linked lists, trees, graphs, sorting, and complexity analysis.</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#101827]/75 border border-[#344B69] space-y-1">
              <span className="text-[#8BC5FF] font-bold block">Database Systems</span>
              <span>SQL querying, ER modeling, normalization, PostgreSQL, and Firestore.</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#101827]/75 border border-[#344B69] space-y-1">
              <span className="text-[#63A9FF] font-bold block">Object-Oriented Engineering</span>
              <span>Encapsulation, inheritance, polymorphism, and clean modular architecture in C++ and Java.</span>
            </div>
          </div>
        </div>
      </MotionReveal>

      {/* Search, AEO & GEO Architecture */}
      <MotionReveal delay={0.05}>
        <div className="surface-card rounded-3xl p-7 sm:p-10 space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#8BC5FF] uppercase tracking-wider">
            <Search className="w-4 h-4" /> Search &amp; Answer Architecture
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-[#F4F7FB]">
            Technical SEO, AEO, GEO &amp; Content Strategy
          </h2>
          <p className="text-[#B9D5F5] text-sm sm:text-base leading-relaxed max-w-4xl">
            Every website is structured to be clear for human readers, search engine crawlers, and modern answer engines through semantic schemas, keyword clustering, and fast rendering.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
            <div className="p-4 rounded-2xl bg-[#101827]/75 border border-[#344B69] text-[#B9D5F5] space-y-1">
              <span className="text-[#63A9FF] font-bold block">1. Schema.org &amp; AEO</span>
              <span>JSON-LD Person, Organization &amp; FAQ structuring</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#101827]/75 border border-[#344B69] text-[#B9D5F5] space-y-1">
              <span className="text-[#8BC5FF] font-bold block">2. Keyword Clustering</span>
              <span>Topic pillars and search intent mapping</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#101827]/75 border border-[#344B69] text-[#B9D5F5] space-y-1">
              <span className="text-[#63A9FF] font-bold block">3. Technical SEO</span>
              <span>Canonicals, XML sitemaps &amp; crawl diagnostics</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#101827]/75 border border-[#344B69] text-[#B9D5F5] space-y-1">
              <span className="text-[#8BC5FF] font-bold block">4. GEO &amp; Content</span>
              <span>Verifiable entity signals &amp; clear editorial structure</span>
            </div>
          </div>
        </div>
      </MotionReveal>

      {/* CTA */}
      <MotionReveal delay={0.05}>
        <div className="surface-card rounded-3xl p-8 sm:p-12 border-[#63A9FF]/35 text-center space-y-5 bg-gradient-to-br from-[#263B58] via-[#1B2B44] to-[#101827]">
          <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-[#F4F7FB]">
            Looking for Full-Stack, AI, or SEO Execution?
          </h2>
          <p className="text-xs sm:text-sm text-[#B9D5F5] max-w-xl mx-auto leading-relaxed">
            Reach out directly to discuss your technical architecture, web product, or search visibility goals.
          </p>
          <div className="pt-1">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="px-7 py-3.5 rounded-xl bg-[#63A9FF] hover:bg-[#8BC5FF] text-[#101827] font-bold text-sm inline-flex items-center gap-2 transition-colors"
            >
              <span>Email {PERSONAL_INFO.name}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </MotionReveal>
    </div>
  );
};
