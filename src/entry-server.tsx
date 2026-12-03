import { renderToString } from 'react-dom/server';
import App, { parseRouteFromLocation } from './App';
import {
  buildBreadcrumbListJsonLd,
  buildOrganizationJsonLd,
  DEFAULT_OG_IMAGE_ALT,
  DEFAULT_OG_IMAGE_PATH,
  getPageSeo,
} from './utils/seo';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export interface ServerRenderResult {
  html: string;
  route: string;
  isNotFound: boolean;
  statusCode: number;
  headHtml: string;
}

export function render(url: string, origin: string): ServerRenderResult {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const parsed = parseRouteFromLocation(url);
  const isNotFound = parsed.route === '/404';
  const statusCode = isNotFound ? 404 : 200;
  const seo = getPageSeo(parsed.route);

  const canonicalPath = parsed.route === '/' ? '/' : parsed.route === '/404' ? '/404' : parsed.route;
  const canonicalUrl = `${cleanOrigin}${canonicalPath}`;
  const ogImageUrl = `${cleanOrigin}${seo.ogImage || DEFAULT_OG_IMAGE_PATH}`;
  const robotsContent = seo.robots || 'index, follow';

  const html = renderToString(<App initialUrl={url} />);

  const orgJsonLd = buildOrganizationJsonLd(cleanOrigin);
  const breadcrumbJsonLd = buildBreadcrumbListJsonLd(parsed.route, cleanOrigin);

  const headParts = [
    `<title>${escapeHtmlAttr(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="robots" content="${escapeHtmlAttr(robotsContent)}" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="کام · Kaam" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtmlAttr(DEFAULT_OG_IMAGE_ALT)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
    `<script id="kaam-app-jsonld" type="application/ld+json">${serializeJsonLd(orgJsonLd)}</script>`,
    `<script id="kaam-breadcrumb-jsonld" type="application/ld+json">${serializeJsonLd(breadcrumbJsonLd)}</script>`,
  ];

  return {
    html,
    route: parsed.route,
    isNotFound,
    statusCode,
    headHtml: headParts.join('\n    '),
  };
}
