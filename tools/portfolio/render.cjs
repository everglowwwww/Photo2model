const {chromium} = require('playwright');
const sharp = require('sharp');
const base = process.env.P2M_URL || 'http://127.0.0.1:8124/';
const out = 'output/界面拍摄/图片/';
require('node:fs').mkdirSync(out,{recursive:true});
const versions = [
  ['双相纸封面',2000,1250,'',''],
  ['项目主视觉',2000,1250,'poster',''],
  ['双相纸竖版',1200,1600,'',''],
  ['样机-封面',2000,1250,'','双相纸封面'],
  ['样机-工作台',2000,1250,'','工作台-原照与成片'],
  ['透明样机-工作台',1700,1280,'cutout','工作台-原照与成片'],
  ['餐车-四种状态',2000,1120,'','','finish'],
  ['小店-四种场景',2000,920,'','','scene'],
  ['小店-局部对照',2000,1200,'','','detail'],
];
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try {
    const page=await browser.newPage();
    for(const [name,width,height,style,screen,plate=''] of versions){
      const params=new URLSearchParams({screen,style,plate});
      await page.setViewportSize({width,height});
      await page.goto(base+'tools/portfolio/artboard.html?'+params);
      await page.waitForSelector(screen||plate?'main img[src]':'.print img[src]');
      await page.evaluate(async()=>{
        await Promise.all([...document.images].map(i=>i.decode()));
        await document.fonts.ready;
      });
      const transparent=style==='cutout';
      const bytes=await page.screenshot(transparent?
        {path:out+name+'.png',omitBackground:true}:
        {path:out+name+'.jpg',type:'jpeg',quality:96});
      if(name==='双相纸封面') await sharp(bytes).resize(1600).webp({quality:94}).toFile('output/界面拍摄/cover.webp');
    }
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
