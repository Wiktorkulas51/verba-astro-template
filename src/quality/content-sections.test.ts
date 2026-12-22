import fs from 'node:fs';
import path from 'node:path';
import { load } from 'cheerio';
import { describe, expect, it } from 'vitest';
import { defaultLocale, locales } from '../i18n/config';
import { routePath, type RouteId } from '../i18n/routes';

const distRoot = path.resolve('dist');
const hasBuild = fs.existsSync(distRoot);
const baseCases: { route: RouteId; dataFile: string; sectionSelector: string }[] = [
  { route: 'about', dataFile: 'about.json', sectionSelector: '.content-rows > div' },
  { route: 'contact', dataFile: 'contact.json', sectionSelector: '.content-rows > div' },
  { route: 'cookies', dataFile: 'cookies.json', sectionSelector: '.content-rows > div' },
  { route: 'privacy-policy', dataFile: 'privacy-policy.json', sectionSelector: '.content-rows > div' },
  { route: 'service-two', dataFile: 'services-service-two.json', sectionSelector: '.content-rows > div' },
  { route: 'service-three', dataFile: 'services-service-three.json', sectionSelector: '.content-rows > div' },
  { route: 'service-one', dataFile: 'services-service-one.json', sectionSelector: '.content-rows > div' },
  { route: 'terms', dataFile: 'terms.json', sectionSelector: '.content-rows > div' },
  { route: 'work', dataFile: 'work.json', sectionSelector: '.work-gallery > li' },
];
const pageCases = locales.flatMap((locale) => baseCases.map((item) => ({ ...item, locale, path: routePath(item.route, locale) })));

// The data loader binds short Polish words with non-breaking spaces; that is typography, not a content change.
function clean(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

function getRenderedRoute(routePathname: string): string {
  return path.join(distRoot, ...routePathname.split('/').filter(Boolean), 'index.html');
}

describe.skipIf(!hasBuild)('shared content sections rendered output', () => {
  it.each(pageCases)('$path preserves section order, content and layout classes', ({ path: routePathname, locale, dataFile, sectionSelector }) => {
    const outputPath = getRenderedRoute(routePathname);
    // Tłumaczenie może jeszcze nie istnieć, wtedy strona renderuje się z języka domyślnego.
    const localePath = path.resolve('src/data', locale, 'pages', dataFile);
    const dataPath = fs.existsSync(localePath) ? localePath : path.resolve('src/data', defaultLocale, 'pages', dataFile);
    const pageData = JSON.parse(fs.readFileSync(dataPath, 'utf8')) as {
      sections: Array<{ heading: string; body: string }>;
    };
    const $ = load(fs.readFileSync(outputPath, 'utf8'));
    const renderedSections = $(sectionSelector);

    expect(fs.existsSync(outputPath)).toBe(true);
    expect(renderedSections).toHaveLength(pageData.sections.length);

    pageData.sections.forEach((section, index) => {
      const rendered = renderedSections.eq(index);
      expect(clean(rendered.find('h2').text())).toBe(clean(section.heading));
      expect(clean(rendered.find('p').text())).toBe(clean(section.body));
    });
  });
});
