// Optional HTTP smoke test. Start npm start first. No personal browser profile is loaded.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require('playwright');

const url = new URL('showcase/', process.env.P2M_URL || 'http://127.0.0.1:8124/').href;

async function verifyPrints(page) {
  // Reduced motion skips only the paper animation. Each selected file must actually decode.
  const total = await page.evaluate(async () => {
    const $ = selector => document.querySelector(selector);
    const buttons = group => [...document.querySelectorAll('#' + group + ' button')];
    const seen = new Set();
    for (const source of buttons('photos')) {
      source.click();
      const photo = window.P2M_LIBRARY.cases.find(item => item.title === source.querySelector('img').alt);
      for (const [i, finish] of buttons('finishes').entries()) {
        finish.click();
        for (const [j, scene] of buttons('scenes').entries()) {
          scene.click();
          $('#print').click();
          const key = window.P2M_DATA.finishes[i].id + ':' + window.P2M_DATA.presentations[j].id;
          const expected = '../' + photo.outputs[key];
          const start = performance.now();
          while ($('#controls').disabled) {
            if (performance.now() - start > 10000) throw new Error('Timeout ' + expected);
            await new Promise(resolve => setTimeout(resolve, 16));
          }
          const img = $('#result img');
          if ($('#take').hidden || $('#result').hidden || !img.naturalWidth ||
              img.getAttribute('src') !== expected || $('#save').getAttribute('href') !== expected) {
            throw new Error('Print mismatch ' + expected);
          }
          seen.add(expected);
        }
      }
    }
    return seen.size;
  });
  assert.equal(total, 64);
  const [download] = await Promise.all([page.waitForEvent('download'), page.click('#save')]);
  const file = await page.getAttribute('#save', 'href');
  const original = await fs.readFile(path.resolve(__dirname, '../showcase', file));
  assert.ok(original.equals(await fs.readFile(await download.path())));
}

async function main() {
  const browser = await chromium.launch({ channel: 'chrome' });
  const errors = [];
  const open = async options => {
    const page = await browser.newPage(options);
    page.setDefaultTimeout(10000);
    page.on('pageerror', error => errors.push(String(error)));
    page.on('response', response => {
      if (response.status() >= 400) errors.push(response.url());
    });
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    return page;
  };
  try {
    const page = await open({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    await page.click('[data-step="1"]');
    await page.click('.before');
    await page.click('#flip');
    assert.match(await page.innerText('#bigTitle'), /街边小店 · 微缩成片/);
    await page.keyboard.press('Escape');
    await page.click('.intro .key');
    assert.equal(await page.innerText('#chosen'), '街边小店');
    await verifyPrints(page);
    await page.click('#steps button:nth-child(2)');
    await page.click('#detailStep');
    assert.match(await page.innerText('#monitorLabel'), /呈现场景/);
    await page.click('.guide [data-film]');
    await page.waitForFunction(() => document.querySelector('#cinema video').currentTime > 0);
    await page.locator('#cinema video').evaluate(video => { video.currentTime = 29; });
    await page.waitForFunction(() => document.querySelector('#cinema video').currentTime > 29.1);
    await page.keyboard.press('Escape');
    await page.click('.switch button:last-child');
    await page.hover('.swatch:first-child img');
    await page.waitForFunction(() => document.querySelector('.swatch .glass').style.backgroundImage);
    await page.click('.swatch:last-child');
    assert.match(await page.innerText('#credit'), /模型盒同框/);
    await page.keyboard.press('Escape');
    const phone = await open({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    assert.equal(await phone.evaluate(() => document.body.scrollWidth), 390);
    await phone.tap('[data-step="-1"]');
    await phone.tap('.intro .key');
    await phone.waitForFunction(() => document.querySelector('#chosen').textContent === '街角遗迹');
    await phone.tap('#print');
    await phone.waitForSelector('#take');
    await phone.tap('#result');
    await phone.tap('#magnify');
    await phone.waitForSelector('.zoom .glass');
    await phone.tap('#lightbox .close');
    await phone.tap('.closing a');
    await phone.waitForURL('**/index.html');
    assert.deepEqual(errors, []);
    console.log('Showcase passed: 64 prints, PNG download, stills, video seek, gallery and touch flow.');
  } finally {
    await browser.close();
  }
}
main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
