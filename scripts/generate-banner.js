const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  await page.setViewport({ width: 300, height: 250, deviceScaleFactor: 2 });

  const htmlPath = 'file:///' + path.resolve(__dirname, 'banner.html').replace(/\\/g, '/');
  await page.goto(htmlPath, { waitUntil: 'networkidle0' });

  // wait for fonts
  await new Promise(r => setTimeout(r, 1500));

  const outputPath = path.resolve(__dirname, '../public/banner-300x250.png');
  await page.screenshot({ path: outputPath, clip: { x: 0, y: 0, width: 300, height: 250 } });

  await browser.close();
  console.log('Banner gerado em: public/banner-300x250.png');
})();
