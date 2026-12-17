// Optional HTTP smoke test. Start npm start first. No personal browser profile is loaded.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require('playwright');

const url = new URL('showcase/', process.env.P2M_URL || 'http://127.0.0.1:8124/').href;

async function moveTo(page, selector, fraction = .5) {
  const box = await page.locator(selector).boundingBox();
  await page.mouse.move(box.x + box.width * fraction, box.y + box.height / 2, {steps: 8});
}

async function enterSection(page, selector) {
  await page.locator(selector).evaluate(async node => {
    node.scrollIntoView({behavior:'instant', block:'center'});
    // Let the section's intersection observer start the entrance before reading coordinates.
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const animations = node.getAnimations({subtree:true}).filter(a => a.effect.getTiming().iterations !== Infinity);
    await Promise.allSettled(animations.map(a => a.finished));
  });
}

async function checkGestures(page) {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.evaluate(() => scrollTo({top:0, behavior:'instant'}));
  await page.locator('.after').hover();
  await page.mouse.down();
  await moveTo(page, '.before');
  await page.keyboard.press('Escape');
  await page.mouse.up();
  assert.equal(await page.innerText('#index'), '01');
  assert.equal(await page.locator('.drag, .ready, dialog[open]').count(), 0);

  // The cancelled sheet is still over the original until its return animation ends.
  await page.waitForFunction(() => {
    const left = document.querySelector('.before').getBoundingClientRect();
    const right = document.querySelector('.after').getBoundingClientRect();
    return right.x - left.x > left.width * .6;
  });
  await page.locator('.after').hover();
  await page.mouse.down();
  await moveTo(page, '.before');
  await page.mouse.up();
  await page.waitForSelector('.departing', {state:'detached'});
  assert.equal(await page.innerText('#index'), '02');
  await page.click('.after');
  await page.click('#split');
  await moveTo(page, '#wipe');
  await page.mouse.down();
  await moveTo(page, '#wipe', .7);
  await page.mouse.up();
  assert.ok(Number(await page.inputValue('#wipe')) > 62);
  await page.locator('#wipe').press('Home');
  assert.equal(await page.inputValue('#wipe'), '0');
  await page.click('#magnify');
  await moveTo(page, '#large', .4);
  await page.waitForSelector('.zoom .glass');
  assert.equal(await page.isVisible('#comparison'), false);
  await page.keyboard.press('Escape');

  await enterSection(page, '#tour');
  await page.waitForFunction(() => document.querySelector('#reel').currentTime > 0);
  await moveTo(page, '#seek');
  await page.mouse.down();
  await moveTo(page, '#seek', .75);
  assert.ok(await page.locator('#reel').evaluate(v => v.paused && v.currentTime > 7));
  await page.mouse.up();
  await page.waitForFunction(() => !document.querySelector('#reel').paused);

  await enterSection(page, '#lab');
  const thumb = '#photos button:nth-child(2)';
  await page.locator(thumb).hover();
  await page.mouse.down();
  await moveTo(page, '.printer');
  await page.waitForSelector('.press.accept');
  await page.keyboard.press('Escape');
  await page.mouse.up();
  assert.equal(await page.innerText('#chosen'), '街头餐车');
  assert.equal(await page.locator('.carry,.held,.accept,.busy').count(), 0);
  await page.dragAndDrop(thumb,'.printer');
  await page.waitForSelector('.press.busy');
  await page.emulateMedia({ reducedMotion:'reduce' });
  await page.waitForSelector('#take');
  assert.equal(await page.innerText('#chosen'), '街边小店');
  assert.match(await page.getAttribute('#save','href'), /restaurant\/outputs\/weathered-diorama/);
  assert.equal(await page.locator('.carry,.held,.accept,.busy,.inserting').count(), 0);
}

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
    await checkGestures(page);
    await page.evaluate(() => scrollTo(0,0));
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
    await phone.tap('#split');
    await phone.tap('#wipe', { position: { x: 72, y: 55 } });
    assert.ok(Number(await phone.inputValue('#wipe')) < 35);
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
