import { PageId } from '../types';
import {
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
  EXPERIENCE_ITEMS,
  SERVICES,
  AEO_FAQS,
} from './portfolioData';

export interface AssistantAction {
  label: string;
  page?: PageId;
  projectId?: string;
  externalUrl?: string;
}

export interface AssistantEntry {
  id: string;
  title: string;
  category:
    | 'identity'
    | 'education'
    | 'credentials'
    | 'project'
    | 'skills'
    | 'experience'
    | 'services'
    | 'contact';
  keywords: string[];
  phrases: string[];
  answer: string;
  spokenSummary: string;
  followUps: string[];
  actions?: AssistantAction[];
}

export const STARTER_PROMPTS: string[] = [
  'Who is Hanan Irfan?',
  'Tell me about The Sports Room',
  'What are his certifications?',
  'Show his tech stack & skills',
  'How can I contact Hanan?',
];

const coreEntries: AssistantEntry[] = [
  {
    id: 'who-is-hanan',
    title: 'Who is Hanan Irfan?',
    category: 'identity',
    keywords: [
      'who',
      'hanan',
      'abdul',
      'irfan',
      'about',
      'bio',
      'profile',
      'summary',
      'introduce',
      'introduction',
      'yourself',
      'location',
      'rahim',
      'pakistan',
    ],
    phrases: [
      'who is hanan',
      'tell me about hanan',
      'about hanan irfan',
      'who are you',
      'where is he from',
      'where is hanan based',
    ],
    answer:
      `${PERSONAL_INFO.fullName} (Hanan Irfan) is a Multidisciplinary Developer, SEO/AEO/GEO Specialist, and Entrepreneur based in ${PERSONAL_INFO.location}. Currently in his 5th Semester of BS Computer Science at KFUEIT (CGPA ${PERSONAL_INFO.education.cgpa}), he is Founder & AI Developer of The Sports Room, Development Team Head at ACM KFUEIT, and Campus Ambassador of D'Educationist.`,
    spokenSummary:
      `Hanan Irfan is a multidisciplinary developer, SEO specialist, and entrepreneur based in Rahim Yar Khan, Pakistan. He is a fifth-semester BS Computer Science student at KFUEIT with a 3.65 CGPA, Founder and AI Developer of The Sports Room, ACM KFUEIT Development Team Head, and Campus Ambassador of D'Educationist.`,
    followUps: [
      'What is his education & CGPA?',
      'Tell me about his projects',
      'What services does he offer?',
    ],
    actions: [
      { label: 'About Page', page: 'about' },
      { label: 'View Projects', page: 'projects' },
    ],
  },
  {
    id: 'education-kfueit',
    title: 'Education & Academic Standing',
    category: 'education',
    keywords: [
      'education',
      'study',
      'studying',
      'degree',
      'university',
      'college',
      'kfueit',
      'bscs',
      'computer',
      'science',
      'cgpa',
      'gpa',
      'semester',
      'grades',
      'dean',
      'honor',
      'academic',
    ],
    phrases: [
      'what is he studying',
      'which university',
      'what is his cgpa',
      'deans honor',
      'academic background',
    ],
    answer:
      `Hanan Irfan is pursuing a ${PERSONAL_INFO.education.degree} at ${PERSONAL_INFO.education.institution} in Rahim Yar Khan. He is currently in his ${PERSONAL_INFO.education.semester} with a ${PERSONAL_INFO.education.cgpa} CGPA and received the Spring 2026 Dean's Honor Certificate from the Faculty of Information Technology.`,
    spokenSummary:
      `Hanan is completing a BS in Computer Science at KFUEIT in Rahim Yar Khan. He is in his fifth semester with a 3.65 CGPA and earned the Dean's Honor Certificate from the Faculty of Information Technology.`,
    followUps: [
      'What certifications does he hold?',
      'What leadership roles does he have at KFUEIT?',
      'Show his core tech stack',
    ],
    actions: [{ label: 'View About & Credentials', page: 'about' }],
  },
  {
    id: 'certifications-credentials',
    title: 'Honors & Certifications',
    category: 'credentials',
    keywords: [
      'certificate',
      'certificates',
      'certification',
      'certifications',
      'credential',
      'credentials',
      'award',
      'awards',
      'google',
      'coursera',
      'credly',
      'badge',
      'badges',
      'nayi',
      'manzil',
      'deans',
      'honor',
      'appreciation',
    ],
    phrases: [
      'google ai certificate',
      'what certifications',
      'show honors and awards',
      'verified credentials',
    ],
    answer:
      `Hanan holds five highlighted credentials: (1) Dean's Honor Certificate (KFUEIT Faculty of IT, Spring 2026), (2) Google AI Professional Certificate — an 8-course specialization on Coursera completed Nov 16, 2026 (ID: X7TCM4MBEUWP) along with earned Google AI badges, (3) ACM KFUEIT Web Developer Certificate of Appreciation (2025–26), (4) Nayi Manzil Web Development Certificate, and (5) Ambassador of D'Educationist @ KFUEIT.`,
    spokenSummary:
      `Hanan holds the KFUEIT Dean's Honor Certificate, the eight-course Google AI Professional Certificate on Coursera, the ACM KFUEIT Web Developer Certificate of Appreciation, and the Nayi Manzil Web Development Certificate.`,
    followUps: [
      'What did the Google AI Certificate cover?',
      'Tell me about his ACM KFUEIT role',
      'What is his CGPA?',
    ],
    actions: [
      { label: 'Home Credentials Gallery', page: 'home' },
      { label: 'Verify Google AI Cert', externalUrl: 'https://coursera.org/verify/professional-cert/X7TCM4MBEUWP' },
    ],
  },
  {
    id: 'the-sports-room',
    title: 'The Sports Room (Flagship Venture)',
    category: 'project',
    keywords: [
      'sports',
      'room',
      'thesportsroom',
      'urwah',
      'farooq',
      'hi',
      'digital',
      'group',
      'cricket',
      'football',
      'telemetry',
      'founder',
      'cofounder',
      'venture',
    ],
    phrases: [
      'the sports room',
      'who cofounded the sports room',
      'what is hi digital group',
      'sports platform',
    ],
    answer:
      `The Sports Room (thesportsroom.online) is an independent digital sports media and analytics platform co-founded by Hanan Irfan and Urwah Farooq under HI Digital Group (2026–present) in Rahim Yar Khan. Hanan serves as Founder & AI Developer, engineering AI-assisted sports workflows, live match coverage, cricket telemetry, daily quizzes, fan leaderboards, and technical SEO/AEO/GEO architecture.`,
    spokenSummary:
      `The Sports Room is an independent sports media and analytics platform co-founded by Hanan Irfan and Urwah Farooq under HI Digital Group. Hanan leads AI development, product engineering, cricket telemetry, and technical SEO, AEO, and GEO.`,
    followUps: [
      'What other projects has he built?',
      'Tell me about NEXA POS System',
      'How does he approach SEO, AEO & GEO?',
    ],
    actions: [
      { label: 'Inspect The Sports Room', projectId: 'the-sports-room' },
      { label: 'Visit Live Site', externalUrl: 'https://thesportsroom.online' },
    ],
  },
  {
    id: 'projects-overview',
    title: 'Portfolio Projects Overview',
    category: 'project',
    keywords: [
      'project',
      'projects',
      'portfolio',
      'built',
      'apps',
      'applications',
      'work',
      'demos',
      'saas',
      'tools',
      'showcase',
    ],
    phrases: [
      'what projects has he built',
      'show me his work',
      'list all projects',
      'live demos',
    ],
    answer:
      `Hanan has shipped ${PROJECTS.length} web products and experiments, including flagship platforms like The Sports Room (thesportsroom.online), NEXA POS System (SaaS point-of-sale), ACM KFUEIT (university chapter portal), Free Tools Hub (client-side developer utilities), AI Tool Guide, HI Digital Group, Garden Layout Tips, Caesar 2026, Punch Monkey, and AI Course by Hanan Irfan.`,
    spokenSummary:
      `Hanan has built eleven live web projects, led by The Sports Room, NEXA POS System, ACM KFUEIT, Free Tools Hub, AI Tool Guide, and HI Digital Group.`,
    followUps: [
      'Tell me about NEXA POS System',
      'Tell me about Free Tools Hub',
      'Tell me about The Sports Room',
    ],
    actions: [{ label: 'Browse All Projects', page: 'projects' }],
  },
  {
    id: 'skills-tech-stack',
    title: 'Skills & Technical Stack',
    category: 'skills',
    keywords: [
      'skill',
      'skills',
      'stack',
      'tech',
      'technology',
      'technologies',
      'programming',
      'languages',
      'react',
      'nextjs',
      'next',
      'typescript',
      'javascript',
      'tailwind',
      'python',
      'cpp',
      'java',
      'sql',
      'firebase',
      'supabase',
      'wordpress',
      'git',
      'vercel',
    ],
    phrases: [
      'what are his skills',
      'tech stack',
      'what languages does he know',
      'frontend or fullstack',
    ],
    answer:
      `Hanan's core stack spans 5 disciplines: (1) AI Development — AI web workflows, prompt engineering, Python scripting; (2) Frontend & Full-Stack — React, Next.js, TypeScript, ES6+ JavaScript, Tailwind CSS, HTML5/CSS3; (3) SEO, AEO & GEO — technical SEO, keyword clustering, Schema.org JSON-LD, content strategy, Google Search Console; (4) Programming & Databases — C++, Java, SQL, Firebase, Supabase, WordPress; (5) Design & Cloud — UI/UX, Git/GitHub, and Vercel.`,
    spokenSummary:
      `Hanan specializes in AI development, React, Next.js, TypeScript, and Tailwind CSS for full-stack web apps, backed by Firebase, Supabase, SQL, Python, C++, and Java, alongside technical SEO, AEO, and GEO.`,
    followUps: [
      'How does he handle SEO, AEO & GEO?',
      'What services can I hire him for?',
      'What projects use React & TypeScript?',
    ],
    actions: [{ label: 'Explore Skills Matrix', page: 'skills' }],
  },
  {
    id: 'seo-aeo-geo',
    title: 'SEO, AEO & GEO Methodology',
    category: 'services',
    keywords: [
      'seo',
      'aeo',
      'geo',
      'search',
      'answer',
      'generative',
      'ranking',
      'schema',
      'jsonld',
      'keyword',
      'clustering',
      'audit',
      'sitemap',
      'canonical',
      'vitals',
      'console',
    ],
    phrases: [
      'how does he approach seo',
      'what is aeo and geo',
      'technical seo services',
      'keyword research and clustering',
    ],
    answer:
      `Hanan combines code-level technical SEO (crawlability, XML sitemaps, canonicals, Core Web Vitals, Google Search Console) with Answer Engine Optimization (direct-answer formatting and FAQ Schema.org structure) and Generative Engine Optimization (verifiable entity graphs, Person/Organization JSON-LD, and topic-clustered content strategy).`,
    spokenSummary:
      `Hanan pairs code-level technical SEO and Core Web Vitals optimization with Answer Engine and Generative Engine Optimization using structured Schema.org JSON-LD data, keyword clustering, and answer-first content strategy.`,
    followUps: [
      'How can I request a site review?',
      'What web development services does he offer?',
      'How can I contact Hanan?',
    ],
    actions: [
      { label: 'SEO, AEO & GEO Page', page: 'seo-expert' },
      { label: 'Services Overview', page: 'services' },
    ],
  },
  {
    id: 'experience-leadership',
    title: 'Experience & Campus Leadership',
    category: 'experience',
    keywords: [
      'experience',
      'leadership',
      'roles',
      'acm',
      'ambassador',
      'deducationist',
      'educationist',
      'head',
      'team',
      'timeline',
      'career',
      'work',
      'mentor',
    ],
    phrases: [
      'leadership roles',
      'work experience',
      'acm kfueit',
      'campus ambassador',
    ],
    answer:
      `Hanan holds key leadership and builder roles: Founder & AI Developer at The Sports Room (2026–present), Development Team Head at ACM KFUEIT (2025–present, leading the chapter web portal and workshops), Campus Ambassador of D'Educationist @ KFUEIT (2025–present, student outreach and career guidance), and Full-Stack & SEO Consultant across HI Digital Group and independent SaaS launches since 2023.`,
    spokenSummary:
      `Hanan serves as Founder and AI Developer at The Sports Room, Development Team Head at ACM KFUEIT, Campus Ambassador of D'Educationist, and an independent full-stack and SEO consultant since 2023.`,
    followUps: [
      'Show his full timeline',
      'Tell me about ACM KFUEIT',
      'What certifications does he have?',
    ],
    actions: [{ label: 'Experience Timeline', page: 'experience' }],
  },
  {
    id: 'services-hiring',
    title: 'Services, Consulting & Availability',
    category: 'services',
    keywords: [
      'service',
      'services',
      'hire',
      'hiring',
      'freelance',
      'consult',
      'consulting',
      'collaborate',
      'collaboration',
      'available',
      'availability',
      'build',
      'website',
      'design',
      'ui',
      'ux',
      'graphic',
      'wordpress',
    ],
    phrases: [
      'what services does he offer',
      'can i hire hanan',
      'is he available for projects',
      'how to work with hanan',
    ],
    answer:
      `Hanan offers 6 core services: (01) AI Development & Workflows, (02) Full-Stack & Web App Development (React, Next.js, TypeScript, Firebase, Supabase), (03) SEO, AEO & GEO Optimization, (04) Frontend & Portfolio Architecture, (05) WordPress & CMS Solutions, and (06) UI/UX & Visual Design. He is available for remote international collaborations and projects in Rahim Yar Khan.`,
    spokenSummary:
      `Hanan offers AI development, full-stack React and Next.js web apps, technical SEO, AEO and GEO consulting, WordPress solutions, and UI/UX design. He is open to remote and local collaborations.`,
    followUps: [
      'How can I contact Hanan?',
      'See Web Development practice',
      'See SEO, AEO & GEO practice',
    ],
    actions: [
      { label: 'View All Services', page: 'services' },
      { label: 'Web Dev Practice', page: 'web-development' },
      { label: 'UI/UX & Graphic Design', page: 'graphic-design' },
    ],
  },
  {
    id: 'contact-socials',
    title: 'Direct Contact & Verified Socials',
    category: 'contact',
    keywords: [
      'contact',
      'email',
      'mail',
      'reach',
      'message',
      'github',
      'linkedin',
      'twitter',
      'x',
      'instagram',
      'facebook',
      'tiktok',
      'social',
      'phone',
      'connect',
    ],
    phrases: [
      'how to contact hanan',
      'what is his email',
      'social media links',
      'github or linkedin',
    ],
    answer:
      `You can email Hanan directly at ${PERSONAL_INFO.email} (replies typically within 24–48 hours, PKT UTC+5), or connect on GitHub (@hananirfan91-hub), LinkedIn (in/hananirfan), X (@hananirfan91), Instagram (@hananirfan2026), Facebook (HananIrfan001), and TikTok (@pathan_x_babarian565). Official portfolio: ${PERSONAL_INFO.portfolioUrl}.`,
    spokenSummary:
      `You can reach Hanan Irfan by email at hananirfan91@gmail.com, or connect via his Contact page on GitHub, LinkedIn, and X at @hananirfan91.`,
    followUps: [
      'What services does he offer?',
      'Where is Hanan located?',
      'Show his projects',
    ],
    actions: [
      { label: 'Open Contact Page', page: 'contact' },
      { label: 'Email Hanan', externalUrl: `mailto:${PERSONAL_INFO.email}` },
    ],
  },
];

// Dynamically add an entry for every project in portfolioData so visitors can ask about any specific project
const projectEntries: AssistantEntry[] = PROJECTS.filter(
  (p) => p.id !== 'the-sports-room'
).map((project) => ({
  id: `project-${project.id}`,
  title: project.title,
  category: 'project' as const,
  keywords: [
    ...project.title.toLowerCase().split(/\s+/),
    project.id.replace(/-/g, ' '),
    ...project.technologies.map((t) => t.toLowerCase()),
    project.category.toLowerCase(),
  ],
  phrases: [
    `tell me about ${project.title.toLowerCase()}`,
    `what is ${project.title.toLowerCase()}`,
    project.title.toLowerCase(),
  ],
  answer: `${project.title} (${project.status} — ${project.category}): ${project.description} Key technologies: ${project.technologies.join(', ')}. Live URL: ${project.url}`,
  spokenSummary: `${project.title} is a ${project.category} project built with ${project.technologies.slice(0, 3).join(', ')}. ${project.description}`,
  followUps: [
    'Show all portfolio projects',
    'Tell me about The Sports Room',
    'How can I contact Hanan?',
  ],
  actions: [
    { label: `Inspect ${project.title}`, projectId: project.id },
    { label: 'Open Live Demo', externalUrl: project.url },
  ],
}));

// Ensure AEO FAQs and Skill category names stay indexed
const faqHintKeywords = AEO_FAQS.flatMap((f) => f.question.toLowerCase().split(/\s+/));
const skillHintNames = SKILL_CATEGORIES.map((s) => s.name);
const expHintTitles = EXPERIENCE_ITEMS.map((e) => e.title);
const serviceHintTitles = SERVICES.map((s) => s.title);

export const KNOWLEDGE_BASE_STATS = {
  faqCount: AEO_FAQS.length,
  skillCategoryCount: skillHintNames.length,
  experienceCount: expHintTitles.length,
  serviceCount: serviceHintTitles.length,
  indexedTerms: faqHintKeywords.length,
};

export const ASSISTANT_KNOWLEDGE_BASE: AssistantEntry[] = [
  ...coreEntries,
  ...projectEntries,
];
