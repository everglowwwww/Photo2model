'use strict';
(() => {
  const $ = (selector, context = document) => context.querySelector(selector);
  const data = window.P2M_DATA;
  const state = { cases: [...data.cases], loaded: data.cases[0], finish:'weathered', presentation:'diorama', phase:'loaded', collection: data.initialCollection.map(item => ({...item})), current: null, sound:false, printNumber:4, viewed:null };
  const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const label = (items,id) => items.find(item => item.id === id)?.label || '';
  let audio, toastTimer, drag = null, dragClickSuppressedUntil = 0;
  const dialogs = [...document.querySelectorAll('dialog')];

  function setStatus(text) { $('#machineStatus').textContent = text; }
  function toast(text) { clearTimeout(toastTimer); const element=$('#toast'); element.textContent=text; element.hidden=false; toastTimer=setTimeout(()=>element.hidden=true,3800); }
  function openDialog(dialog) { if (!dialog.open) dialog.showModal(); }
  function tone(type='key') {
    if (!state.sound) return;
    try {
      audio ||= new (window.AudioContext || window.webkitAudioContext)();
      audio.resume();
      const oscillator=audio.createOscillator(), gain=audio.createGain(), t=audio.currentTime;
      oscillator.type=type==='print'?'sawtooth':'sine';
      oscillator.frequency.setValueAtTime(type==='print'?110:type==='done'?520:280,t);
      if(type==='done') oscillator.frequency.exponentialRampToValueAtTime(780,t+.12);
      gain.gain.setValueAtTime(.0001,t); gain.gain.exponentialRampToValueAtTime(type==='print'?.025:.05,t+.012);gain.gain.exponentialRampToValueAtTime(.0001,t+.16);
      oscillator.connect(gain).connect(audio.destination); oscillator.start(); oscillator.stop(t+.18);
    } catch (_) { /* Audio remains optional. */ }
  }
  function makePhoto({ image, title, caption='PHOTO2MODEL', serial='', className='', action }) {
    const node=document.createElement(action?'button':'div');
    if(action) {node.type='button';node.setAttribute('aria-label',title);node.addEventListener('click',event=>{if(Date.now()<dragClickSuppressedUntil){event.preventDefault();return;}action(event);});}
    node.className='photo-card '+className;
    const picture=new Image();picture.className='photograph';picture.src=image;picture.alt=title;picture.draggable=false;node.append(picture);
    const text=document.createElement('span');text.className='photo-caption';const left=document.createElement('span'),right=document.createElement('span');left.textContent=caption;right.textContent=serial;text.append(left,right);node.append(text);
    return node;
  }
  function renderSourcePhotos() {
    const holder=$('#sourcePhotos');holder.replaceChildren();
    state.cases.forEach(item=>{
      const photo=makePhoto({image:item.source,title:'取出原照：'+item.title,caption:'ORIGINAL',action:()=>loadPhoto(item)});
      photo.dataset.caseId=item.id;
      bindDrag(photo,{type:'source',item});holder.append(photo);
    });
  }
  function renderFeeder() {
    $('#feeder').replaceChildren(makePhoto({image:state.loaded.source,title:state.loaded.title,caption:'ORIGINAL'}));
  }
  function updateReadout() {$('#finishReadout').textContent=label(data.finishes,state.finish);$('#sceneReadout').textContent=label(data.presentations,state.presentation);}
  function fixture(item=state.loaded,finish=state.finish,presentation=state.presentation) {return item?.outputs?.[finish+':'+presentation] || null;}
  function availableOption(kind,id) {
    if(state.loaded?.custom) return true;
    if(kind==='finish') return Object.keys(state.loaded.outputs).some(key=>key.startsWith(id+':'));
    return Boolean(fixture(state.loaded,state.finish,id));
  }
  async function loadPhoto(item) {
    if(state.phase==='printing') {toast('正在出片，请稍等片刻。');return;}
    state.loaded=item;state.phase='loaded';
    if(!item.custom&&!fixture()) {state.finish='weathered';state.presentation='diorama';}
    updateReadout();renderFeeder();tone();
    setStatus(item.custom?'已放入「'+item.title+'」 · 本地预览':'已放入「'+item.title+'」 · 按红色键开始冲印');
    const photo=$('.photo-card',$('#feeder'));
    if(!reducedMotion()) await photo.animate([{transform:'translateY(-45px)',opacity:.25},{transform:'translateY(0)',opacity:1}],{duration:650,easing:'cubic-bezier(.2,.7,.2,1)'}).finished.catch(()=>{});
  }
  function showSettings(kind) {
    if(state.phase==='printing') return;
    const finishes=kind==='finish',items=finishes?data.finishes:data.presentations,current=finishes?state.finish:state.presentation;
    $('#settingsTitle').textContent=finishes?'选择制作状态':'选择呈现形式';
    $('#settingsDescription').textContent=finishes?'同一段旧时光，换一种模型表面。':'决定模型照片里的场景与陈列方式。';
    const list=$('#optionList');list.replaceChildren();list.setAttribute('role','radiogroup');list.setAttribute('aria-label',$('#settingsTitle').textContent);
    items.forEach((item,index)=>{
      const button=document.createElement('button');button.type='button';button.setAttribute('role','radio');button.setAttribute('aria-checked',String(current===item.id));
      button.disabled=!availableOption(kind,item.id);
      const number=document.createElement('span'),strong=document.createElement('strong'),small=document.createElement('small');number.textContent='0'+(index+1);strong.textContent=item.label;small.textContent=button.disabled?'此示例暂未收录该组合':item.description;button.append(number,strong,small);
      button.addEventListener('click',()=>{
        if(finishes) {state.finish=item.id;if(!state.loaded.custom&&!fixture())state.presentation='diorama';} else state.presentation=item.id;
        updateReadout();tone();$('#settingsDialog').close();setStatus(label(data.finishes,state.finish)+' · '+label(data.presentations,state.presentation)+' · 按红色键冲印');
      });list.append(button);
    });
    const enabled=[...list.querySelectorAll('button:not(:disabled)')];
    const selected=enabled.find(button=>button.getAttribute('aria-checked')==='true')||enabled[0];
    enabled.forEach(button=>{button.tabIndex=button===selected?0:-1;});
    list.onkeydown=event=>{
      if(!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
      event.preventDefault();const index=enabled.indexOf(document.activeElement);
      const next=event.key==='Home'?0:event.key==='End'?enabled.length-1:(index+(['ArrowUp','ArrowLeft'].includes(event.key)?-1:1)+enabled.length)%enabled.length;
      enabled.forEach((button,i)=>button.tabIndex=i===next?0:-1);enabled[next]?.focus();
    };
    openDialog($('#settingsDialog'));
  }
  function renderOutput(record) {
    const holder=$('#printOutlet');holder.replaceChildren();
    if(!record) {$('#takePrint').hidden=true;return null;}
    const card=makePhoto({image:record.image,title:'拿起模型照片：'+record.title,caption:record.sample?'PHOTO2MODEL / SAMPLE':'PHOTO2MODEL / '+String(record.number).padStart(3,'0'),action:()=>showPrint(record)});
    bindDrag(card,{type:'output',item:record});holder.append(card);$('#takePrint').hidden=false;return card;
  }
  async function runPrint() {
    if(state.phase==='printing') return;
    if(state.loaded.custom) {toast('上传照片已留在本机。本 Demo 不实时生成，请选一张原有示例体验出片。');return;}
    const image=fixture();if(!image) {toast('此组合还没有演示样张，请换一个效果。');return;}
    state.phase='printing';$('#printer').classList.add('is-printing');$('#printKey').disabled=true;$('#takePrint').hidden=true;setStatus('正在冲印，微缩世界即将出片…');
    renderFeeder();const inputPaper=$('#feeder .photo-card');
    if(reducedMotion())inputPaper.style.transform='translateY(110px)';
    else inputPaper.animate([{transform:'translateY(0)'},{transform:'translateY(110px)'}],{duration:1200,easing:'ease-in',fill:'forwards'});
    const record={id:'print-'+Date.now(),title:state.loaded.title,source:state.loaded.source,image,caseId:state.loaded.id,finish:state.finish,presentation:state.presentation,number:state.printNumber++,sample:false};
    state.current=record;const card=renderOutput(record);card.style.pointerEvents='none';$('#takePrint').hidden=true;
    const duration=reducedMotion()?80:2600;const pulses=setInterval(()=>tone('print'),280);tone('print');
    try {
      const animation=card.animate([{transform:'translateY(-102%)'},{transform:'translateY(-82%)',offset:.15},{transform:'translateY(-60%)',offset:.34},{transform:'translateY(-39%)',offset:.56},{transform:'translateY(-19%)',offset:.78},{transform:'translateY(0)'}],{duration,easing:'linear',fill:'both'});
      await animation.finished;animation.cancel();
    } finally {clearInterval(pulses);$('#printer').classList.remove('is-printing');$('#printKey').disabled=false;card.style.pointerEvents='';$('#takePrint').hidden=false;state.phase='ready';setStatus('出片完成 · 拿起查看，或拖进右侧收藏');tone('done');}
  }
  function renderCollection() {
    const holder=$('#collectionPhotos');holder.replaceChildren();
    state.collection.slice(-3).forEach(item=>holder.append(makePhoto({image:item.image,title:'查看收藏：'+item.title,caption:'PHOTO2MODEL',serial:item.sample?'SAMPLE':String(item.number).padStart(3,'0'),action:()=>showPrint(item)})));
    $('#collectionCount').textContent='收藏 · '+String(state.collection.length).padStart(2,'0');
  }
  function collect(record) {
    if(state.collection.some(item=>item.id===record.id)) {toast('这张照片已经在收藏里了。');return;}
    state.collection.push(record);renderCollection();tone('done');toast('「'+record.title+'」已收进右侧收藏。');
    if($('#viewerDialog').open)updateCollectButton(record);
    $('#collectionWallet').animate([{transform:'translateY(0)'},{transform:'translateY(-7px)'},{transform:'translateY(0)'}],{duration:reducedMotion()?1:480});
  }
  function updateCollectButton(record) {const saved=state.collection.some(item=>item.id===record.id);$('#collectButton').textContent=saved?'已在收藏中':'收进收藏';$('#collectButton').disabled=saved;}
  function showPrint(record) {
    if(state.phase==='printing')return;
    state.viewed=record;$('#viewerTitle').textContent=record.title;
    $('#viewerMeta').textContent=label(data.finishes,record.finish)+' / '+label(data.presentations,record.presentation)+(record.sample?' · 档案样张':' · 第 '+String(record.number).padStart(3,'0')+' 张成片');
    const comparison=$('#comparison');comparison.replaceChildren();comparison.classList.toggle('single',!record.source);
    const images=record.source?[{src:record.source,title:'原始照片',en:'ORIGINAL'},{src:record.image,title:'微缩模型照片',en:'MODEL PRINT'}]:[{src:record.image,title:'微缩模型照片',en:'ARCHIVE SAMPLE'}];
    images.forEach(item=>{const figure=document.createElement('figure'),picture=new Image(),caption=document.createElement('figcaption'),name=document.createElement('b'),kind=document.createElement('span');picture.className='viewer-image';picture.src=item.src;picture.alt=item.title+'：'+record.title;name.textContent=item.title;kind.textContent=item.en;caption.append(name,kind);figure.append(picture,caption);comparison.append(figure);});
    $('#viewerNote').textContent=record.source?'预制艺术样张 · 色彩与模型细节包含艺术推测，不代表历史或几何复原。':'档案演示样张 · 未关联原照，展示模型摄影的视觉效果。';
    updateCollectButton(record);$('#instructionButton').hidden=!record.source;openDialog($('#viewerDialog'));
  }
  function showArchive() {
    const grid=$('#archiveGrid');grid.replaceChildren();
    state.collection.slice().reverse().forEach(record=>{const article=document.createElement('article'),card=makePhoto({image:record.image,title:'打开收藏：'+record.title,caption:'PHOTO2MODEL',serial:record.sample?'SAMPLE':String(record.number).padStart(3,'0'),action:()=>{$('#archiveDialog').close();showPrint(record);}}),caption=document.createElement('span');caption.className='archive-caption';caption.textContent=record.title+' · '+label(data.finishes,record.finish);article.append(card,caption);grid.append(article);});openDialog($('#archiveDialog'));
  }
  function creativeBrief(record) {
    return '使用 $photo2model，将随附原照转换为具有实体质感的微缩模型摄影。\n\n制作状态：'+label(data.finishes,record.finish)+'。\n呈现形式：'+label(data.presentations,record.presentation)+'。\n\n先检查原照，保留有图像依据的主体数量、轮廓、朝向、姿态、结构损伤与相互关系。重要主体如被画框裁切，先确认保留、近似补全或舍弃，再生成；不要自动删改。\n保持原照相对机位的高度、俯仰和观察方向，主体、地景和支撑底座共享同一视点。如有专用底座，外轮廓完整入镜并留白，不为露出顶面而抬高机位。\n制作状态控制模型表面，呈现形式控制周围环境。颜色与无法辨认的细节属于艺术推测，不宣称历史或几何复原。\n输出一张模型照片，生成后分别检查主体关系、模型质感、底座完整性与视点一致性。';
  }
  function bindDrag(node,payload) {
    node.addEventListener('pointerdown',event=>{
      if(event.button!==0||state.phase==='printing')return;
      const box=node.getBoundingClientRect();drag={node,payload,startX:event.clientX,startY:event.clientY,box,ghost:null,moved:false,pointerId:event.pointerId};node.setPointerCapture(event.pointerId);
    });
    node.addEventListener('pointermove',event=>{
      if(!drag||drag.node!==node||drag.pointerId!==event.pointerId)return;
      const distance=Math.hypot(event.clientX-drag.startX,event.clientY-drag.startY);
      if(!drag.moved&&distance<7)return;
      if(!drag.moved){drag.moved=true;const ghost=node.cloneNode(true);ghost.classList.add('dragging-photo');ghost.removeAttribute('id');ghost.removeAttribute('aria-label');ghost.setAttribute('aria-hidden','true');ghost.tabIndex=-1;ghost.style.width=drag.box.width+'px';ghost.style.height=drag.box.height+'px';document.body.append(ghost);drag.ghost=ghost;node.style.opacity='.4';tone();}
      drag.ghost.style.left=(event.clientX-(drag.startX-drag.box.left))+'px';drag.ghost.style.top=(event.clientY-(drag.startY-drag.box.top))+'px';
      const target=drag.payload.type==='source'?$('#printer'):$('#collectionZone');const targetBox=target.getBoundingClientRect();const inside=event.clientX>=targetBox.left&&event.clientX<=targetBox.right&&event.clientY>=targetBox.top-50&&event.clientY<=targetBox.bottom;target.classList.toggle('is-drop-target',inside);
    });
    const end=event=>{
      if(!drag||drag.node!==node||drag.pointerId!==event.pointerId)return;
      const current=drag;drag=null;node.style.opacity='';current.ghost?.remove();
      const target=current.payload.type==='source'?$('#printer'):$('#collectionZone'),hit=target.classList.contains('is-drop-target');target.classList.remove('is-drop-target');
      if(current.moved){dragClickSuppressedUntil=Date.now()+450;event.preventDefault();if(hit){if(current.payload.type==='source')loadPhoto(current.payload.item);else collect(current.payload.item);}else if(current.payload.type==='source')toast('将照片拖到中间的打印机，或直接点击照片。');}
    };
    node.addEventListener('pointerup',end);node.addEventListener('pointercancel',event=>{if(drag?.node===node){drag.ghost?.remove();node.style.opacity='';drag=null;$('#printer').classList.remove('is-drop-target');$('#collectionZone').classList.remove('is-drop-target');}});
  }
  function fitScene() {if(innerWidth>760)document.documentElement.style.setProperty('--scale',Math.min(innerWidth/1440,innerHeight/900));}

  $('#stateKey').addEventListener('click',()=>showSettings('finish'));$('#sceneKey').addEventListener('click',()=>showSettings('presentation'));$('#printKey').addEventListener('click',runPrint);
  $('#feedTarget').addEventListener('click',()=>loadPhoto(state.loaded));$('#takePrint').addEventListener('click',()=>state.current&&showPrint(state.current));
  $('#uploadButton').addEventListener('click',()=>{if(state.phase==='printing'){toast('请等当前照片打印完成。');return;}$('#photoInput').click();});
  $('#photoInput').addEventListener('change',async event=>{
    const file=event.target.files[0];event.target.value='';if(!file)return;
    if(!/^image\/(jpeg|png|webp|gif|avif)$/.test(file.type)){toast('请选择 JPG、PNG、WebP、GIF 或 AVIF 图片。');return;}
    if(file.size>20*1024*1024){toast('照片请控制在 20 MB 以内。');return;}
    const url=URL.createObjectURL(file),probe=new Image();probe.src=url;
    try {await probe.decode();}catch(_){URL.revokeObjectURL(url);toast('这张图片暂时无法打开，请换一种图片格式。');return;}
    const old=state.cases.find(item=>item.custom);if(old){state.cases=state.cases.filter(item=>!item.custom);URL.revokeObjectURL(old.source);}
    const item={id:'local-'+Date.now(),title:file.name.replace(/\.[^.]+$/,''),source:url,outputs:{},custom:true};state.cases.push(item);renderSourcePhotos();await loadPhoto(item);toast('照片只在本机预览；离线 Demo 的出片使用原有示例。');
  });
  $('#collectionButton').addEventListener('click',showArchive);$('#collectButton').addEventListener('click',()=>state.viewed&&collect(state.viewed));$('#viewerClose').addEventListener('click',()=>$('#viewerDialog').close());
  $('#aboutButton').addEventListener('click',()=>openDialog($('#aboutDialog')));$('#demoNote').addEventListener('click',()=>openDialog($('#aboutDialog')));
  $('#soundButton').addEventListener('click',()=>{state.sound=!state.sound;$('#soundButton').setAttribute('aria-pressed',String(state.sound));$('#soundButton b').textContent=state.sound?'开':'关';tone();});
  $('#downloadButton').addEventListener('click',()=>{if(!state.viewed)return;const link=document.createElement('a');link.href=state.viewed.image;link.download='Photo2Model-'+state.viewed.title+'-'+state.viewed.finish+'.png';document.body.append(link);link.click();link.remove();toast('已准备保存这张模型照片。');});
  $('#instructionButton').addEventListener('click',()=>{if(!state.viewed)return;$('#instructionText').value=creativeBrief(state.viewed);openDialog($('#instructionDialog'));});
  $('#copyInstruction').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#instructionText').value);toast('创作指令已复制。');}catch(_){$('#instructionText').focus();$('#instructionText').select();toast('已选中指令，可按 Command/Ctrl + C 复制。');}});
  dialogs.forEach(dialog=>dialog.addEventListener('click',event=>{if(event.target===dialog){const box=dialog.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dialog.close();}}));
  window.addEventListener('resize',fitScene,{passive:true});fitScene();renderSourcePhotos();renderFeeder();renderCollection();updateReadout();
  state.current={...state.collection[1]};renderOutput(state.current);setStatus('已放入「街角遗迹」 · 试试红色打印键');
})();
