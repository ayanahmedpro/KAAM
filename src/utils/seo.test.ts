import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildBreadcrumbListJsonLd,
  buildOrganizationJsonLd,
  buildRobotsTxt,
  buildSitemapXml,
  DEFAULT_OG_IMAGE_PATH,
  getBreadcrumbsForRoute,
  getPageSeo,
  INDEXABLE_SITEMAP_ROUTES,
  isKnownAppRoute,
  NOT_FOUND_SEO,
  resolveSeoRedirect,
  ROUTE_SEO_MAP,
  type KnownAppRoute,
} from './seo.ts';

test('ROUTE_SEO_MAP has unique titles and meta descriptions across all routes', () => {
  const routes = Object.keys(ROUTE_SEO_MAP) as KnownAppRoute[];
  const titles = new Set<string>();
  const descriptions = new Set<string>();

  for (const route of routes) {
    const meta = ROUTE_SEO_MAP[route];
    assert.ok(meta.title.length >= 25, `Title too short for ${route}`);
    assert.ok(meta.description.length >= 90, `Description too short for ${route}`);
    titles.add(meta.title);
    descriptions.add(meta.description);
  }

  assert.equal(titles.size, routes.length, 'Every route must have a unique title');
  assert.equal(descriptions.size, routes.length, 'Every route must have a unique description');
});

test('getPageSeo returns NOT_FOUND_SEO with noindex for /404 and unknown paths', () => {
  assert.deepEqual(getPageSeo('/404'), NOT_FOUND_SEO);
  assert.deepEqual(getPageSeo('/some-nonexistent-page'), NOT_FOUND_SEO);
  assert.equal(NOT_FOUND_SEO.robots, 'noindex, nofollow');
  assert.equal(isKnownAppRoute('/about'), true);
  assert.equal(isKnownAppRoute('/does-not-exist'), false);
});

test('resolveSeoRedirect returns 301 canonical targets and preserves query parameters', () => {
  assert.equal(resolveSeoRedirect('/marketplace'), '/app');
  assert.equal(resolveSeoRedirect('/marketplace?service=plumber'), '/app?service=plumber');
  assert.equal(resolveSeoRedirect('/kaam-ai'), '/ai');
  assert.equal(resolveSeoRedirect('/about/'), '/about');
  assert.equal(resolveSeoRedirect('/About/'), '/about');
  assert.equal(resolveSeoRedirect('/about-us?ref=nav'), '/about?ref=nav');
  assert.equal(resolveSeoRedirect('/ayan-ahmed'), '/founder');
  assert.equal(resolveSeoRedirect('/index.html'), '/');
  assert.equal(resolveSeoRedirect('/'), null);
  assert.equal(resolveSeoRedirect('/about'), null);
  assert.equal(resolveSeoRedirect('/ai'), null);
  assert.equal(resolveSeoRedirect('/api/health'), null);
  assert.equal(resolveSeoRedirect('/assets/test.png'), null);
});

test('getBreadcrumbsForRoute & buildBreadcrumbListJsonLd generate valid hierarchy', () => {
  assert.equal(getBreadcrumbsForRoute('/').length, 1);
  assert.deepEqual(
    getBreadcrumbsForRoute('/ai').map((c) => c.route),
    ['/', '/app', '/ai']
  );
  const founderCrumbs = getBreadcrumbsForRoute('/founder');
  assert.deepEqual(
    founderCrumbs.map((c) => c.route),
    ['/', '/about', '/founder']
  );

  const jsonLd = buildBreadcrumbListJsonLd('/founder', 'https://kaam.pk/');
  assert.equal(jsonLd['@type'], 'BreadcrumbList');
  assert.equal(jsonLd.itemListElement.length, 3);
  assert.equal(jsonLd.itemListElement[0].item, 'https://kaam.pk/');
  assert.equal(jsonLd.itemListElement[1].item, 'https://kaam.pk/about');
  assert.equal(jsonLd.itemListElement[2].item, 'https://kaam.pk/founder');
});

test('buildOrganizationJsonLd outputs Organization, WebSite, and WebApplication with OG image', () => {
  const schema = buildOrganizationJsonLd('https://kaam.pk');
  const types = schema['@graph'].map((node) => node['@type']);
  assert.deepEqual(types, ['Organization', 'WebSite', 'WebApplication']);

  const org = schema['@graph'][0];
  assert.equal(org.url, 'https://kaam.pk/');
  assert.equal(org.image, `https://kaam.pk${DEFAULT_OG_IMAGE_PATH}`);
  assert.equal((org.founder as { name: string }).name, 'Ayan Ahmed');
});

test('buildRobotsTxt & buildSitemapXml exclude noindex routes and embed origin', () => {
  const robots = buildRobotsTxt('https://kaam.pk');
  assert.match(robots, /User-agent: \*/);
  assert.match(robots, /Disallow: \/admin/);
  assert.match(robots, /Sitemap: https:\/\/kaam\.pk\/sitemap\.xml/);

  const sitemap = buildSitemapXml('https://kaam.pk');
  assert.match(sitemap, /<loc>https:\/\/kaam\.pk\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/kaam\.pk\/about<\/loc>/);
  assert.doesNotMatch(sitemap, /\/admin<\/loc>/);
  assert.equal(resolveSeoRedirect('/my-jobs'), '/hired-jobs');
  assert.equal(resolveSeoRedirect('/active-jobs?tab=worker'), '/hired-jobs?tab=worker');
  assert.equal(isKnownAppRoute('/hired-jobs'), true);
  assert.deepEqual(
    getBreadcrumbsForRoute('/hired-jobs').map((c) => c.route),
    ['/', '/app', '/hired-jobs']
  );
  assert.match(robots, /Disallow: \/hired-jobs/);
  assert.doesNotMatch(sitemap, /\/hired-jobs<\/loc>/);
  assert.equal(
    INDEXABLE_SITEMAP_ROUTES.every((r) => ROUTE_SEO_MAP[r.route].robots !== 'noindex, nofollow'),
    true
  );
});
