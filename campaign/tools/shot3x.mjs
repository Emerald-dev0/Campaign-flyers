import puppeteer from 'puppeteer-core';
const [,, urlpath, out, w, h, dpr] = process.argv;
const BASE = process.env.BASE || 'http://127.0.0.1:4321';
const d = +(dpr||2);
const browser = await puppeteer.launch({
  args:['--no-sandbox','--disable-setuid-sandbox','--hide-scrollbars','--font-render-hinting=none','--force-color-profile=srgb'],
  defaultViewport:{width:+w,height:+h,deviceScaleFactor:d},
  executablePath:'/tmp/chromium', headless:'shell'
});
const page = await browser.newPage();
await page.goto(BASE+urlpath, {waitUntil:'networkidle0', timeout:60000});
await page.evaluate(()=>document.fonts.ready.then(()=>true));
await new Promise(r=>setTimeout(r,300));
await page.screenshot({path: out, type:'png'});
console.log('ok', out);
await browser.close();
