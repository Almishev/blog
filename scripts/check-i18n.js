const fs = require('fs');
const path = require('path');
const i18n = require('../src/_data/i18n');

const root = path.resolve(__dirname, '..');
const publicDir = path.join(root, 'public');
const failures = [];

function routeFile(route) {
  const relative = route === '/' ? 'index.html' : `${route.replace(/^\/|\/$/g, '')}/index.html`;
  return path.join(publicDir, relative);
}

function check(condition, message) {
  if (!condition) failures.push(message);
}

const expectedBgRoutes = [
  '/', '/about/', '/projects/', '/uslugi/', '/contact/', '/hotels/',
  '/software/', '/pirinpixel-hotel/', '/restaurant-pos/', '/kiosk/',
  '/skanirane-na-menu/', '/shop-pos/', '/biznes-softuer/', '/za-biznesa/',
  '/hotel-marketing-plan/', '/hotel-website-workbook/', '/hotel-social-media-pack/',
  '/facebook-reklama/', '/google-reklama/', '/poddrizhka-na-prilozheniya/',
];

for (const route of expectedBgRoutes) {
  check(fs.existsSync(routeFile(route)), `Missing existing Bulgarian route: ${route}`);
}

for (const language of i18n.languages) {
  const homepage = i18n.routes.home[language.code];
  const homepageFile = routeFile(homepage);
  check(fs.existsSync(homepageFile), `Missing ${language.code} homepage: ${homepage}`);
  if (!fs.existsSync(homepageFile)) continue;

  const html = fs.readFileSync(homepageFile, 'utf8');
  for (const [menuKey, items] of Object.entries(i18n.megaMenus)) {
    check(html.includes(`<details class="mega-menu" data-menu="${menuKey}">`), `Missing ${menuKey} mega menu on ${homepage}`);

    for (const item of items) {
      if (item.availableLanguages && !item.availableLanguages.includes(language.code)) continue;
      const itemLang = item.lang || language.code;
      const itemRoute = item.routes[itemLang] || item.routes.bg;
      check(html.includes(`href="${itemRoute}" lang="${itemLang}"`), `Missing ${itemLang} ${menuKey} link: ${itemRoute}`);
      check(fs.existsSync(routeFile(itemRoute)), `Mega-menu link points to a missing page: ${itemRoute}`);
    }
  }
}

for (const page of i18n.pages) {
  const file = routeFile(page.permalink);
  check(fs.existsSync(file), `Missing translated route: ${page.permalink}`);
  if (!fs.existsSync(file)) continue;

  const html = fs.readFileSync(file, 'utf8');
  const visibleText = html
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]*>/g, ' ');
  const localizedCopy = JSON.stringify(page);
  check(html.includes(`<html lang="${page.lang}">`), `Wrong html lang at ${page.permalink}`);
  check(!/[€]|\b\d+(?:[.,]\d+)?\s*(?:EUR|euros?)\b|\b\d+(?:[.,]\d+)?\s*%/i.test(localizedCopy), `Localized copy contains a monetary amount or percentage: ${page.permalink}`);
  check(!/[€]|\b\d+(?:[.,]\d+)?\s*(?:EUR|euros?)\b|\b\d+(?:[.,]\d+)?\s*%/i.test(visibleText), `Rendered page contains a monetary amount or percentage: ${page.permalink}`);
  check(!/\b(?:pricing|cost|fee|free installation|free consultation)\b|δωρεάν|κόστος|χρέωση|τιμή ξεκινά/i.test(localizedCopy), `Localized copy contains service-pricing language: ${page.permalink}`);
  check(html.includes(`rel="canonical" href="https://www.pirinpixel.com${page.permalink}"`), `Wrong canonical at ${page.permalink}`);
  check(html.includes(`property="og:locale" content="${i18n.localeByCode[page.lang]}"`), `Wrong Open Graph locale at ${page.permalink}`);
  for (const language of i18n.languages) {
    const expectedHref = `https://www.pirinpixel.com${i18n.routes[page.key][language.code]}`;
    check(html.includes(`hreflang="${language.code}" href="${expectedHref}"`), `Missing ${language.code} hreflang at ${page.permalink}`);
    check(html.includes(`href="${i18n.routes[page.key][language.code]}" lang="${language.code}"`), `Wrong ${language.code} switch link at ${page.permalink}`);
  }
}

for (const language of ['el', 'en']) {
  const homepage = fs.readFileSync(routeFile(i18n.routes.home[language]), 'utf8');
  check(!homepage.includes('Advertising prices') && !homepage.includes('Τιμές διαφήμισης') && !homepage.includes('Цени за реклами'), `Advertising price link is visible in ${language} navigation`);
  check(!homepage.includes('class="menu-language">BG</span>'), `Bulgarian-only badge is visible in ${language} navigation`);
}

for (const key of ['hotelMarketingPlan', 'hotelWebsiteWorkbook', 'hotelSocialMediaPack']) {
  const route = i18n.routes[key].bg;
  const html = fs.readFileSync(routeFile(route), 'utf8');
  for (const language of i18n.languages) {
    check(html.includes(`hreflang="${language.code}" href="https://www.pirinpixel.com${i18n.routes[key][language.code]}"`), `Missing ${language.code} alternate link on ${route}`);
    check(html.includes(`href="${i18n.routes[key][language.code]}" lang="${language.code}"`), `Missing ${language.code} language switch on ${route}`);
  }
}

const sitemap = fs.readFileSync(path.join(publicDir, 'sitemap.xml'), 'utf8');
for (const page of i18n.pages) {
  check(sitemap.includes(`https://www.pirinpixel.com${page.permalink}`), `Missing sitemap URL: ${page.permalink}`);
}

const untranslatedBlog = fs.readFileSync(routeFile('/blog/'), 'utf8');
check(untranslatedBlog.includes('href="/blog/" lang="bg"'), 'Bulgarian fallback link changed on untranslated blog page');
check(untranslatedBlog.includes('href="/el/" lang="el"'), 'Greek homepage fallback is missing on untranslated blog page');
check(untranslatedBlog.includes('href="/en/" lang="en"'), 'English homepage fallback is missing on untranslated blog page');

check(fs.existsSync(path.join(publicDir, 'assets', 'images', 'greece-flag.svg')), 'Greek flag asset was not copied');
check(!fs.existsSync(path.join(root, 'src', 'assets', 'js', 'language.js')), 'Obsolete language toggle script still exists');
check(!fs.existsSync(path.join(publicDir, 'assets', 'js', 'language.js')), 'Obsolete generated language toggle script remains');

const sharedFiles = [
  path.join(root, 'src', '_layouts', 'base.html'),
  path.join(root, 'src', '_includes', 'header.html'),
];
for (const file of sharedFiles) {
  const source = fs.readFileSync(file, 'utf8');
  check(!/translate\.google\.com|google_translate_element|googleTranslateElementInit|language-toggle/i.test(source), `Obsolete translation code remains in ${path.relative(root, file)}`);
}

if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Checked ${expectedBgRoutes.length} preserved Bulgarian routes and ${i18n.pages.length} translated routes.`);
}
