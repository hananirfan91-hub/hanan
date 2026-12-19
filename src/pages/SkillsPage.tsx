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
        return <Cpu className="w-5 h-5 text-[#c9a65e]" />;
      case 'dev':
        return <Code className="w-5 h-5 text-[#e0c37f]" />;
      case 'seo':
        return <Search className="w-5 h-5 text-[#d4d0e6]" />;
      case 'backend':
        return <Database className="w-5 h-5 text-[#c9a65e]" />;
      case 'tools':
        return <Terminal className="w-5 h-5 text-[#f6f4fc]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#c9a65e]" />;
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
        <span className="text-xs font-mono font-semibold text-[#c9a65e] uppercase tracking-wider block">
          Technical Capabilities
        </span>
        <h1 className="text-4xl sm:text-6xl font-black font-display text-[#f6f4fc] tracking-tight">
          Skills &amp; Stack
        </h1>
        <p className="text-[#d4d0e6] text-base sm:text-lg max-w-3xl leading-relaxed">
          Engineering, AI development, and search optimization disciplines applied across live web platforms by {PERSONAL_INFO.name}.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 border-b border-[#382c54]">
        <button
          type="button"
          onClick={() => setSelectedCategory('ALL')}
          className={`relative px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
            selectedCategory === 'ALL'
              ? 'text-[#07060d] font-bold'
              : 'bg-[#161026]/60 text-[#d4d0e6] border border-[#382c54] hover:border-[#c9a65e]/50 hover:text-[#f6f4fc]'
          }`}
        >
          {selectedCategory === 'ALL' && (
            <motion.span
              layoutId="skills-active-tab"
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              className="absolute inset-0 rounded-xl bg-[#c9a65e] shadow-[0_0_20px_rgba(201,166,94,0.22)] -z-10"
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
                ? 'text-[#07060d] font-bold'
                : 'bg-[#161026]/60 text-[#d4d0e6] border border-[#382c54] hover:border-[#c9a65e]/50 hover:text-[#f6f4fc]'
            }`}
          >
            {selectedCategory === cat.id && (
              <motion.span
                layoutId="skills-active-tab"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-xl bg-[#c9a65e] shadow-[0_0_20px_rgba(201,166,94,0.22)] -z-10"
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              <span className={selectedCategory === cat.id ? '[&>svg]:text-[#07060d]' : ''}>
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
              <div className="flex items-center gap-3 border-b border-[#382c54] pb-3">
                <div className="p-2.5 rounded-xl bg-[#07060d]/85 border border-[#382c54]">
                  {getCategoryIcon(cat.id)}
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold font-display text-[#f6f4fc] tracking-tight">
                  {cat.name}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {cat.skills.map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                    className={`surface-card spotlight-surface surface-card-hover rounded-2xl p-5 transition-all ${
                      skill.highlight ? 'border-[#c9a65e]/50' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="space-y-1">
                        <h3 className="text-base font-bold font-display text-[#f6f4fc]">
                          {skill.name}
                        </h3>
                        {skill.highlight && (
                          <span className="text-[10px] font-mono font-semibold text-[#c9a65e] block uppercase tracking-wider">
                            Core Practice
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-mono text-[#a8a2c2] shrink-0 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <p className="text-xs text-[#d4d0e6] leading-relaxed">{skill.description}</p>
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
          <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#c9a65e] uppercase tracking-wider">
            <Layers className="w-4 h-4" /> Academic Grounding
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-[#f6f4fc]">
            Computer Science Foundations at KFUEIT
          </h2>
          <p className="text-[#d4d0e6] text-sm sm:text-base leading-relaxed max-w-4xl">
            Alongside shipping production web applications, {PERSONAL_INFO.name} is completing a BS in Computer Science ({PERSONAL_INFO.education.semester}, CGPA {PERSONAL_INFO.education.cgpa}) at {PERSONAL_INFO.education.institution}.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs text-[#d4d0e6]">
            <div className="p-4 rounded-2xl bg-[#07060d]/75 border border-[#382c54] space-y-1">
              <span className="text-[#c9a65e] font-bold block">Data Structures &amp; Algorithms</span>
              <span>Arrays, linked lists, trees, graphs, sorting, and complexity analysis.</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#07060d]/75 border border-[#382c54] space-y-1">
              <span className="text-[#e0c37f] font-bold block">Database Systems</span>
              <span>SQL querying, ER modeling, normalization, PostgreSQL, and Firestore.</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#07060d]/75 border border-[#382c54] space-y-1">
              <span className="text-[#c9a65e] font-bold block">Object-Oriented Engineering</span>
              <span>Encapsulation, inheritance, polymorphism, and clean modular architecture in C++ and Java.</span>
            </div>
          </div>
        </div>
      </MotionReveal>

      {/* Search, AEO & GEO Architecture */}
      <MotionReveal delay={0.05}>
        <div className="surface-card rounded-3xl p-7 sm:p-10 space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#e0c37f] uppercase tracking-wider">
            <Search className="w-4 h-4" /> Search &amp; Answer Architecture
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-[#f6f4fc]">
            Technical SEO, AEO, GEO &amp; Content Strategy
          </h2>
          <p className="text-[#d4d0e6] text-sm sm:text-base leading-relaxed max-w-4xl">
            Every website is structured to be clear for human readers, search engine crawlers, and modern answer engines through semantic schemas, keyword clustering, and fast rendering.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
            <div className="p-4 rounded-2xl bg-[#07060d]/75 border border-[#382c54] text-[#d4d0e6] space-y-1">
              <span className="text-[#c9a65e] font-bold block">1. Schema.org &amp; AEO</span>
              <span>JSON-LD Person, Organization &amp; FAQ structuring</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#07060d]/75 border border-[#382c54] text-[#d4d0e6] space-y-1">
              <span className="text-[#e0c37f] font-bold block">2. Keyword Clustering</span>
              <span>Topic pillars and search intent mapping</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#07060d]/75 border border-[#382c54] text-[#d4d0e6] space-y-1">
              <span className="text-[#c9a65e] font-bold block">3. Technical SEO</span>
              <span>Canonicals, XML sitemaps &amp; crawl diagnostics</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#07060d]/75 border border-[#382c54] text-[#d4d0e6] space-y-1">
              <span className="text-[#e0c37f] font-bold block">4. GEO &amp; Content</span>
              <span>Verifiable entity signals &amp; clear editorial structure</span>
            </div>
          </div>
        </div>
      </MotionReveal>

      {/* CTA */}
      <MotionReveal delay={0.05}>
        <div className="surface-card rounded-3xl p-8 sm:p-12 border-[#c9a65e]/35 text-center space-y-5 bg-gradient-to-br from-[#161026] via-[#1f1438] to-[#07060d]">
          <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-[#f6f4fc]">
            Looking for Full-Stack, AI, or SEO Execution?
          </h2>
          <p className="text-xs sm:text-sm text-[#d4d0e6] max-w-xl mx-auto leading-relaxed">
            Reach out directly to discuss your technical architecture, web product, or search visibility goals.
          </p>
          <div className="pt-1">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="px-7 py-3.5 rounded-xl bg-[#c9a65e] hover:bg-[#e0c37f] text-[#07060d] font-bold text-sm inline-flex items-center gap-2 transition-colors"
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
