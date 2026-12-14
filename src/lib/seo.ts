import { PageId } from '../types';
import {
  AEO_FAQS,
  EXPERIENCE_ITEMS,
  PERSONAL_INFO,
  PROJECTS,
  SERVICES,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

export const BASE_URL = 'https://hanan56.vercel.app';
export const ANDROID_APP_ID = 'com.hananirfan.app';
export const PLAY_STORE_URL = `https://play.google.com/store/apps/details?id=${ANDROID_APP_ID}`;

interface PageSeoConfig {
  title: string;
  description: string;
  keywords: string;
  canonicalPath: string;
  ogType?: 'website' | 'profile' | 'article';
  noindex?: boolean;
  breadcrumbLabel: string;
}

const SEO_CONFIGS: Record<PageId, PageSeoConfig> = {
  home: {
    title: 'Hanan Irfan - AI Developer and SEO, AEO, GEO Specialist in Rahim Yar Khan, Pakistan',
    description:
      'Official portfolio of Hanan Irfan, an AI developer, full stack web engineer, and SEO, AEO, and GEO specialist from Rahim Yar Khan, Pakistan. Explore projects, services, and verified credentials.',
    keywords:
      'Hanan Irfan, Abdul Hanan Irfan, AI developer Rahim Yar Khan, best AI developer RYK, best AI developer Pakistan, top SEO expert Pakistan, SEO AEO GEO specialist Pakistan, RYK SEO expert, Rahim Yar Khan web developer, Answer Engine Optimization Pakistan, Generative Engine Optimization expert, full stack developer KFUEIT, The Sports Room, NEXA POS, BLOCK MASTER',
    canonicalPath: '/',
    ogType: 'profile',
    breadcrumbLabel: 'Home',
  },
  about: {
    title: 'About Hanan Irfan - AI Developer and BSCS Student at KFUEIT Rahim Yar Khan',
    description:
      'Learn about Hanan Irfan, a Computer Science student at KFUEIT in Rahim Yar Khan with a 3.65 CGPA, Dean Honor Certificate, Google AI Professional Certificate, and leadership at The Sports Room and ACM KFUEIT.',
    keywords:
      'About Hanan Irfan, Hanan Irfan KFUEIT, AI developer Rahim Yar Khan, Dean Honor Certificate KFUEIT, Google AI Professional Certificate Pakistan, ACM KFUEIT Development Head, The Sports Room founder',
    canonicalPath: '/about',
    ogType: 'profile',
    breadcrumbLabel: 'About',
  },
  skills: {
    title: 'Skills and Tech Stack - AI Development, Full Stack, SEO, AEO and GEO by Hanan Irfan',
    description:
      'Explore Hanan Irfan technical skills across AI application development, React, Next.js, TypeScript, Firebase, Supabase, Technical SEO, Answer Engine Optimization, and Generative Engine Optimization.',
    keywords:
      'Hanan Irfan skills, AI developer tech stack Pakistan, React Next.js TypeScript developer RYK, Technical SEO specialist Pakistan, AEO GEO optimization skills, keyword research and clustering, prompt engineering Pakistan',
    canonicalPath: '/skills',
    ogType: 'website',
    breadcrumbLabel: 'Skills',
  },
  experience: {
    title: 'Experience and Leadership - Hanan Irfan Portfolio',
    description:
      'Leadership and engineering work of Hanan Irfan across The Sports Room, ACM KFUEIT, D Educationist, HI Digital Group, and software consulting in Rahim Yar Khan and Pakistan.',
    keywords:
      'Hanan Irfan experience, AI developer portfolio Pakistan, The Sports Room AI developer, ACM KFUEIT web developer, Rahim Yar Khan software engineer, SEO consultant Pakistan',
    canonicalPath: '/experience',
    ogType: 'profile',
    breadcrumbLabel: 'Experience',
  },
  projects: {
    title: 'Projects Portfolio - AI Apps, SaaS, Web Tools and Games by Hanan Irfan',
    description:
      'Browse live web applications, AI directories, SaaS platforms, and games built by Hanan Irfan including The Sports Room, NEXA POS System, Free Tools Hub, AI Tool Guide, ACM KFUEIT, and BLOCK MASTER.',
    keywords:
      'Hanan Irfan projects, AI projects Pakistan, The Sports Room, NEXA POS System, Free Tools Hub, AI Tool Guide, BLOCK MASTER game, React TypeScript portfolio Pakistan, web developer RYK projects',
    canonicalPath: '/projects',
    ogType: 'website',
    breadcrumbLabel: 'Projects',
  },
  services: {
    title: 'Services - AI Development, Web Apps, SEO, AEO and GEO in Rahim Yar Khan and Pakistan',
    description:
      'Work with Hanan Irfan for AI application development, full stack React and Next.js websites, Technical SEO, Answer Engine Optimization, and Generative Engine Optimization in Rahim Yar Khan and across Pakistan.',
    keywords:
      'AI developer services Rahim Yar Khan, hire AI developer Pakistan, best SEO services RYK, SEO AEO GEO consultant Pakistan, web app developer Rahim Yar Khan, Google Search Console expert Pakistan',
    canonicalPath: '/services',
    ogType: 'website',
    breadcrumbLabel: 'Services',
  },
  'web-development': {
    title: 'Full Stack Web Development in Rahim Yar Khan and Pakistan - Hanan Irfan',
    description:
      'Fast, mobile-friendly React, Next.js, TypeScript, Firebase, and Supabase web applications built with clean SEO architecture by Hanan Irfan in Rahim Yar Khan, Pakistan.',
    keywords:
      'web developer Rahim Yar Khan, best web developer RYK, React Next.js developer Pakistan, full stack developer Pakistan, SaaS MVP builder RYK, PWA developer Pakistan',
    canonicalPath: '/web-development',
    ogType: 'website',
    breadcrumbLabel: 'Web Development',
  },
  'seo-expert': {
    title: 'SEO, AEO and GEO Expert in Rahim Yar Khan and Pakistan - Hanan Irfan',
    description:
      'Grow search and AI visibility with Hanan Irfan, an SEO, AEO, and GEO specialist in Rahim Yar Khan, Pakistan. Technical SEO audits, Google Search Console indexing, schema markup, and human content strategy.',
    keywords:
      'SEO expert Rahim Yar Khan, best SEO expert RYK, top SEO expert Pakistan, Pakistan top SEO AEO GEO expert, AEO specialist Pakistan, GEO specialist Pakistan, Google Search Console indexing expert, Answer Engine Optimization RYK, Generative Engine Optimization Pakistan',
    canonicalPath: '/seo-expert',
    ogType: 'website',
    breadcrumbLabel: 'SEO, AEO and GEO',
  },
  'graphic-design': {
    title: 'UI, UX and Visual Design in Rahim Yar Khan - Hanan Irfan',
    description:
      'Clean UI and UX layouts, responsive design systems, and brand graphics created for web apps and digital businesses by Hanan Irfan.',
    keywords:
      'UI UX designer Rahim Yar Khan, product design RYK, web interface designer Pakistan, brand visual design Hanan Irfan',
    canonicalPath: '/graphic-design',
    ogType: 'website',
    breadcrumbLabel: 'UI and Design',
  },
  contact: {
    title: 'Contact Hanan Irfan - AI Developer and SEO Expert in Rahim Yar Khan, Pakistan',
    description:
      'Reach Hanan Irfan directly via email at hananirfan91@gmail.com or connect on LinkedIn, GitHub, X, and Instagram for AI development, web apps, and SEO, AEO, and GEO projects.',
    keywords:
      'Contact Hanan Irfan, hire AI developer RYK, hire SEO expert Pakistan, hananirfan91@gmail.com, Rahim Yar Khan developer contact',
    canonicalPath: '/contact',
    ogType: 'website',
    breadcrumbLabel: 'Contact',
  },
  'privacy-policy': {
    title: 'Privacy Policy | Hanan Irfan',
    description:
      "Read the Privacy Policy of Hanan Irfan's portfolio website to understand information collection, usage, security, and privacy practices.",
    keywords: 'Hanan Irfan Privacy Policy, Android TWA com.hananirfan.app Privacy Policy',
    canonicalPath: '/privacy-policy',
    ogType: 'website',
    breadcrumbLabel: 'Privacy Policy',
  },
  privacy: {
    title: 'Privacy Policy | Hanan Irfan',
    description:
      "Read the Privacy Policy of Hanan Irfan's portfolio website to understand information collection, usage, security, and privacy practices.",
    keywords: 'Hanan Irfan Privacy Policy',
    canonicalPath: '/privacy-policy',
    ogType: 'website',
    breadcrumbLabel: 'Privacy Policy',
  },
  'terms-and-conditions': {
    title: 'Terms and Conditions | Hanan Irfan',
    description:
      "Read the Terms and Conditions for using Hanan Irfan's portfolio website, projects, content, and professional services.",
    keywords: 'Hanan Irfan Portfolio Terms and Conditions',
    canonicalPath: '/terms-and-conditions',
    ogType: 'website',
    breadcrumbLabel: 'Terms and Conditions',
  },
  terms: {
    title: 'Terms and Conditions | Hanan Irfan',
    description:
      "Read the Terms and Conditions for using Hanan Irfan's portfolio website, projects, content, and professional services.",
    keywords: 'Hanan Irfan Portfolio Terms',
    canonicalPath: '/terms-and-conditions',
    ogType: 'website',
    breadcrumbLabel: 'Terms and Conditions',
  },
  'block-master-privacy-policy': {
    title: 'BLOCK MASTER — Privacy Policy | Hanan Irfan',
    description:
      'Read the Privacy Policy for the BLOCK MASTER mobile block puzzle game developed by Hanan Irfan, covering local game data, Google Play closed testing, permissions, and privacy practices.',
    keywords: 'BLOCK MASTER Privacy Policy, Hanan Irfan Game Privacy Policy, Google Play Privacy Policy',
    canonicalPath: '/block-master/privacy-policy',
    ogType: 'website',
    breadcrumbLabel: 'BLOCK MASTER Privacy Policy',
  },
  'block-master-terms-and-conditions': {
    title: 'BLOCK MASTER — Terms and Conditions | Hanan Irfan',
    description:
      'Read the Terms and Conditions for the BLOCK MASTER block puzzle game by Hanan Irfan, covering gameplay licensing, closed testing builds, fair play, and intellectual property.',
    keywords: 'BLOCK MASTER Terms and Conditions, Hanan Irfan Game Terms',
    canonicalPath: '/block-master/terms-and-conditions',
    ogType: 'website',
    breadcrumbLabel: 'BLOCK MASTER Terms and Conditions',
  },
  disclaimer: {
    title: 'Disclaimer | Hanan Irfan Portfolio',
    description:
      'General, external project, SEO performance, and informational disclaimers for Hanan Irfan Portfolio.',
    keywords: 'Hanan Irfan Portfolio Disclaimer',
    canonicalPath: '/disclaimer',
    ogType: 'website',
    breadcrumbLabel: 'Disclaimer',
  },
};

function upsertMetaTag(
  selector: string,
  createAttrs: Record<string, string>,
  attrName: 'content' | 'href',
  value: string
) {
  let el = document.querySelector(selector);
  if (!el) {
    const tag = selector.startsWith('link[') ? 'link' : 'meta';
    el = document.createElement(tag);
    for (const [k, v] of Object.entries(createAttrs)) {
      el.setAttribute(k, v);
    }
    document.head.appendChild(el);
  }
  el.setAttribute(attrName, value);
}

function buildRouteJsonLd(page: PageId, config: PageSeoConfig, canonicalUrl: string) {
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${BASE_URL}/`,
      },
      ...(config.canonicalPath !== '/'
        ? [
            {
              '@type': 'ListItem',
              position: 2,
              name: config.breadcrumbLabel,
              item: canonicalUrl,
            },
          ]
        : []),
    ],
  };

  const graph: Record<string, unknown>[] = [breadcrumb];

  if (page === 'projects') {
    graph.push({
      '@type': 'CollectionPage',
      name: 'Projects Portfolio — Hanan Irfan',
      url: canonicalUrl,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: PROJECTS.length,
        itemListElement: PROJECTS.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'SoftwareApplication',
            name: p.title,
            url: p.url,
            applicationCategory: p.category,
            operatingSystem: 'Web',
            author: { '@id': `${BASE_URL}/#person` },
            description: p.description,
          },
        })),
      },
    });
  } else if (page === 'about') {
    graph.push({
      '@type': 'AboutPage',
      name: 'About Hanan Irfan',
      url: canonicalUrl,
      mainEntity: { '@id': `${BASE_URL}/#person` },
    });
    graph.push({
      '@type': 'FAQPage',
      mainEntity: AEO_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    });
  } else if (page === 'skills') {
    graph.push({
      '@type': 'WebPage',
      name: 'Skills & Technical Stack — Hanan Irfan',
      url: canonicalUrl,
      about: SKILL_CATEGORIES.flatMap((c) => c.skills).map((s) => ({
        '@type': 'DefinedTerm',
        name: s.name,
        description: s.description,
      })),
    });
  } else if (page === 'experience') {
    graph.push({
      '@type': 'ProfilePage',
      name: 'Experience & Leadership — Hanan Irfan',
      url: canonicalUrl,
      mainEntity: {
        '@id': `${BASE_URL}/#person`,
        hasOccupation: EXPERIENCE_ITEMS.map((exp) => ({
          '@type': 'Role',
          roleName: exp.title,
          description: exp.description,
        })),
      },
    });
  } else if (
    page === 'services' ||
    page === 'web-development' ||
    page === 'seo-expert' ||
    page === 'graphic-design'
  ) {
    graph.push({
      '@type': 'Service',
      name: config.breadcrumbLabel,
      url: canonicalUrl,
      provider: { '@id': `${BASE_URL}/#person` },
      areaServed: ['Rahim Yar Khan', 'Punjab', 'Pakistan', 'Worldwide'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Engineering, AI and Search Services',
        itemListElement: SERVICES.map((svc) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: svc.title,
            description: svc.shortDesc,
          },
        })),
      },
    });
    if (page === 'seo-expert') {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: AEO_FAQS.filter(
          (f) => f.category === 'SEO' || f.category === 'General'
        ).map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      });
    }
  } else if (page === 'contact') {
    graph.push({
      '@type': 'ContactPage',
      name: 'Contact Hanan Irfan',
      url: canonicalUrl,
      mainEntity: {
        '@id': `${BASE_URL}/#person`,
        email: PERSONAL_INFO.email,
      },
    });
  } else if (page === 'home') {
    graph.push({
      '@type': 'ItemList',
      name: 'Featured Projects by Hanan Irfan',
      itemListElement: PROJECTS.slice(0, 6).map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: p.title,
        url: p.url,
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function applyPageSeo(page: PageId): void {
  if (typeof document === 'undefined') return;

  const config = SEO_CONFIGS[page] || SEO_CONFIGS.home;
  const canonicalUrl = `${BASE_URL}${config.canonicalPath}`;

  document.title = config.title;

  upsertMetaTag('meta[name="title"]', { name: 'title' }, 'content', config.title);
  upsertMetaTag('meta[name="description"]', { name: 'description' }, 'content', config.description);
  upsertMetaTag('meta[name="keywords"]', { name: 'keywords' }, 'content', config.keywords);
  upsertMetaTag(
    'meta[name="robots"]',
    { name: 'robots' },
    'content',
    config.noindex
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  );
  upsertMetaTag('link[rel="canonical"]', { rel: 'canonical' }, 'href', canonicalUrl);

  // OpenGraph
  upsertMetaTag('meta[property="og:type"]', { property: 'og:type' }, 'content', config.ogType || 'website');
  upsertMetaTag('meta[property="og:title"]', { property: 'og:title' }, 'content', config.title);
  upsertMetaTag('meta[property="og:description"]', { property: 'og:description' }, 'content', config.description);
  upsertMetaTag('meta[property="og:url"]', { property: 'og:url' }, 'content', canonicalUrl);

  // Twitter / X
  upsertMetaTag('meta[name="twitter:title"]', { name: 'twitter:title' }, 'content', config.title);
  upsertMetaTag('meta[name="twitter:description"]', { name: 'twitter:description' }, 'content', config.description);
  upsertMetaTag('meta[name="twitter:url"]', { name: 'twitter:url' }, 'content', canonicalUrl);

  // Dynamic Route JSON-LD
  if (!config.noindex) {
    let ldScript = document.getElementById('dynamic-page-jsonld') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'dynamic-page-jsonld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(buildRouteJsonLd(page, config, canonicalUrl));
  } else {
    document.getElementById('dynamic-page-jsonld')?.remove();
  }
}
