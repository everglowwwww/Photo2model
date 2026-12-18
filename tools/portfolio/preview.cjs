// Preview the V2 templates in a disposable browser. The portfolio and PulseRadar are read only.
const {chromium}=require('playwright');
const fs=require('node:fs');
const path=require('node:path');
const site=path.resolve(process.argv[2] || '../个人网站V2.0');
const pulse=process.argv[3] && path.resolve(process.argv[3]);
const assets='展示素材/05-作品集接入';
const output='output/排版预览';
const media='素材/网页图/04-作品/';
const base='http://portfolio.test/';
const item=JSON.parse(fs.readFileSync(assets+'/photo2model.json','utf8'));
const cards=[item];
const pulseKit=pulse && path.join(pulse,'展示素材',
  fs.existsSync(path.join(pulse,'展示素材/05-作品集接入/pulse.json'))?'05-作品集接入':'作品集接入');
if(pulseKit) cards.unshift(JSON.parse(fs.readFileSync(path.join(pulseKit,'pulse.json'),'utf8')));
async function run(){
  fs.mkdirSync(output,{recursive:true});
  const browser=await chromium.launch({channel:'chrome'});
  try {
    const page=await browser.newPage({viewport:{width:1440,height:980},reducedMotion:'reduce',serviceWorkers:'block'});
    page.setDefaultTimeout(6000);
    await page.route('**/*',route=>{
      const url=route.request().url();
      if(!url.startsWith(base)) return route.abort();
      const key=decodeURIComponent(new URL(url).pathname.slice(1)) || 'index.html';
      if(key.split('/').includes('..')) return route.abort();
      let file=path.join(site,key);
      if(key==='scripts/content.js') {
        const js=fs.readFileSync(file,'utf8');
        const needle='const projects = workGroups.flatMap';
        const add=`{
          const items=workGroups.find(g=>g.key==='product').items;
          for (const work of ${JSON.stringify(cards)}) {
            const index=items.findIndex(item=>item.slug===work.slug);
            if(index<0) items.push(work);
            else items[index]=work;
          }
        }\n`;
        return route.fulfill({contentType:'text/javascript',body:js.replace(needle,add+needle)});
      }
      if (key.startsWith(media+'photo2model')) {
        const name=key.slice(media.length);
        file=/\.(mp4|vtt)$/.test(name)?path.join('展示素材',name.endsWith('16秒.mp4')?'02-宣传片':'03-操作实录',path.basename(name)):path.join(assets,name);
      }
      if (pulseKit && key.startsWith(media+'pulse/')) {
        file=path.join(pulseKit,key.slice(media.length));
        // The earlier watch cut kept its numbered images only under web/.
        if (!fs.existsSync(file)) file=path.join(pulse,'web/showcase/media',key.slice((media+'pulse/').length));
      }
      return fs.existsSync(file)?route.fulfill({path:file}):route.fulfill({status:404});
    });
    await page.goto(base+'#works');
    await page.addStyleTag({url:base+media+'photo2model.css'});
    if (pulse) await page.addStyleTag({path:path.join(pulse,'web/showcase/pulse.css')});
    await page.evaluate(()=>document.fonts.ready);
    async function snap(name) {
      await page.mouse.move(5,5);
      await page.waitForTimeout(650);
      await page.screenshot({path:output+'/'+name+'.jpg',quality:94,fullPage:name.startsWith('04')});
    }
    await page.locator('.work-mount .p2m-viewer img').evaluate(img=>img.decode());
    if (pulseKit) await page.locator('.work-mount .pulse img').evaluate(img=>img.decode());
    await snap('01-作品列表');
    await page.click('.work-tile a[href="#case/photo2model"]');
    await page.locator('.gallery .p2m-viewer img').first().waitFor();
    await page.locator('.gallery .p2m-viewer img').evaluateAll(images=>Promise.all(images.map(img=>img.decode())));
    await snap('02-作品详情');
    await page.locator('.chapters button').nth(1).click();
    await snap('03-从你的照片开始');
    await page.setViewportSize({width:390,height:844});
    await snap('04-手机详情');
  } finally {await browser.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});
