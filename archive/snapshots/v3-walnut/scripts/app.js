'use strict';
(() => {
  const $ = (selector, context = document) => context.querySelector(selector);
  const data = window.P2M_DATA;
  const state = { cases: [...data.cases], loaded: data.cases[0], finish:'weathered', presentation:'diorama', phase:'idle', collection: data.initialCollection.map(item => ({...item})), current: null, sound:false, printNumber:4, viewed:null };
  const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const label = (items,id) => items.find(item => item.id === id)?.label || '';
  let audio, toastTimer, autoArchiveTimer, drag = null, dragClickSuppressedUntil = 0;
  const busy = () => ['feeding','printing','collecting'].includes(state.phase);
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
  function toggleSource(open) {
    if(busy()) return;
    const button=$('#sourceButton'),drawer=$('#sourceDrawer');
    button.setAttribute('aria-expanded',String(open));drawer.hidden=!open;
    $('#sourceWallet').classList.toggle('is-open',open);
    if(open) {tone();requestAnimationFrame(()=>$('.photo-card',drawer)?.focus({preventScroll:true}));}
  }
  function renderSourcePhotos() {
    const holder=$('#sourcePhotos');holder.replaceChildren();$('#sourceCount').textContent=String(state.cases.length).padStart(2,'0');
    state.cases.forEach(item=>{
      const photo=makePhoto({image:item.source,title:'取出原照：'+item.title,caption:item.title,serial:'原照',action:()=>loadPhoto(item)});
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
    if(busy()) {toast('正在冲印，请稍等片刻。');return;}
    state.loaded=item;state.phase='loaded';
    if(!item.custom&&!fixture()) {state.finish='weathered';state.presentation='diorama';}
    updateReadout();toggleSource(false);clearTimeout(toastTimer);$('#toast').hidden=true;tone();
    $('#sourceHint').textContent='已选「'+item.title+'」 · 点开可更换';
    setStatus(item.custom?'已选「'+item.title+'」 · 本地预览':'已选「'+item.title+'」 · 按红色键开始冲印');
    $('#sourceButton').focus({preventScroll:true});
    if(item.custom) showLocalPreview(item);
  }
  function showLocalPreview(item) {
    const dialog=$('#localDialog');$('#localPreview').src=item.source;$('#localTitle').textContent=item.title;openDialog(dialog);
  }
  function showSettings(kind) {
    if(busy()) return;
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
    $('#printActions').hidden=!record;if(!record) {return null;}
    const card=makePhoto({image:record.image,title:'拿起模型照片：'+record.title,caption:record.sample?'PHOTO2MODEL / SAMPLE':'PHOTO2MODEL / '+String(record.number).padStart(3,'0'),action:()=>showPrint(record)});
    bindDrag(card,{type:'output',item:record});holder.append(card);return card;
  }
  async function motion(node,frames,options) {
    if(!node||reducedMotion()) return;
    const animation=node.animate(frames,options);
    await animation.finished.catch(()=>{});animation.cancel();
  }
  async function runPrint() {
    if(busy()) return;
    if(state.phase==='idle') {toggleSource(true);toast('先从左侧照片夹挑选一张原照。');return;}
    if(state.loaded.custom) {toast('上传照片已留在本机。本 Demo 不实时生成，请选一张原有示例体验出片。');return;}
    const image=fixture();if(!image) {toast('此组合还没有演示样张，请换一个效果。');return;}
    if(state.current&&!state.collection.some(item=>item.id===state.current.id)) await collect(state.current);
    clearTimeout(autoArchiveTimer);toggleSource(false);state.phase='feeding';
    $('#scene').classList.add('has-paper','is-feeding');$('#printer').classList.add('is-printing');$('#printKey').disabled=true;$('#printActions').hidden=true;
    setStatus('原照送入中…');renderFeeder();const inputPaper=$('#feeder .photo-card');
    const record={id:'print-'+Date.now(),title:state.loaded.title,source:state.loaded.source,image,caseId:state.loaded.id,finish:state.finish,presentation:state.presentation,number:state.printNumber++,sample:false};
    const pulses=setInterval(()=>tone('print'),300);tone('print');
    try {
      await motion(inputPaper,[{transform:'translateY(-105%)',opacity:0},{transform:'translateY(-30%)',opacity:1,offset:.3},{transform:'translateY(110%)',opacity:1}],{duration:1800,easing:'ease-in-out'});
      $('#feeder').replaceChildren();$('#scene').classList.remove('is-feeding');state.phase='printing';setStatus('正在冲印 · '+record.title);
      state.current=record;const card=renderOutput(record);card.style.pointerEvents='none';$('#printActions').hidden=true;
      await motion(card,[{transform:'translateY(-103%)'},{transform:'translateY(-76%)',offset:.2},{transform:'translateY(-50%)',offset:.45},{transform:'translateY(-25%)',offset:.7},{transform:'translateY(0)'}],{duration:2400,easing:'linear'});
      card.style.pointerEvents='';state.phase='ready';$('#printActions').hidden=false;
      setStatus('出片完成 · 拿起查看，或稍后自动归档');tone('done');
      autoArchiveTimer=setTimeout(()=>collect(record),reducedMotion()?600:3800);
    } finally {
      clearInterval(pulses);$('#printer').classList.remove('is-printing');$('#printKey').disabled=false;
    }
  }
  function renderCollection() {
    $('#collectionCount').textContent='收藏 · '+String(state.collection.length).padStart(2,'0');
  }
  async function collect(record) {
    if(state.collection.some(item=>item.id===record.id)) {return;}
    clearTimeout(autoArchiveTimer);state.collection.push(record);renderCollection();tone('done');
    if($('#viewerDialog').open)updateCollectButton(record);
    const card=$('#printOutlet .photo-card');
    if(state.current?.id===record.id) {
      state.phase='collecting';$('#printActions').hidden=true;setStatus('将成片收进右侧照片夹…');
      if(card&&!reducedMotion()) {
        const box=card.getBoundingClientRect(),target=$('#collectionButton').getBoundingClientRect();
        const ghost=card.cloneNode(true);ghost.classList.add('archiving-photo');ghost.style.cssText='position:fixed;left:'+box.left+'px;top:'+box.top+'px;width:'+box.width+'px;height:'+box.height+'px;z-index:90;pointer-events:none;';ghost.setAttribute('aria-hidden','true');document.body.append(ghost);card.style.visibility='hidden';
        await motion(ghost,[{transform:'translate(0,0) rotate(0deg)',opacity:1},{transform:'translate('+(target.left+target.width*.2-box.left)+'px,'+(target.top+target.height*.2-box.top)+'px) rotate(7deg) scale(.5)',opacity:0}],{duration:650,easing:'cubic-bezier(.3,0,.3,1)'});ghost.remove();
      }
      renderOutput(null);$('#scene').classList.remove('has-paper');state.current=null;state.phase='loaded';
      setStatus('已归档「'+record.title+'」 · 可从右侧照片夹查看');
    }
    $('#collectionWallet').classList.add('is-receiving');setTimeout(()=>$('#collectionWallet').classList.remove('is-receiving'),650);
    $('#collectionHint').textContent='已收好 · '+String(state.collection.length).padStart(2,'0')+' 张模型照片';
  }
  function updateCollectButton(record) {const saved=state.collection.some(item=>item.id===record.id);$('#collectButton').textContent=saved?'已在收藏中':'收进收藏';$('#collectButton').disabled=saved;}
  function showPrint(record) {
    if(busy())return;
    if(state.current?.id===record.id) collect(record);
    toggleSource(false);
    state.viewed=record;$('#viewerTitle').textContent=record.title;
    $('#viewerMeta').textContent=label(data.finishes,record.finish)+' / '+label(data.presentations,record.presentation)+(record.sample?' · 档案样张':' · 第 '+String(record.number).padStart(3,'0')+' 张成片');
    const comparison=$('#comparison');comparison.replaceChildren();comparison.classList.toggle('single',!record.source);
    const images=record.source?[{src:record.source,title:'原始照片',en:'ORIGINAL'},{src:record.image,title:'微缩模型照片',en:'MODEL PRINT'}]:[{src:record.image,title:'微缩模型照片',en:'ARCHIVE SAMPLE'}];
    images.forEach(item=>{const figure=document.createElement('figure'),picture=new Image(),caption=document.createElement('figcaption'),name=document.createElement('b'),kind=document.createElement('span');picture.className='viewer-image';picture.src=item.src;picture.alt=item.title+'：'+record.title;name.textContent=item.title;kind.textContent=item.en;caption.append(name,kind);figure.append(picture,caption);comparison.append(figure);});
    $('#viewerNote').textContent=record.source?'预制艺术样张 · 色彩与模型细节包含艺术推测，不代表历史或几何复原。':'档案演示样张 · 未关联原照，展示模型摄影的视觉效果。';
    updateCollectButton(record);$('#instructionButton').hidden=!record.source;openDialog($('#viewerDialog'));
  }
  function showArchive() {
    if(busy())return;toggleSource(false);$('#collectionWallet').classList.add('is-open');
    const grid=$('#archiveGrid');grid.replaceChildren();
    state.collection.slice().reverse().forEach(record=>{const article=document.createElement('article'),card=makePhoto({image:record.image,title:'打开收藏：'+record.title,caption:'PHOTO2MODEL',serial:record.sample?'SAMPLE':String(record.number).padStart(3,'0'),action:()=>{$('#archiveDialog').close();showPrint(record);}}),caption=document.createElement('span');caption.className='archive-caption';caption.textContent=record.title+' · '+label(data.finishes,record.finish);article.append(card,caption);grid.append(article);});openDialog($('#archiveDialog'));
  }
  function creativeBrief(record) {
    return '使用 $photo2model，将随附原照转换为具有实体质感的微缩模型摄影。\n\n制作状态：'+label(data.finishes,record.finish)+'。\n呈现形式：'+label(data.presentations,record.presentation)+'。\n\n先检查原照，保留有图像依据的主体数量、轮廓、朝向、姿态、结构损伤与相互关系。重要主体如被画框裁切，先确认保留、近似补全或舍弃，再生成；不要自动删改。\n保持原照相对机位的高度、俯仰和观察方向，主体、地景和支撑底座共享同一视点。如有专用底座，外轮廓完整入镜并留白，不为露出顶面而抬高机位。\n制作状态控制模型表面，呈现形式控制周围环境。颜色与无法辨认的细节属于艺术推测，不宣称历史或几何复原。\n输出一张模型照片，生成后分别检查主体关系、模型质感、底座完整性与视点一致性。';
  }
  function bindDrag(node,payload) {
    node.addEventListener('pointerdown',event=>{
      if(event.button!==0||busy())return;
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

  $('#mobileState').addEventListener('click',()=>showSettings('finish'));$('#mobileScene').addEventListener('click',()=>showSettings('presentation'));$('#mobilePrint').addEventListener('click',runPrint);
  $('#stateKey').addEventListener('click',()=>showSettings('finish'));$('#sceneKey').addEventListener('click',()=>showSettings('presentation'));$('#printKey').addEventListener('click',runPrint);
  $('#feedTarget').addEventListener('click',()=>toggleSource(true));$('#storePrint').addEventListener('click',()=>state.current&&collect(state.current));
  $('#sourceButton').addEventListener('click',()=>toggleSource($('#sourceDrawer').hidden));$('#closeSource').addEventListener('click',()=>{toggleSource(false);$('#sourceButton').focus();});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!$('#sourceDrawer').hidden){toggleSource(false);$('#sourceButton').focus();}});
  document.addEventListener('pointerdown',event=>{if(!drag&&!$('#sourceDrawer').hidden&&!$('#sourceWallet').contains(event.target))toggleSource(false);});
  $('#archiveDialog').addEventListener('close',()=>$('#collectionWallet').classList.remove('is-open'));
  $('#takePrint').addEventListener('click',()=>state.current&&showPrint(state.current));
  $('#uploadButton').addEventListener('click',()=>{if(busy()){toast('请等当前照片打印完成。');return;}$('#photoInput').click();});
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
  window.addEventListener('resize',fitScene,{passive:true});fitScene();renderSourcePhotos();renderCollection();updateReadout();
  renderOutput(null);setStatus('打开左侧照片夹，开始一张旧影像的新旅程');
})();
