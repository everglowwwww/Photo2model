// Run at repository root. Standalone boards, no changes to the product or published gallery.
const {chromium}=require('playwright');
const sharp=require('sharp');
const fs=require('node:fs/promises');
const path=require('node:path');
const out='output/静态图集/方向A-v1';
const key='output/关键画面/方向A-v1';
const plates=out+'/制作底图';
const names=['一张相纸','纽约原照','冲印工作台','从木轮到素组','四种涂装','相纸出片','拿在手里'];
const art=[key+'/01-一张相纸.png',plates+'/02-档案夹.png',plates+'/03-工作台.png',key+'/02-车轮转场.png',null,key+'/03-打印机出片.png',plates+'/07-成片.png'];
const box=[1920,1200];
const scratch='.local/gallery-a';
async function board(page,no) {
  const root='http://studio.test/';
  await page.goto(root);
  await page.evaluate(async ({root,no,file})=>{
    const canvas=document.createElement('canvas');
    canvas.width=3840;canvas.height=2400;
    document.body.replaceChildren(canvas);
    const c=canvas.getContext('2d');
    c.imageSmoothingQuality='high';
    const img=async src=>{const x=new Image(); x.src=root+src; await x.decode(); return x};
    const title=(text,font,x,y,color,tracking=0,align='left')=>{
      c.font=font;c.textAlign=align;c.fillStyle=color;c.letterSpacing=tracking+'px';c.fillText(text,x,y)
    };
    function grad(x,y,u,v,colors) {
      const g=c.createLinearGradient(x,y,u,v);
      for(const [f,col] of colors) g.addColorStop(f,col);
      return g;
    }
    if(no===2||no===3){
      const base=await img(file);
      c.scale(canvas.width/base.width,canvas.height/base.height);
      c.drawImage(base,0,0);
      const photo=await img('library/hotdog/original/hotdog-original.jpg');
      if(no===2){
        // Four corners of the archive mount define the print plane.
        const [ax,ay,bx,by,cx,cy,dx,dy]=[198.6,113.5,764.3,80.2,806.6,783.8,234.5,812.6];
        c.beginPath();
        c.moveTo(ax,ay); c.lineTo(bx,by); c.lineTo(cx,cy); c.lineTo(dx,dy);
        c.closePath();c.clip();
        c.save();
        c.transform(1,-.055,.056,1,ax-5,ay-5);
        c.drawImage(photo,0,0,581,716);
        c.restore();
        c.fillStyle=grad(180,240,715,100,[[0,'#ffdf9f13'],[.18,'#fff4d01f'],[.38,'#ffe9c004'],[1,'#5329050e']]);
        c.fillRect(0,0,900,900);
      }else{
        c.drawImage(photo,199,315.7,104,127);
        // Calibrated steel rule, 30 major divisions and ten ticks per interval.
        c.save(); c.beginPath();c.roundRect(131,105.7,881,36.2,10);c.clip();
        c.fillStyle=grad(131,0,1010,0,[[0,'#f9d99a'],[.19,'#bc9a76'],[.30,'#efc993'],[.41,'#b09172'],[.52,'#fde0ae'],[.66,'#bf9e7b'],[1,'#977451']]);
        c.fillRect(130,105,887,37);
        c.fillStyle=grad(0,105,0,142,[[0,'#ffffff80'],[.10,'#fffbdd18'],[.55,'#fff9da25'],[.94,'#4b36241a'],[1,'#fff1d699']]);c.fillRect(130,105,887,37);
        for(let i=0;i<=300;i++){
          const x=148+i*2.745;
          c.fillStyle='#352516'; c.fillRect(x,141.4,i%10===0?1:.6,i%10===0?-12:i%5===0?-8:-5);
          if(i%10===0) title(String(i/10),'bold 12.5px Arial',x,125.4,'#231914',0,'center');
        }
        c.beginPath();c.arc(996,123.8,8,0,Math.PI*2);c.fillStyle='#0c2111';c.fill();c.strokeStyle='#ffeac0';c.lineWidth=1;c.stroke();
        c.restore();
      }
      return;
    }
    // One exposure per state, all from matching adopted scene files.
    const finishes=['bare','primed','painted','weathered'];
    const photos=await Promise.all(finishes.map(name=>img('library/hotdog/outputs/'+name+'-diorama-v1.png')));
    const stock=await img('assets/objects/photo-paper.png');
    c.scale(2,2);
    c.fillStyle=grad(80,60,1780,1120,[[0,'#1b4935'],[.58,'#082b20'],[1,'#041d14']]);
    c.fillRect(0,0,1920,1200);
    for(let i=0;i<50;i++){
      c.fillStyle=i%5?'#c5daac1b':'#e1d99c26';
      c.fillRect(18+42*i,0,1.35,1200);c.fillRect(0,13+42*i,1920,1.35)
    }
    const ivory='#ffeac4';
    title('Finishes','bold 181px Baskerville, serif',62,195,ivory,-9);
    title('四种涂装','600 61px Songti SC, serif',1843,139,ivory,7,'right');
    title('PHOTO2MODEL   /   NYC   1936','bold 25px Courier New',1843,193,ivory,4,'right');
    c.fillStyle=ivory;c.fillRect(75,242,1770,2);
    for(let i=0;i<4;i++){
      const x=75+i*449, w=423, h=805;
      c.save(); c.translate(x+w/2,695+[1,4,0,2][i]); c.rotate([-.017,.007,-.008,.018][i]); c.translate(-w/2,-h/2);
      c.shadowColor='#000b';c.shadowOffsetY=24;c.shadowOffsetX=14;c.shadowBlur=29;
      c.beginPath();c.roundRect(0,0,w,h,5);c.fillStyle='#b3a078';c.fill();
      c.shadowColor='transparent';c.clip();
      c.drawImage(stock,230,93,550,875,0,0,w,h);
      c.fillStyle=grad(5,0,295,805,[[0,'#fff1caa1'],[.83,'#fff2d177'],[1,'#ecba6e3b']]); c.fillRect(0,0,w,h);
      const p=photos[i], W=w-36,H=666;
      c.drawImage(p,14,90,W/H*1210,1210,18,18,W,H);
      c.fillStyle='#6e371509';c.fillRect(18,18,W,H);
      title('0'+(i+1),'bold 41px Courier New',28,763,'#8c3321',-1);
      title(['素组','底漆','上色','旧化'][i],'600 44px Songti SC',99,762,'#261b10',2);
      title(['BARE','PRIMER','PAINTED','WEATHERED'][i],'bold 28px Courier New',394,760,'#31271b',.5,'right');
      c.restore();
    }
    c.fillStyle=grad(0,480,600,-222,[[0,'#ffffc400'],[.17,'#ffdc8312'],[.22,'#ffe1963b'],[.28,'#ffdc8300'],[.36,'#ffdc8300'],[.415,'#ffe59c35'],[.47,'#ffe08000'],[.54,'#ffdc8300'],[.60,'#ffe69026'],[.68,'#ffdc8300']]);
    c.fillRect(0,0,1920,1200);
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
  const namesJS='const names='+JSON.stringify(names);
  const viewer=await fs.readFile('output/静态图集/模型涂装-v2/看图.html','utf8');
  await fs.writeFile(out+'/看图.html',viewer.replace(/const names=\[.*\]/,namesJS).replace('用照片，玩模型。 · Photo2Model','一张相纸 · Photo2Model'));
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
      const input=[2,3,5].includes(no)?await board(page,no):art[i];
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
