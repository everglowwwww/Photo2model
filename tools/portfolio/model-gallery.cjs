// Render the model-painting campaign on a common 16:10 artboard.
const {chromium}=require('playwright');
const sharp=require('sharp');
const fs=require('node:fs/promises');
const path=require('node:path');
const out='output/静态图集/模型涂装-v2';
const names=['用照片玩模型','从你的照片开始','从木轮到素组','四种涂装','上色与旧化','四种场景','模型照'];
const scratch='.local/model';
const box=[1920,1200];
const previous='output/静态图集/方向A-v1/PNG/';
const art=[out+'/制作底图/封面.png',null,previous+'04-从木轮到素组.png',previous+'05-四种涂装.png',null,null,previous+'07-拿在手里.png'];
async function board(page,no){
  const root='http://studio.test/';
  await page.goto(root);
  await page.evaluate(async ({no,root,file})=>{
    const canvas=document.createElement('canvas');
    canvas.width=3840;canvas.height=2400;
    document.body.replaceChildren(canvas);
    const c=canvas.getContext('2d');c.imageSmoothingQuality='high';
    const img=async src=>{const x=new Image();x.src=root+src;await x.decode();return x};
    const model=(finish,scene='diorama')=>img('library/hotdog/outputs/'+finish+'-'+scene+'-v1.png');
    const cream='#ffebc6', ink='#272016';
    const text=(s,font,x,y,color=cream,spacing=0,align='left')=>{
      c.font=font;c.textAlign=align;c.fillStyle=color;c.letterSpacing=spacing+'px';c.fillText(s,x,y)
    };
    const line=(x,y,w,h,color=cream)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
    const mono=(s,size,x,y,col,spacing=1,align)=>text(s,'bold '+size+'px Courier New',x,y,col,spacing,align);
    const song=(s,size,x,y,col,spacing=0,align)=>text(s,'bold '+size+'px Songti SC, serif',x,y,col,spacing,align);
    function grad(x,y,u,v,stops){
      const g=c.createLinearGradient(x,y,u,v);
      for(const [f,col] of stops)g.addColorStop(f,col);
      return g;
    }
    const [bare,painted,worn]=await Promise.all(['bare','painted','weathered'].map(f=>model(f)));
    if(no===1){
      const plate=await img(file);
      c.scale(3840/plate.width,2400/plate.height);c.drawImage(plate,0,0);
      // Register each adopted finish on the same hub, keeping a continuous cart sign.
      c.transform(1,.063,-.071,1,811,69);
      c.beginPath();c.roundRect(0,0,695,743,7);c.clip();
      c.drawImage(painted,0,117,1122,1200,0,0,695,743);
      function panel(p,start,end,dy){
        c.save();c.beginPath();c.rect(start,0,end-start,744);c.clip();
        c.drawImage(p,0,117+dy,1122,1200,0,0,695,743);c.restore()
      }
      panel(bare,0,235,0);panel(worn,441,696,0);
      for(const x of [235,441]) line(x,0,1.35,744,'#fff3d994');
      line(0,0,695,743,grad(0,0,695,670,[[0,'#ffd99824'],[.44,'#ffefc204'],[1,'#410f001c']]));
      return;
    }
    c.scale(2,2);
    if(no===5){
      // Compare the same section of the illustrated sign and wheel.
      const [w,h]=[960,1200];
      for(const [i,p] of [painted,worn].entries()){
        const x=i*w;
        c.drawImage(p,18,383,812,1015,x,0,w,h);
        line(x,0,w,305,grad(0,0,0,305,[[0,'#130d08db'],[1,'#160d0900']]));
        song(i?'旧化':'上色',78,x+60,122);
        mono(i?'04  WEATHERED':'03  PAINTED',30,x+900,111,cream,2,'right');
      }
      line(957,0,6,1200,cream);return;
    }
    line(0,0,1920,1200,grad(0,0,1800,1200,[[0,'#1a4634'],[.55,'#0a3022'],[1,'#031b13']]));
    for(let i=0;i<50;i++){
      const col=i%5?'#d1e3bd1a':'#cfd89e29';
      line(18+i*42,0,1.4,1200,col);line(0,13+i*42,1920,1.4,col);
    }
    const stock=await img('assets/objects/photo-paper.png');
    function paper(x,y,w,h,r,draw){
      c.save();c.translate(x+w/2,y+h/2);c.rotate(r);c.translate(-w/2,-h/2);
      c.shadowColor='#010600aa';c.shadowOffsetY=29;c.shadowOffsetX=19;c.shadowBlur=44;
      c.beginPath();c.roundRect(0,0,w,h,8);c.fillStyle=cream;c.fill();c.clip();c.shadowColor='transparent';
      c.drawImage(stock,108,90,1210,888,0,0,w,h);
      line(0,0,w,h,grad(0,0,w,h,[[0,'#fff0cca9'],[1,'#ffe4b82e']]));
      draw();c.restore();
    }
    if(no===2){
      const original=await img('library/hotdog/original/hotdog-original.jpg');
      paper(108,96,765,996,-.059,()=>{
        c.drawImage(original,30,30,705,886);
        mono('NEW YORK  /  1936',27,39,969,ink,2);
        mono('B. ABBOTT',27,727,969,ink,2,'right');
      });
      mono('PHOTO2MODEL   /   INPUT',32,1010,215,cream,5);
      song('从你的照片',139,996,432);
      song('开始。',139,996,597);
      line(1009,675,782,2);
      song('上传照片，选好涂装和场景。',47,1009,798);
      song('用 Photo2Model Skill 生成模型照，',45,1009,886);
      song('再导回工作台，和原照比一比。',47,1009,970);
    }else{
      text('Scenes','bold 173px Baskerville, serif',64,180,cream,-7);
      song('四种场景',60,1843,124,cream,7,'right');
      mono('PHOTO2MODEL   /   WEATHERED',26,1840,181,cream,3,'right');
      line(75,223,1770,2);
      const scenes=['diorama','studio','workbench','box'];
      for(const [i,s] of scenes.entries()){
        const p=await model('weathered',s);
        const x=76+449*i;
        const shift=i%2?72:0;
        paper(x,293+shift,421,608,[-.035,.022,-.019,.037][i],()=>{
          c.drawImage(p,18,18,385,481);
          mono('0'+(i+1),41,25,571,'#8c3321');
          song(['摄影棚地台','摄影棚单体','模型工作台','模型盒同框'][i],44,393,570,ink,2,'right');
        });
      }
      song('同一种旧化涂装，换个地方拍。',48,75,1111,cream,2);
      mono('01  —  04',36,1843,1110,cream,3,'right');
    }
    line(0,0,1920,1200,grad(0,480,600,-222,[[0,'#ffffc400'],[.17,'#ffdc8312'],[.22,'#ffe1963b'],[.28,'#ffdc8300'],[.36,'#ffdc8300'],[.415,'#ffe59c35'],[.47,'#ffe08000'],[.54,'#ffdc8300'],[.60,'#ffe69026'],[.68,'#ffdc8300']]));
    // Fixed photographic grain on the proof board.
    const noise=document.createElement('canvas');noise.width=noise.height=512;
    const ctx=noise.getContext('2d'), px=ctx.createImageData(512,512);
    let seed=1936;
    for(let i=0;i<px.data.length;i+=4){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      px.data[i]=px.data[i+1]=px.data[i+2]=seed>>>24;px.data[i+3]=14;
    }
    ctx.putImageData(px,0,0);c.globalCompositeOperation='overlay';c.fillStyle=c.createPattern(noise,'repeat');c.fillRect(0,0,1920,1200);
  },{root,no,file:art[no-1]});
  return Buffer.from(await page.evaluate(()=>document.querySelector('canvas').toDataURL().split(',')[1]),'base64');
}
(async()=>{
  for(const dir of [out+'/PNG',out+'/WebP',scratch])await fs.mkdir(dir,{recursive:true});
  await fs.copyFile('展示素材/01-作品图集/看图.html',out+'/看图.html');
  const browser=await chromium.launch({channel:'chrome'});
  try{
    const page=await browser.newPage();
    await page.route('**/*', r=>{
      const u=new URL(r.request().url());
      if(u.origin!=='http://studio.test')return r.abort();
      if(u.pathname==='/')return r.fulfill({contentType:'text/html',body:'<!doctype html><body></body>'});
      const file=path.resolve('.'+decodeURIComponent(u.pathname));
      if(!file.startsWith(process.cwd()+path.sep))return r.abort();
      return r.fulfill({path:file});
    });
    for(const [i,title] of names.entries()){
      const no=i+1,name='0'+no+'-'+title;
      const input=[1,2,5,6].includes(no)?await board(page,no):art[i];
      const png=out+'/PNG/'+name+'.png';
      await sharp(input).resize(...box).removeAlpha().png().toFile(png);
      await sharp(png).webp({quality:91,effort:5}).toFile(out+'/WebP/'+name+'.webp');
      await sharp(png).resize(800).jpeg({quality:93}).toFile(scratch+'/'+no+'.jpg');
    }
    const tiles=[];
    for(const i of names.keys()){
      const w=i===0?1600:790;
      const left=i===0?20:20+((i-1)%2)*810;
      const top=i===0?20:1040+Math.floor((i-1)/2)*514;
      const input=await sharp(out+'/PNG/0'+(i+1)+'-'+names[i]+'.png').resize(w).png().toBuffer();
      tiles.push({input,left,top});
    }
    await sharp({create:{width:1640,height:2582,channels:3,background:'#efe7d8'}})
      .composite(tiles).jpeg({quality:94,chromaSubsampling:'4:4:4'}).toFile(out+'/图集总览.jpg');
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
