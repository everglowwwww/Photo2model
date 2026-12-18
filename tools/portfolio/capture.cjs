// Run from project root while the local workbench is served. Uses an empty browser profile.
const { chromium } = require('playwright');
const sharp = require('sharp');
const fs = require('node:fs');
const path = require('node:path');
const base = process.env.P2M_URL || 'http://127.0.0.1:8124/';
const out = 'output/界面拍摄/图片';
const media = 'output/界面拍摄/WebP';

async function shoot(browser, phone) {
  const viewport = phone ? {width:390,height:844} : {width:1600,height:1000};
  const page = await browser.newPage({viewport, deviceScaleFactor:phone ? 2 : 1, locale:'zh-CN'});
  const click = id => page.locator(id).click();
  async function shot(name, file) {
    await page.mouse.move(1,1);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(Array.from(document.images).filter(img=>img.getClientRects().length).map(img=>img.decode()));
    });
    await page.waitForTimeout(480);
    const jpg = await page.screenshot({type:'jpeg',quality:96});
    fs.writeFileSync(path.join(out, name + '.jpg'), jpg);
    if (file) await sharp(jpg).webp({quality:92}).toFile(path.join(media, file + '.webp'));
  }
  try {
    page.setDefaultTimeout(6000);
    await page.goto(base);
    await page.waitForTimeout(400);
    await click('#sourceButton');
    for (let n=0;n<4;n++) {
      if (await page.locator('#sourcePhotos [data-case-id=hotdog]').count()) break;
      await click('#sourceNext');
    }
    await page.locator('#sourcePhotos [data-case-id=hotdog]').waitFor();
    if (phone) await shot('手机-翻照');
    else await shot('02-翻照', 'source');
    await click('#loadSource');
    if (!phone) {
      await click('#stateKey');
      await shot('03-制作状态', 'finish');
      await click('#optionList button:last-child');
      await click('#sceneKey');
      await shot('04-呈现场景', 'scene');
      await click('#optionList button:first-child');
    }
    await click(phone ? '#mobilePrint' : '#printKey');
    if (!phone) await shot('05-打印预览', 'preview');
    await click('#confirmPrint');
    await page.locator('#printActions').waitFor();
    if (phone) await shot('手机-出片');
    else {
      await shot('01-工作台出片', 'desk');
      await click('#sourceButton');
      await shot('工作台-原照与成片');
      await click('#closeSource');
    }
    await click('#takePrint');
    if (phone) await shot('手机-对照');
    else {
      await shot('06-原照对比', 'compare');
      await click('#viewerClose');
      await click('#storePrint');
      await page.waitForTimeout(900);
      await click('#collectionButton');
      await click('#printsTab');
      await shot('07-成品收藏', 'archive');
    }
  } finally { await page.close(); }
}
(async()=>{
  for (const dir of [out,media]) fs.mkdirSync(dir,{recursive:true});
  const browser = await chromium.launch({channel:'chrome'});
  try { await shoot(browser,false); await shoot(browser,true); }
  finally { await browser.close(); }
})().catch(e=>{ console.error(e);process.exitCode=1; });
