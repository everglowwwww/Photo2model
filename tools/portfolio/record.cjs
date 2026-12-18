// Record the actual workbench at wall-clock speed. Only the cursor is added to the capture.
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('node:child_process');
const { once } = require('node:events');
const { mkdirSync,readFileSync,writeFileSync } = require('node:fs');
const { setTimeout: delay } = require('node:timers/promises');
const base = process.env.P2M_URL || 'http://127.0.0.1:8124/';
const ffmpeg = process.env.FFMPEG || 'ffmpeg';
const movies = 'output/界面拍摄/视频/';
const approved = '展示素材/03-操作实录/';
const ffArgs = ['-hide_banner','-loglevel','error','-y'];
const h264 = ['-an','-c:v','libx264','-pix_fmt','yuv420p','-preset','fast','-crf','16','-movflags','+faststart'];
const fps = 30;

function addCursor() {
  const tip=document.createElement('div');
  tip.popover='manual';
  tip.style.cssText='position:fixed;inset:0 auto auto 0;padding:0;margin:0;background:none;border:0;overflow:visible;pointer-events:none;transform:translate(-100px,-100px)';
  tip.innerHTML='<svg width="32" height="40" viewBox="0 0 32 40" style="filter:drop-shadow(1px 2px 2px #1d181992)"><path d="M3 3 27 23 17 23 23 35 17 38 11 25 3 32Z" fill="#252621" stroke="white" stroke-width="2.25" stroke-linejoin="round"/></svg>';
  const ring = document.createElement('div');
  ring.style.cssText='position:absolute;left:-20px;top:-20px;width:46px;height:46px;border-radius:50%;border:3px solid white;box-shadow:0 0 0 2px #8b402b;opacity:0';
  tip.prepend(ring);
  document.body.append(tip);
  tip.showPopover();
  // Native modal dialogs enter the top layer. Keep the pointer in front of the current dialog.
  new MutationObserver(()=>{tip.hidePopover();tip.showPopover();}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
  addEventListener('pointermove',e=>tip.style.transform='translate('+(e.clientX-3)+'px,'+(e.clientY-3)+'px)',true);
  addEventListener('pointerdown',()=>{
    ring.animate([{transform:'scale(.35)',opacity:.9},{transform:'scale(1.25)',opacity:0}],{duration:430,easing:'ease-out'});
  },true);
}

async function encode(frames, start, seconds, target) {
  // Hold still frames when Chrome stops sending updates. Discard intermediate frames above 30 fps.
  const enc = spawn(ffmpeg,[...ffArgs,'-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','pipe:0',...h264,target],{stdio:['pipe','ignore','inherit']});
  const done = once(enc,'close');
  let i=0;
  for(let n=0;n<seconds*fps;n++){
    while (i+1<frames.length && frames[i+1].time<=start+n/fps) i++;
    if (!enc.stdin.write(frames[i].bytes)) await once(enc.stdin,'drain');
  }
  enc.stdin.end();
  const [status] = await done;
  if (status) throw new Error('Video encoder returned '+status);
}

// Standalone viewing copy. Move the captions above the work area while a print is in the outlet.
function captionMovie() {
  const script = '.local/portfolio/captions.ass';
  mkdirSync('.local/portfolio',{recursive:true});
  const cues=readFileSync(approved+'完整演示-42秒.zh.vtt','utf8').trim().split(/\r?\n\r?\n/).slice(1);
  const lines=cues.map(cue=>{
    const [stamp, ...text]=cue.split(/\r?\n/);
    const [begin,finish]=stamp.match(/\d+:\d+:\d+\.\d\d/g);
    const align=stamp.includes('line:6%') ? '{\\an8}' : '';
    return 'Dialogue: 0,'+begin+','+finish+',Default,,0,0,0,,'+align+text.join('\\N');
  });
  const font=process.env.CAPTION_FONT || 'PingFang SC';
  writeFileSync(script,`[Script Info]
ScriptType: v4.00+
PlayResX: 1600
PlayResY: 1000
ScaledBorderAndShadow: yes
[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,${font},40,&H00EAFAFF,&H000000FF,&H4323291C,&H430E120A,0,0,0,0,100,100,0,0,3,8,0,2,40,40,24,1
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
`+lines.join('\n')+'\n');
  execFileSync(ffmpeg,[...ffArgs,'-i',process.argv.includes('--draft') ? movies+'完整演示-42秒.mp4' : approved+'完整演示-42秒.mp4','-vf','ass='+script,...h264,movies+'完整演示-中文字幕.mp4']);
}

async function shoot(browser, long) {
  const page = await browser.newPage({viewport:{width:1600,height:1000},locale:'zh-CN'});
  page.setDefaultTimeout(4000);
  const cdp=await page.context().newCDPSession(page);
  const frames=[];
  cdp.on('Page.screencastFrame', e=>{
    cdp.send('Page.screencastFrameAck',{sessionId:e.sessionId}).catch(()=>{});
    frames.push({time:e.metadata.timestamp,bytes:Buffer.from(e.data,'base64')});
  });
  await page.goto(base);
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForTimeout(500);
  // Have the street vendor ready for the demonstration in a fresh profile.
  await page.click('#sourceButton');
  for(let n=0;n<4;n++){
    if(await page.locator('#sourcePhotos [data-case-id=hotdog]').count()) break;
    await page.click('#sourceNext');
  }
  await page.locator('#sourcePhotos [data-case-id=hotdog]').waitFor();
  if (long) {
    await page.click('#loadSource');
    await page.click('#sceneKey');
    await page.click('#optionList button:nth-child(3)');
    await page.click('#stateKey');
    await page.click('#optionList button:nth-child(3)');
  }
  await page.evaluate(addCursor);
  let x=510, y=490;
  await page.mouse.move(x,y);
  await page.waitForTimeout(500);
  await cdp.send('Page.startScreencast',{format:'jpeg',quality:95,everyNthFrame:1});
  await delay(240);
  const start=Date.now()/1000;
  const at=async s=>delay(Math.max(0,(start+s)*1000-Date.now()));
  const seconds=()=>Date.now()/1000-start;
  async function move(selector,end,span=.7,arc=-36){
    const b = Array.isArray(selector) ? null : await page.locator(selector).boundingBox();
    const [u,v]=b?[b.x+b.width*.5,b.y+b.height*.5]:selector;
    const a=x, h=y;
    await at(end-span);
    const begin=seconds();
    for(;;){
      const t=Math.min(1,(seconds()-begin)/Math.max(.05,end-begin));
      const f=t*t*(3-2*t);
      x=a+(u-a)*f; y=h+(v-h)*f+arc*Math.sin(Math.PI*f);
      await page.mouse.move(x,y);
      if(t>=1)break;
      await delay(8);
    }
  }
  async function press(selector,t,span){
    await move(selector,t-.21,span);
    await at(t-.09); await page.mouse.down(); await at(t); await page.mouse.up();
  }
  async function drag(selector,target,pick,drop){
    await move(selector,pick-.1,.45,0);
    await at(pick);await page.mouse.down();
    await move(target,drop-.12,drop-pick-.26,-45);
    await at(drop);await page.mouse.up();
  }

  if (long) {
    await press('#sourceButton',1.55);
    await press('#loadSource',5.15);
    await press('#stateKey',7.2,1.25);
    await press('#optionList button:last-child',10.4);
    await press('#sceneKey',11.9);
    await press('#optionList button:first-child',15);
    await press('#printKey',16.7);
    await move('#printPreview',18);
    await press('#confirmPrint',21,1.1);
    await move([1375,817],22.2);
    await page.waitForSelector('#printActions:not([hidden])',{timeout:5600});
    await press('#printOutlet .photo-card',26.8);
    await move([395,648],28.2);
    await move([1270,657],31.4,1.6,68);
    await press('#viewerClose',33.5);
    await drag('#printOutlet .photo-card','#collectionButton',34.9,36.55);
    await press('#collectionButton',38,.25);
    await press('#printsTab',39.5);
    await move([486,537],40.7);
  } else {
    await drag('#sourcePhotos .photo-card','#feeder',.86,2.8);
    await move([1340,758],4.15,.87);
    await move([1132,837],6.86,.72,0);
    await page.waitForSelector('#printActions:not([hidden])');
    await press('#printOutlet .photo-card',7.48,.24);
    await move([1276,564],8.14,.52);
    await press('#viewerClose',9.78,.48);
    await drag('#printOutlet .photo-card','#collectionButton',10.37,11.32);
  }
  const length=long?42:12;
  await at(length+.1);
  await cdp.send('Page.stopScreencast');
  await page.close();
  console.log(length+'s, '+frames.length+' frames');
  const file=movies+(long?'完整演示-42秒':'快速预览-12秒')+'.mp4';
  await encode(frames,start,length,file);
  if(!long) {
    // The 2000 x 1250 studio still and the screen below share the same 16:10 layout.
    const mask='if(lte(hypot(max(0,abs(X-W/2)-W/2+15),max(0,abs(Y-H/2)-H/2+15)),15),255,0)';
    const filter="nullsrc=s=1302x814:r=30,trim=end_frame=1,format=gray,geq=lum='"+mask+"'[corners];[1:v]scale=1302:814[ui];[ui][corners]alphamerge[screen];[0:v][screen]overlay=348:158:shortest=1";
    execFileSync(ffmpeg,[...ffArgs,'-loop','1','-framerate','30','-i','output/界面拍摄/图片/样机-工作台.jpg','-i',file,'-filter_complex',filter,...h264,movies+'样机演示-12秒.mp4']);
    mkdirSync('output/界面拍摄/动图',{recursive:true});
    execFileSync(ffmpeg,[...ffArgs,'-ss','3.3','-t','4','-i',file,'-vf','fps=10,crop=1088:768:454:156,scale=544:-1:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse=dither=bayer:bayer_scale=4','-loop','0','output/界面拍摄/动图/冲印预览.gif']);
  }
}
(async()=>{
  mkdirSync(movies,{recursive:true});
  if (process.argv.includes('--caption')) return captionMovie();
  const browser=await chromium.launch({channel:'chrome'});
  try {
    if (!process.argv.includes('--long')) await shoot(browser,false);
    if (!process.argv.includes('--short')) await shoot(browser,true);
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
