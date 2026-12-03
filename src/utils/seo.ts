export type KnownAppRoute =
  | '/'
  | '/app'
  | '/hired-jobs'
  | '/ai'
  | '/login'
  | '/signup'
  | '/profile'
  | '/about'
  | '/founder'
  | '/contact'
  | '/admin'
  | '/privacy'
  | '/terms'
  | '/client-policy'
  | '/worker-policy';

export type AppRoute = KnownAppRoute | '/404';

export interface RouteSeoMeta {
  title: string;
  description: string;
  robots?: 'index, follow' | 'noindex, nofollow';
  ogImage?: string;
}

export interface BreadcrumbItem {
  label: string;
  route: AppRoute;
}

export const DEFAULT_OG_IMAGE_PATH = '/og-kaam-1200x630.png';
export const DEFAULT_OG_IMAGE_ALT =
  'Kaam Services Marketplace — Hire Verified Skilled Workers in Pakistan';

export const ROUTE_SEO_MAP: Record<KnownAppRoute, RouteSeoMeta> = {
  '/': {
    title: 'کام · Kaam — Hire Verified Skilled Workers in Pakistan',
    description:
      'Hire trusted plumbers, electricians, carpenters, cleaners, and AC technicians across Pakistan. Offer your own Rupee budget and pay after work is completed.',
  },
  '/app': {
    title: 'Marketplace & Live Map · کام · Kaam Home Services',
    description:
      'Post a home repair task in Pakistan, compare local worker bids, explore the live service map, chat directly, and verify arrival with a 4-digit PIN.',
  },
  '/hired-jobs': {
    title: 'Hired & Active Service Jobs · کام · Kaam Home Services',
    description:
      'Track your hired workers, active jobs, live arrival PINs, before and after repair photos, payments, and service feedback in one clean view.',
    robots: 'noindex, nofollow',
  },
  '/ai': {
    title: 'Kaam AI Job Assistant · کام اے آئی · Kaam Services',
    description:
      'Chat with Kaam AI in Urdu, Roman Urdu, or English to describe home repair problems, estimate fair PKR rates, and notify nearby verified workers.',
  },
  '/login': {
    title: 'Sign In to Your Account · کام · Kaam Pakistan',
    description:
      'Sign in to your Kaam account to post home service requests, message local technicians, review bids, track arrival PINs, or manage worker jobs.',
    robots: 'noindex, nofollow',
  },
  '/signup': {
    title: 'Create a Verified Account · کام · Kaam Pakistan',
    description:
      'Register on Kaam with name, phone number, email, and CNIC verification to book trusted local technicians or accept nearby skilled jobs.',
    robots: 'noindex, nofollow',
  },
  '/profile': {
    title: 'My Profile, Tasks, Earnings & Referrals · کام · Kaam',
    description:
      'Manage your Kaam profile, active and completed service tasks, favorite workers, referral credits, and private monthly worker earnings reports.',
    robots: 'noindex, nofollow',
  },
  '/about': {
    title: 'About کام · Kaam — Direct Skilled Work Marketplace',
    description:
      'Learn how Kaam connects households and verified technicians across Pakistan with transparent Rupee pricing, readiness checks, and zero middleman fees.',
  },
  '/founder': {
    title: 'Meet Ayan Ahmed, Founder of Empact & کام · Kaam',
    description:
      'Meet Ayan Ahmed, the 14-year-old AI CEO, founder of Empact, graphic designer, and Silver Tier Swag Winner 2026 building Kaam for skilled workers.',
  },
  '/contact': {
    title: 'Contact Support & Safety Team · کام · Kaam Pakistan',
    description:
      'Send questions, feedback, account help requests, or service complaints directly to verified Kaam safety staff for prompt review and follow-up.',
  },
  '/admin': {
    title: 'Staff Safety & CNIC Moderation Console · کام · Kaam',
    description:
      'Restricted staff console for verified Kaam moderators to review CNIC identity uploads, resolve user disputes, and handle support inquiries.',
    robots: 'noindex, nofollow',
  },
  '/privacy': {
    title: 'Privacy Policy & Data Protection · کام · Kaam',
    description:
      'Read how Kaam isolates CNIC verification documents, phone numbers, street addresses, and payment records using strict owner-only security rules.',
  },
  '/terms': {
    title: 'Terms & Conditions of Service · کام · Kaam Pakistan',
    description:
      'Review Kaam marketplace terms covering honest booking requests, CNIC identity checks, arrival PIN handshakes, direct payments, and safety standards.',
  },
  '/client-policy': {
    title: 'Client Fair Booking & Safety Policy · کام · Kaam',
    description:
      'Guidelines for Kaam customers on workspace access readiness, fair Rupee offers, safe arrival PIN confirmation, and timely direct worker payment.',
  },
  '/worker-policy': {
    title: 'Worker Conduct & Quality Policy · کام · Kaam Pakistan',
    description:
      'Guidelines for skilled workers on Kaam covering accurate trade skills, honest bidding, arrival verification PIN entry, and fair customer service.',
  },
};

export const NOT_FOUND_SEO: RouteSeoMeta = {
  title: '404 Page Not Found · کام · Kaam Home Services',
  description:
    'The page you requested was not found on Kaam. Browse verified plumbers, electricians, carpenters, cleaners, and AC technicians across Pakistan.',
  robots: 'noindex, nofollow',
};

export const INDEXABLE_SITEMAP_ROUTES: Array<{
  route: KnownAppRoute;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}> = [
  { route: '/', changefreq: 'daily', priority: '1.0' },
  { route: '/app', changefreq: 'daily', priority: '0.9' },
  { route: '/ai', changefreq: 'weekly', priority: '0.8' },
  { route: '/about', changefreq: 'weekly', priority: '0.8' },
  { route: '/founder', changefreq: 'monthly', priority: '0.7' },
  { route: '/contact', changefreq: 'monthly', priority: '0.7' },
  { route: '/client-policy', changefreq: 'monthly', priority: '0.5' },
  { route: '/worker-policy', changefreq: 'monthly', priority: '0.5' },
  { route: '/privacy', changefreq: 'monthly', priority: '0.4' },
  { route: '/terms', changefreq: 'monthly', priority: '0.4' },
];

export const SEO_ALIAS_REDIRECTS: Record<string, KnownAppRoute> = {
  '/home': '/',
  '/index': '/',
  '/index.html': '/',
  '/marketplace': '/app',
  '/services': '/app',
  '/workers': '/app',
  '/hire': '/app',
  '/jobs': '/app',
  '/my-jobs': '/hired-jobs',
  '/active-jobs': '/hired-jobs',
  '/post-task': '/app',
  '/book': '/app',
  '/kaam-ai': '/ai',
  '/kaamai': '/ai',
  '/ai-assistant': '/ai',
  '/assistant': '/ai',
  '/about-us': '/about',
  '/ayan': '/founder',
  '/ayan-ahmed': '/founder',
  '/about-founder': '/founder',
  '/contact-us': '/contact',
  '/support': '/contact',
  '/help': '/contact',
  '/signin': '/login',
  '/sign-in': '/login',
  '/register': '/signup',
  '/sign-up': '/signup',
  '/join': '/signup',
  '/privacy-policy': '/privacy',
  '/terms-and-conditions': '/terms',
  '/tos': '/terms',
  '/client-policies': '/client-policy',
  '/worker-policies': '/worker-policy',
};

export function isKnownAppRoute(path: string): path is KnownAppRoute {
  return Object.prototype.hasOwnProperty.call(ROUTE_SEO_MAP, path);
}

/**
 * Resolves 301 permanent redirects for trailing slashes, mixed-case known routes,
 * and legacy / friendly path aliases while preserving query parameters.
 */
export function resolveSeoRedirect(rawUrl: string): string | null {
  const qIndex = rawUrl.indexOf('?');
  const rawPath = qIndex >= 0 ? rawUrl.slice(0, qIndex) : rawUrl;
  const search = qIndex >= 0 ? rawUrl.slice(qIndex) : '';

  if (!rawPath || rawPath.startsWith('/api/') || rawPath.startsWith('/assets/')) {
    return null;
  }

  // Strip trailing slashes (except root '/')
  let normalized = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : rawPath;
  if (!normalized) normalized = '/';

  const lower = normalized.toLowerCase();

  // Legacy / alias path -> 301 canonical route
  if (Object.prototype.hasOwnProperty.call(SEO_ALIAS_REDIRECTS, lower)) {
    return `${SEO_ALIAS_REDIRECTS[lower]}${search}`;
  }

  // Trailing slash or uppercase variation of a known canonical route -> 301
  if (isKnownAppRoute(lower) && rawPath !== lower) {
    return `${lower}${search}`;
  }

  return null;
}

export function getPageSeo(route: string): RouteSeoMeta {
  if (route === '/404') return NOT_FOUND_SEO;
  if (isKnownAppRoute(route)) return ROUTE_SEO_MAP[route];
  return NOT_FOUND_SEO;
}

export function getBreadcrumbsForRoute(route: AppRoute): BreadcrumbItem[] {
  switch (route) {
    case '/':
      return [{ label: 'Home', route: '/' }];
    case '/app':
      return [
        { label: 'Home', route: '/' },
        { label: 'Marketplace', route: '/app' },
      ];
    case '/hired-jobs':
      return [
        { label: 'Home', route: '/' },
        { label: 'Marketplace', route: '/app' },
        { label: 'Hired Jobs', route: '/hired-jobs' },
      ];
    case '/ai':
      return [
        { label: 'Home', route: '/' },
        { label: 'Marketplace', route: '/app' },
        { label: 'Kaam AI', route: '/ai' },
      ];
    case '/about':
      return [
        { label: 'Home', route: '/' },
        { label: 'About Us', route: '/about' },
      ];
    case '/founder':
      return [
        { label: 'Home', route: '/' },
        { label: 'About Us', route: '/about' },
        { label: 'Founder (Ayan Ahmed)', route: '/founder' },
      ];
    case '/contact':
      return [
        { label: 'Home', route: '/' },
        { label: 'Contact Us', route: '/contact' },
      ];
    case '/privacy':
      return [
        { label: 'Home', route: '/' },
        { label: 'Privacy Policy', route: '/privacy' },
      ];
    case '/terms':
      return [
        { label: 'Home', route: '/' },
        { label: 'Terms & Conditions', route: '/terms' },
      ];
    case '/client-policy':
      return [
        { label: 'Home', route: '/' },
        { label: 'Client Policy', route: '/client-policy' },
      ];
    case '/worker-policy':
      return [
        { label: 'Home', route: '/' },
        { label: 'Worker Policy', route: '/worker-policy' },
      ];
    case '/profile':
      return [
        { label: 'Home', route: '/' },
        { label: 'Marketplace', route: '/app' },
        { label: 'My Profile & Tasks', route: '/profile' },
      ];
    case '/login':
      return [
        { label: 'Home', route: '/' },
        { label: 'Sign In', route: '/login' },
      ];
    case '/signup':
      return [
        { label: 'Home', route: '/' },
        { label: 'Create Account', route: '/signup' },
      ];
    case '/admin':
      return [
        { label: 'Home', route: '/' },
        { label: 'Admin Console', route: '/admin' },
      ];
    case '/404':
    default:
      return [
        { label: 'Home', route: '/' },
        { label: 'Page Not Found', route: '/404' },
      ];
  }
}

export function buildOrganizationJsonLd(origin: string) {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const ogImageUrl = `${cleanOrigin}${DEFAULT_OG_IMAGE_PATH}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${cleanOrigin}/#organization`,
        name: 'کام · Kaam',
        alternateName: 'Kaam Services Marketplace',
        url: `${cleanOrigin}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${cleanOrigin}/pwa-512x512.png`,
          width: 512,
          height: 512,
        },
        image: ogImageUrl,
        description:
          'Direct skilled worker marketplace in Pakistan connecting households and businesses with CNIC-verified plumbers, electricians, carpenters, cleaners, and AC technicians.',
        founder: {
          '@type': 'Person',
          name: 'Ayan Ahmed',
          url: `${cleanOrigin}/founder`,
          sameAs: ['https://www.linkedin.com/in/ayan-ahmed1712'],
        },
        sameAs: ['https://www.linkedin.com/in/ayan-ahmed1712'],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          url: `${cleanOrigin}/contact`,
          availableLanguage: ['English', 'Urdu'],
        },
        areaServed: [
          { '@type': 'Country', name: 'Pakistan' },
          { '@type': 'City', name: 'Lahore' },
          { '@type': 'City', name: 'Karachi' },
          { '@type': 'City', name: 'Islamabad' },
          { '@type': 'City', name: 'Rawalpindi' },
          { '@type': 'City', name: 'Faisalabad' },
          { '@type': 'City', name: 'Multan' },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${cleanOrigin}/#website`,
        url: `${cleanOrigin}/`,
        name: 'کام · Kaam',
        publisher: { '@id': `${cleanOrigin}/#organization` },
        inLanguage: ['en', 'ur'],
        potentialAction: {
          '@type': 'SearchAction',
          target: `${cleanOrigin}/app?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'WebApplication',
        '@id': `${cleanOrigin}/#webapp`,
        name: 'کام · Kaam',
        url: `${cleanOrigin}/app`,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        description:
          'Hire trusted plumbers, electricians, carpenters, cleaners, and AC technicians across Pakistan with transparent Rupee pricing.',
        image: ogImageUrl,
        publisher: { '@id': `${cleanOrigin}/#organization` },
      },
    ],
  };
}

export function buildBreadcrumbListJsonLd(route: AppRoute, origin: string) {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const items = getBreadcrumbsForRoute(route);
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: `${cleanOrigin}${item.route === '/' ? '/' : item.route}`,
    })),
  };
}

export function buildRobotsTxt(origin: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    'Disallow: /admin',
    'Disallow: /profile',
    'Disallow: /hired-jobs',
    'Disallow: /login',
    'Disallow: /signup',
    '',
    `Sitemap: ${cleanOrigin}/sitemap.xml`,
    '',
  ].join('\n');
}

export function buildSitemapXml(origin: string, lastmodDate = '2026-11-30'): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const urls = INDEXABLE_SITEMAP_ROUTES.map((item) => {
    const loc = `${cleanOrigin}${item.route === '/' ? '/' : item.route}`;
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${lastmodDate}</lastmod>`,
      `    <changefreq>${item.changefreq}</changefreq>`,
      `    <priority>${item.priority}</priority>`,
      '  </url>',
    ].join('\n');
  }).join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    '',
  ].join('\n');
}
