const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('http://localhost/OTCWebsite/', { waitUntil: 'networkidle' });

  const data = await page.evaluate(() => {
    const body = document.body;
    const nav = document.querySelector('.nav');
    const hero = document.querySelector('.hero-headline .l1');
    return {
      bodyFont: getComputedStyle(body).fontFamily,
      bodyBg: getComputedStyle(body).backgroundColor,
      navBg: nav ? getComputedStyle(nav).backgroundColor : 'missing',
      heroColor: hero ? getComputedStyle(hero).color : 'missing',
      pageTitle: document.title,
      hasStyleLink: !!document.querySelector('link[rel="stylesheet"][href="css/style.css"]'),
      navHtml: nav ? nav.outerHTML.slice(0, 120) : 'missing'
    };
  });

  console.log(JSON.stringify(data, null, 2));
  await browser.close();
})();
