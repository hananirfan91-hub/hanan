import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ExternalLink,
  Mail,
  Copy,
  Check,
  MapPin,
  GraduationCap,
  Award,
  ChevronDown,
  Download,
  FileText,
  ArrowUpRight,
  Compass,
} from 'lucide-react';
import {
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
  EXPERIENCE_ITEMS,
  SERVICES,
  AEO_FAQS,
} from '../../data/portfolioData';
import { PageId, Project } from '../../types';
import { PalaceZone } from './palaceTypes';
import { BlockMasterAnnouncement } from '../BlockMasterAnnouncement';
import { copyTextSafely } from '../../lib/safeStorage';

interface PalaceRoomOverlayProps {
  room: Exclude<PalaceZone, 'exterior' | 'entrance' | 'grand-hall'> | null;
  reducedMotion?: boolean;
  onClose: () => void;
  onSelectRoom: (zone: PalaceZone) => void;
  onSelectProject: (project: Project) => void;
  onNavigate: (page: PageId) => void;
}

const CORE_CAPABILITIES = [
  { name: 'AI Development and Integration', detail: 'AI-assisted web apps, prompt pipelines and practical automation workflows.' },
  { name: 'Frontend Development', detail: 'Responsive React, Next.js and Tailwind CSS interfaces engineered for clarity.' },
  { name: 'Full-Stack Development', detail: 'End-to-end architecture spanning UI systems, APIs, data and edge hosting.' },
  { name: 'React and TypeScript', detail: 'Type-safe modular SPAs with clean state flows and predictable scaling.' },
  { name: 'Supabase and Firebase', detail: 'PostgreSQL, Firestore, authentication, security rules and REST backends.' },
  { name: 'Technical SEO', detail: 'Crawlability, canonicals, sitemaps, JSON-LD and Core Web Vitals tuning.' },
  { name: 'On-Page SEO', detail: 'Semantic headings, keyword intent mapping, internal linking and readability.' },
  { name: 'Keyword Research', detail: 'Search intent discovery, semantic clustering and opportunity prioritization.' },
  { name: 'SEO Content Strategy', detail: 'Topic architecture, editorial pillars and helpful human-first content systems.' },
  { name: 'Answer Engine Optimization (AEO)', detail: 'Direct-answer structuring, FAQ markup and voice/snippet clarity.' },
  { name: 'Generative Engine Optimization (GEO)', detail: 'Entity graphs, verifiable citations and structured authority for AI search.' },
  { name: 'Database Management', detail: 'Relational SQL modeling, indexing, data integrity and query design.' },
  { name: 'UI/UX Design', detail: 'Accessible typographic hierarchy, wireframes and refined visual systems.' },
];

const CERTIFICATES = [
  {
    title: "Dean's Honor Certificate — KFUEIT",
    issuer: 'Faculty of Information Technology, KFUEIT',
    date: 'November 2026',
    desc: 'Awarded to Abdul Hanan Irfan in recognition of achieving a high semester CGPA in BS Computer Science.',
    image: '/images/certificates/deans-honor-certificate-2026.webp',
    fallback: '/images/certificates/deans-honor-certificate-2026.png',
    link: '/images/certificates/deans-honor-certificate-2026.webp',
    linkLabel: 'View Certificate',
  },
  {
    title: 'Google AI Professional Certificate',
    issuer: 'Google Career Certificates and Coursera',
    date: '16 Nov 2026',
    desc: '8-course specialization (ID X7TCM4MBEUWP) covering AI Fundamentals, Planning, Research, Writing, Content, Data Analysis, App Building and Deployment.',
    image: '/images/certificates/google-ai-professional-certificate-2026.png',
    fallback: '/images/certificates/google-ai-fundamentals-2026.webp',
    link: 'https://coursera.org/verify/professional-cert/X7TCM4MBEUWP',
    linkLabel: 'Verify on Coursera',
    pdfUrl: '/assets/aistudio/Coursera_X7TCM4MBEUWP_694dbd0c.pdf',
  },
  {
    title: 'ACM KFUEIT Certificate of Appreciation',
    issuer: 'ACM Student Chapter — KFUEIT',
    date: 'Session 2025–26',
    desc: 'Official recognition as Web Developer for building and maintaining the ACM KFUEIT community platform.',
    image: '/certificate.webp',
    fallback: '/certificate.jpg',
    link: '/certificate.webp',
    linkLabel: 'View Certificate',
  },
  {
    title: 'Web Development Certificate — Nayi Manzil',
    issuer: 'Nayi Manzil',
    date: 'Completed',
    desc: 'Completed the practical Web Development curriculum covering frontend engineering fundamentals.',
    image: '/abdul-hanan-irfan-nayi-manzil-web-development-certificate.webp',
    fallback: '/certificate.webp',
    link: '/abdul-hanan-irfan-nayi-manzil-web-development-certificate.webp',
    linkLabel: 'View Certificate',
  },
  {
    title: "Ambassador of D'Educationist @ KFUEIT",
    issuer: "D'Educationist — Rahim Yar Khan",
    date: '2025 — Present',
    desc: 'Serving as official campus ambassador supporting student guidance, scholarships and career outreach.',
    image: '/deducationist-ambassador.webp',
    fallback: '/deducationist-ambassador.jpg',
    link: '/deducationist-ambassador.webp',
    linkLabel: 'View Appointment',
  },
];

const GOOGLE_BADGES = [
  { title: 'Google AI Fundamentals', url: 'https://www.credly.com/go/TWCMECRu', type: 'Credly Verified' },
  { title: 'AI for Writing & Communicating', url: 'https://www.credly.com/go/NBK5o3WH', type: 'Credly Verified' },
  { title: 'AI for Brainstorming & Planning', url: 'https://www.credly.com/go/oBw1opSn', type: 'Credly Verified' },
  { title: 'AI for App Building', url: 'https://coursera.org/verify/CHB462QJ6RVH', type: 'Coursera' },
  { title: 'AI for Data Analysis', url: 'https://coursera.org/verify/TP7VLK5828ET', type: 'Coursera' },
  { title: 'AI for App Deployment', url: 'https://coursera.org/verify/25V3FGI10PCJ', type: 'Coursera' },
];

const ROOM_HEADERS: Record<
  Exclude<PalaceZone, 'exterior' | 'entrance' | 'grand-hall'>,
  { num: string; title: string; subtitle: string; fullPage: PageId }
> = {
  about: {
    num: 'Room 01',
    title: 'Executive Introduction Hall',
    subtitle: 'Identity, education at KFUEIT, approach and frequently asked questions.',
    fullPage: 'about',
  },
  skills: {
    num: 'Room 02',
    title: 'Technology & Expertise Lab',
    subtitle: 'AI development, full-stack engineering, SEO, AEO, GEO and visual design.',
    fullPage: 'skills',
  },
  projects: {
    num: 'Room 03',
    title: 'Projects Gallery',
    subtitle: 'Interactive showcase of live web platforms, AI tools and SaaS builds.',
    fullPage: 'projects',
  },
  experience: {
    num: 'Room 04',
    title: 'Achievements & Experience Hall',
    subtitle: 'Leadership roles, ventures, KFUEIT education and verified certificates.',
    fullPage: 'experience',
  },
  contact: {
    num: 'Room 05',
    title: 'Private Executive Office',
    subtitle: 'Direct email, location, verified social profiles and portfolio pages.',
    fullPage: 'contact',
  },
};

// Reusable Character-by-Character Text Reveal (respects prefers-reduced-motion)
const AnimatedChars: React.FC<{ text: string; className?: string; reduced?: boolean; delay?: number }> = ({
  text,
  className = '',
  reduced = false,
  delay = 0,
}) => {
  if (reduced) return <span className={className}>{text}</span>;
  return (
    <span className={className} aria-label={text}>
      {text.split('').map((ch, idx) => (
        <motion.span
          key={`${ch}-${idx}`}
          aria-hidden="true"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: delay + idx * 0.022, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block"
        >
          {ch === ' ' ? '\u00A0' : ch}
        </motion.span>
      ))}
    </span>
  );
};

export const PalaceRoomOverlay: React.FC<PalaceRoomOverlayProps> = ({
  room,
  reducedMotion = false,
  onClose,
  onSelectRoom,
  onSelectProject,
  onNavigate,
}) => {
  const [projectFilter, setProjectFilter] = useState<'ALL' | 'WEB' | 'SAAS' | 'AI' | 'TOOLS' | 'DESIGN'>('ALL');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopy = async () => {
    const ok = await copyTextSafely(PERSONAL_INFO.email);
    if (ok) {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  const filteredProjects =
    projectFilter === 'ALL'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterCategory === projectFilter);

  return (
    <AnimatePresence>
      {room && (
        <motion.section
          key={room}
          role="dialog"
          aria-modal="true"
          aria-label={ROOM_HEADERS[room].title}
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-3 sm:inset-x-6 lg:inset-x-10 top-20 bottom-24 z-30 flex justify-center pointer-events-none"
        >
          <div className="pointer-events-auto w-full max-w-6xl h-full rounded-2xl bg-[#0c0816]/94 border border-[#c9a65e]/35 shadow-[0_28px_80px_rgba(3,2,8,0.9)] flex flex-col overflow-hidden text-[#efeef7]">
            {/* Room Header Bar */}
            <header className="px-5 sm:px-8 py-4 sm:py-5 border-b border-[#3a2d54] bg-[#130d22] flex items-start justify-between gap-4 shrink-0">
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#d8b66e]">
                  <span className="tracking-wider uppercase">{ROOM_HEADERS[room].num}</span>
                  <span aria-hidden="true" className="text-[#6f5e8c]">/</span>
                  <span className="text-[#d0cde0]">{ROOM_HEADERS[room].subtitle}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-semibold font-royal tracking-wide text-[#f7f6fc]">
                  <AnimatedChars text={ROOM_HEADERS[room].title} reduced={reducedMotion} />
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate(ROOM_HEADERS[room].fullPage)}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#c9a65e]/45 bg-[#1b142d] hover:border-[#e3c686] text-xs font-medium text-[#f1e9d8] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Full Page</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#d8b66e]" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Return to 3D room view"
                  className="p-2 rounded-lg border border-[#4a3b68] bg-[#1b142d] hover:border-[#d8b66e] text-[#d5d2e8] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </header>

            {/* Scrollable Room Content */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 sm:py-8 space-y-8">
              {/* ================= ROOM 1: EXECUTIVE INTRODUCTION HALL ================= */}
              {room === 'about' && (
                <>
                  {/* Executive Digital Display Banner */}
                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="p-6 sm:p-8 rounded-xl bg-gradient-to-br from-[#160f28] via-[#1e1438] to-[#0f0a1d] border border-[#c9a65e]/45 space-y-3"
                  >
                    <p className="text-xs tracking-[0.26em] uppercase text-[#d8b66e]">
                      Welcome to My World
                    </p>
                    <h3 className="text-3xl sm:text-5xl font-royal font-semibold tracking-wider text-[#faf8ff]">
                      <AnimatedChars text="HANAN IRFAN" reduced={reducedMotion} delay={0.1} />
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-[#d6c2ff]">
                      AI Developer | SEO, AEO &amp; GEO Specialist
                    </p>
                    <p className="text-sm text-[#d4d0e6] max-w-2xl leading-relaxed">
                      Multidisciplinary Developer, SEO Specialist and Entrepreneur based in Pakistan.
                    </p>
                    <div className="pt-2 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectRoom('projects')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#d6b66f] hover:bg-[#e5c884] text-[#0c0816] text-xs font-semibold tracking-wide transition-colors cursor-pointer"
                      >
                        <Compass className="w-3.5 h-3.5" />
                        <span>Explore Portfolio</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectRoom('contact')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#c9a65e]/45 bg-[#1b142e] hover:border-[#e3c686] text-[#f3eefc] text-xs font-medium transition-colors cursor-pointer"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#d8b66e]" />
                        <span>Contact Office</span>
                      </button>
                    </div>
                  </motion.div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-4 space-y-5">
                      <div className="rounded-xl overflow-hidden border border-[#c9a65e]/40 bg-[#151024] max-w-[260px]">
                        <img
                          src="/avatar.webp"
                          alt="Hanan Irfan portrait"
                          width={260}
                          height={260}
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            if (!e.currentTarget.src.endsWith('/avatar.jpg')) {
                              e.currentTarget.src = '/avatar.jpg';
                            }
                          }}
                          className="w-full aspect-square object-cover"
                        />
                      </div>

                      <div className="space-y-2.5 text-sm text-[#d4d2e5]">
                        <div className="flex items-start gap-2.5">
                          <GraduationCap className="w-4 h-4 text-[#d8b66e] shrink-0 mt-0.5" />
                          <span>
                            {PERSONAL_INFO.education.degree}, {PERSONAL_INFO.education.semester} (CGPA{' '}
                            {PERSONAL_INFO.education.cgpa})
                          </span>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <Award className="w-4 h-4 text-[#c5b0f5] shrink-0 mt-0.5" />
                          <span>{PERSONAL_INFO.education.institution}</span>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <MapPin className="w-4 h-4 text-[#d8b66e] shrink-0 mt-0.5" />
                          <span>{PERSONAL_INFO.location}</span>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-8 space-y-6">
                      <div className="space-y-3">
                        <h3 className="text-xl sm:text-2xl font-royal font-semibold text-[#f7f6fc]">
                          Professional Biography
                        </h3>
                        <p className="text-sm sm:text-base text-[#d9d6ea] leading-relaxed">
                          {PERSONAL_INFO.bioSummary}
                        </p>
                      </div>

                      <blockquote className="py-4 border-y border-[#c9a65e]/28 text-sm sm:text-base italic text-[#ede8f5] leading-relaxed">
                        &ldquo;{PERSONAL_INFO.personalStatement}&rdquo;
                      </blockquote>

                      <div className="space-y-3">
                        <h4 className="text-sm font-semibold text-[#f4f2fc]">Key Roles</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#d4d2e5]">
                          {PERSONAL_INFO.roles.map((r, ri) => (
                            <motion.div
                              key={r}
                              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.05 * ri, duration: 0.25 }}
                              className="px-3.5 py-2.5 rounded-lg bg-[#161026] border border-[#382c54]"
                            >
                              {r}
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-sm font-semibold text-[#f4f2fc]">Core Practice Areas</h4>
                        <p className="text-sm text-[#ccc8dc] leading-relaxed">
                          {PERSONAL_INFO.professionalAreas.join('  ·  ')}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Frequently Asked Questions */}
                  <div className="pt-6 border-t border-[#342a4b] space-y-4">
                    <h3 className="text-xl font-royal font-semibold text-[#f7f6fc]">
                      Frequently Asked Questions
                    </h3>
                    <div className="divide-y divide-[#2f2546] border-y border-[#2f2546]">
                      {AEO_FAQS.map((faq, idx) => {
                        const open = openFaq === idx;
                        return (
                          <div key={faq.question}>
                            <button
                              type="button"
                              onClick={() => setOpenFaq(open ? null : idx)}
                              aria-expanded={open}
                              className="w-full py-3.5 text-left flex items-center justify-between gap-4 text-sm font-medium text-[#f0eef9] hover:text-[#e3c686] transition-colors cursor-pointer"
                            >
                              <span>
                                <span className="text-[#d8b66e] font-mono tabular-nums mr-3">
                                  {String(idx + 1).padStart(2, '0')}
                                </span>
                                {faq.question}
                              </span>
                              <ChevronDown
                                className={`w-4 h-4 shrink-0 text-[#b4b0cc] transition-transform ${
                                  open ? 'rotate-180 text-[#d8b66e]' : ''
                                }`}
                              />
                            </button>
                            {open && (
                              <p className="pb-4 pl-8 text-sm text-[#ccc9de] leading-relaxed">
                                {faq.answer}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}

              {/* ================= ROOM 2: TECHNOLOGY & EXPERTISE LAB (NO FAKE %) ================= */}
              {room === 'skills' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {CORE_CAPABILITIES.map((cap, idx) => (
                      <motion.div
                        key={cap.name}
                        initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.035 * idx, duration: 0.28 }}
                        className="p-4 rounded-xl bg-[#161026] border border-[#3a2d54] hover:border-[#c9a65e]/60 transition-colors space-y-2"
                      >
                        <span className="text-xs font-mono tabular-nums text-[#d8b66e]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h3 className="text-sm font-semibold text-[#f5f4fb] leading-snug">
                          {cap.name}
                        </h3>
                        <p className="text-xs text-[#c8c4dc] leading-relaxed">{cap.detail}</p>
                      </motion.div>
                    ))}
                  </div>

                  <div className="space-y-6 pt-4 border-t border-[#342a4b]">
                    {SKILL_CATEGORIES.map((category) => (
                      <div key={category.id} className="space-y-3">
                        <h3 className="text-lg font-royal font-semibold text-[#f5f4fb]">
                          {category.name}
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                          {category.skills.map((skill, si) => (
                            <motion.div
                              key={skill.name}
                              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.03 * si, duration: 0.24 }}
                              className="p-4 rounded-xl bg-[#140f23] border border-[#32274a] hover:border-[#c9a65e]/45 transition-colors space-y-1.5"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-sm font-medium text-[#f4f2fc]">
                                  {skill.name}
                                </span>
                                {skill.highlight && (
                                  <span className="text-[11px] font-medium text-[#d8b66e]">
                                    Core Focus
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-[#c5c2d9] leading-relaxed">
                                {skill.description}
                              </p>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[#342a4b] space-y-3">
                    <h3 className="text-lg font-royal font-semibold text-[#f5f4fb]">
                      Services Offered
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                      {SERVICES.map((svc) => (
                        <div
                          key={svc.id}
                          className="p-4 rounded-xl bg-[#161026] border border-[#382c54] space-y-1.5"
                        >
                          <div className="text-xs font-mono text-[#d8b66e]">{svc.number}</div>
                          <div className="text-sm font-semibold text-[#f4f2fc]">{svc.title}</div>
                          <p className="text-xs text-[#c5c2d9] leading-relaxed">{svc.shortDesc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* ================= ROOM 3: PROJECTS GALLERY ================= */}
              {room === 'projects' && (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#161026] border border-[#382c54]">
                      {(['ALL', 'WEB', 'SAAS', 'AI', 'TOOLS', 'DESIGN'] as const).map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setProjectFilter(cat)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                            projectFilter === cat
                              ? 'bg-[#d6b66f] text-[#0c0816]'
                              : 'text-[#cac7de] hover:text-white'
                          }`}
                        >
                          {cat === 'ALL' ? `All (${PROJECTS.length})` : cat}
                        </button>
                      ))}
                    </div>
                    <p className="text-xs text-[#b9b6ce]">
                      Click any glass pedestal in the 3D gallery or card below to inspect.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filteredProjects.map((project, idx) => (
                      <motion.article
                        key={project.id}
                        initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.04 * idx, duration: 0.28 }}
                        className="rounded-xl overflow-hidden bg-[#151024] border border-[#382c54] hover:border-[#c9a65e]/70 transition-colors flex flex-col"
                      >
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="text-left w-full flex-1 flex flex-col cursor-pointer"
                        >
                          <div className="aspect-[16/10] w-full bg-[#0d0917] overflow-hidden border-b border-[#2b2240]">
                            <img
                              src={project.image}
                              alt={project.imageAlt || project.title}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              onError={(e) => {
                                const fb = project.fallbackImage || '/nexapos.webp';
                                if (!e.currentTarget.src.endsWith(fb)) {
                                  e.currentTarget.src = fb;
                                }
                              }}
                              className={`w-full h-full ${
                                project.preserveAspectRatio ? 'object-contain p-3' : 'object-cover'
                              }`}
                            />
                          </div>
                          <div className="p-4 flex-1 flex flex-col gap-2">
                            <div className="text-xs text-[#d8b66e]">
                              {project.number} · {project.category} · {project.status}
                            </div>
                            <h3 className="text-base font-semibold font-royal text-[#f6f5fc]">
                              {project.title}
                            </h3>
                            <p className="text-xs text-[#c7c4dc] leading-relaxed line-clamp-3">
                              {project.description}
                            </p>
                          </div>
                        </button>
                        <div className="px-4 py-3 border-t border-[#2b2240] flex items-center justify-between gap-2 text-xs">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="text-[#e3c686] hover:text-white font-medium cursor-pointer"
                          >
                            Inspect Project
                          </button>
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#c9c6dd] hover:text-white"
                          >
                            <span>Live Site</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </motion.article>
                    ))}
                  </div>

                  {/* Preserve BLOCK MASTER Closed Testing Announcement */}
                  <div className="pt-6 border-t border-[#342a4b]">
                    <BlockMasterAnnouncement onNavigate={onNavigate} />
                  </div>
                </>
              )}

              {/* ================= ROOM 4: ACHIEVEMENTS & EXPERIENCE HALL ================= */}
              {room === 'experience' && (
                <>
                  <div className="space-y-4">
                    <h3 className="text-xl font-royal font-semibold text-[#f7f6fc]">
                      Roles, Ventures &amp; Education
                    </h3>
                    <div className="space-y-4">
                      {EXPERIENCE_ITEMS.map((item, idx) => (
                        <motion.article
                          key={item.id}
                          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.05 * idx, duration: 0.28 }}
                          className="p-5 rounded-xl bg-[#151024] border border-[#382c54] space-y-2.5"
                        >
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#d8b66e]">
                            <span className="font-mono">{item.period}</span>
                            <span aria-hidden="true" className="text-[#6f5e8c]">/</span>
                            <span className="text-[#c5c7d6]">{item.category}</span>
                          </div>
                          <h4 className="text-lg font-royal font-semibold text-[#f6f5fc]">
                            {item.title}
                          </h4>
                          {item.organization && (
                            <p className="text-xs text-[#c7c4dc]">{item.organization}</p>
                          )}
                          <p className="text-sm text-[#d6d3e8] leading-relaxed">
                            {item.description}
                          </p>
                          <ul className="space-y-1 text-xs text-[#c3c0d8] list-disc pl-4 pt-1">
                            {item.highlights.map((h) => (
                              <li key={h}>{h}</li>
                            ))}
                          </ul>
                        </motion.article>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-[#342a4b] space-y-4">
                    <h3 className="text-xl font-royal font-semibold text-[#f7f6fc]">
                      Verified Certificates &amp; Honors
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {CERTIFICATES.map((cert, idx) => (
                        <motion.article
                          key={cert.title}
                          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.05 * idx, duration: 0.28 }}
                          className="p-4 rounded-xl bg-[#151024] border border-[#c9a65e]/38 hover:border-[#e3c686]/75 transition-colors flex flex-col gap-3"
                        >
                          <div className="aspect-[16/10] w-full rounded-lg overflow-hidden bg-[#0c0816] border border-[#3a2c54]">
                            <img
                              src={cert.image}
                              alt={cert.title}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              onError={(e) => {
                                if (!e.currentTarget.src.endsWith(cert.fallback)) {
                                  e.currentTarget.src = cert.fallback;
                                }
                              }}
                              className="w-full h-full object-contain p-1.5"
                            />
                          </div>
                          <div className="space-y-1 flex-1">
                            <div className="text-xs text-[#d8b66e]">
                              {cert.issuer} · {cert.date}
                            </div>
                            <h4 className="text-base font-royal font-semibold text-[#f6f5fc]">
                              {cert.title}
                            </h4>
                            <p className="text-xs text-[#c6c3dc] leading-relaxed">{cert.desc}</p>
                          </div>
                          <div className="flex flex-wrap gap-4 pt-1 text-xs">
                            <a
                              href={cert.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[#e3c686] hover:text-white font-medium"
                            >
                              <span>{cert.linkLabel}</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                            {cert.pdfUrl && (
                              <>
                                <a
                                  href={cert.pdfUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[#d5d7e6] hover:text-white"
                                >
                                  <FileText className="w-3 h-3" />
                                  <span>Open PDF</span>
                                </a>
                                <a
                                  href={cert.pdfUrl}
                                  download="Hanan_Irfan_Google_AI_Certificate.pdf"
                                  className="inline-flex items-center gap-1 text-[#b9b6ce] hover:text-white"
                                >
                                  <Download className="w-3 h-3" />
                                  <span>Download</span>
                                </a>
                              </>
                            )}
                          </div>
                        </motion.article>
                      ))}
                    </div>

                    <div className="pt-2 space-y-2.5">
                      <h4 className="text-sm font-semibold text-[#f4f2fc]">
                        Google AI Course Badges &amp; Verifications
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                        {GOOGLE_BADGES.map((b) => (
                          <a
                            key={b.title}
                            href={b.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 rounded-lg bg-[#161026] border border-[#32274a] hover:border-[#c9a65e]/60 flex items-center justify-between gap-2 text-xs transition-colors"
                          >
                            <span className="text-[#eceaf7] truncate">{b.title}</span>
                            <ExternalLink className="w-3.5 h-3.5 text-[#d8b66e] shrink-0" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* ================= ROOM 5: PRIVATE EXECUTIVE OFFICE ================= */}
              {room === 'contact' && (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-5 p-6 rounded-xl bg-[#151024] border border-[#c9a65e]/35 space-y-5">
                      <div className="space-y-1">
                        <h3 className="text-xl font-royal font-semibold text-[#f6f5fc]">
                          Direct Communication
                        </h3>
                        <p className="text-xs text-[#c2bfd6]">
                          Available for AI development, full-stack projects, and SEO/AEO/GEO consulting worldwide and in Rahim Yar Khan.
                        </p>
                      </div>

                      <div className="space-y-2 pt-2 border-t border-[#2f2546]">
                        <div className="text-xs text-[#d8b66e]">Email Address</div>
                        <a
                          href={`mailto:${PERSONAL_INFO.email}`}
                          className="text-base font-medium text-[#f6f5fc] hover:text-[#e3c686] break-all"
                        >
                          {PERSONAL_INFO.email}
                        </a>
                        <div className="flex flex-wrap gap-2.5 pt-2">
                          <a
                            href={`mailto:${PERSONAL_INFO.email}`}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#d6b66f] text-[#0c0816] text-xs font-semibold hover:bg-[#e5c884] transition-colors"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Send Email</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleCopy}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#c9a65e]/45 bg-[#1b142d] text-[#ebe9f5] text-xs font-medium hover:border-[#e3c686] transition-colors cursor-pointer"
                          >
                            {copiedEmail ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#d8b66e]" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy Email</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="space-y-1 pt-3 border-t border-[#2f2546] text-sm text-[#d4d2e5]">
                        <div className="text-xs text-[#d8b66e]">Location</div>
                        <p>{PERSONAL_INFO.location}</p>
                        <p className="text-xs text-[#b7b4cc]">
                          KFUEIT · HI Digital Group · Timezone PKT (UTC+5)
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-7 p-6 rounded-xl bg-[#151024] border border-[#382c54] space-y-4">
                      <h3 className="text-xl font-royal font-semibold text-[#f6f5fc]">
                        Verified Profiles
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {Object.values(PERSONAL_INFO.socials).map((social) => (
                          <a
                            key={social.name}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-4 rounded-lg bg-[#19122b] border border-[#382c54] hover:border-[#c9a65e]/60 transition-colors flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <div className="text-sm font-medium text-[#f5f4fb]">{social.name}</div>
                              <div className="text-xs text-[#d8b66e] truncate">{social.handle}</div>
                            </div>
                            <ExternalLink className="w-4 h-4 text-[#b4b0cc] shrink-0" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Quick Links to All Dedicated Portfolio & Legal Pages */}
                  <div className="pt-4 border-t border-[#342a4b] space-y-3">
                    <h4 className="text-sm font-semibold text-[#f4f2fc]">
                      Explore Complete Pages &amp; Legal Documents
                    </h4>
                    <div className="flex flex-wrap gap-x-5 gap-y-2.5 text-xs text-[#ccc9de]">
                      {(
                        [
                          { id: 'services', label: 'Services' },
                          { id: 'web-development', label: 'Web Development' },
                          { id: 'seo-expert', label: 'SEO, AEO & GEO' },
                          { id: 'graphic-design', label: 'UI & Graphic Design' },
                          { id: 'privacy-policy', label: 'Privacy Policy' },
                          { id: 'terms-and-conditions', label: 'Terms & Conditions' },
                          { id: 'block-master-privacy-policy', label: 'BLOCK MASTER Privacy' },
                          { id: 'block-master-terms-and-conditions', label: 'BLOCK MASTER Terms' },
                          { id: 'disclaimer', label: 'Disclaimer' },
                        ] as { id: PageId; label: string }[]
                      ).map((link) => (
                        <button
                          key={link.id}
                          type="button"
                          onClick={() => onNavigate(link.id)}
                          className="hover:text-white underline underline-offset-4 decoration-[#5c487a] hover:decoration-[#d8b66e] cursor-pointer"
                        >
                          {link.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Room Footer Switcher */}
            <footer className="px-5 sm:px-8 py-3 border-t border-[#342a4b] bg-[#130d22] flex items-center justify-between gap-3 text-xs shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="text-[#d8b66e] hover:text-white cursor-pointer"
              >
                Admire 3D Room
              </button>
              <div className="flex items-center gap-4">
                {(
                  [
                    ['about', 'About'],
                    ['skills', 'Skills'],
                    ['projects', 'Projects'],
                    ['experience', 'Experience'],
                    ['contact', 'Contact'],
                  ] as [PalaceZone, string][]
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onSelectRoom(id)}
                    className={`hidden sm:inline cursor-pointer transition-colors ${
                      room === id ? 'text-[#f6f5fc] font-semibold' : 'text-[#a8a4be] hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </footer>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
};
