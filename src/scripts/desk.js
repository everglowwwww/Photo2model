'use strict';
/* Object positions are independent of the existing photo drag/drop workflow. */
(() => {
  const scene=document.querySelector('#scene'),reset=document.querySelector('#resetDesk');
  const objects=[['originals','.source-zone'],['prints','.collection-zone'],['printer','.machine-zone'],['ruler','#rulerTool'],['knife','#knifeTool']].map(([id,selector])=>({id,node:document.querySelector(selector),x:0,y:0}));
  const storageKey='p2m.desk.layout.v1',media=matchMedia('(max-width:760px),(max-width:1024px) and (orientation:portrait)'),reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  let layouts={};try{layouts=JSON.parse(localStorage.getItem(storageKey)||'{}')||{};}catch(_){}
  let mode=media.matches?'stacked':'wide',active=null,depth=12;
  const blocked=()=>Boolean(document.querySelector('dialog[open],.printer.is-printing'));
  const scale=()=>scene.getBoundingClientRect().width/scene.offsetWidth;
  function draw(object){object.node.style.translate=object.x+'px '+object.y+'px';}
  function bounds(object){const node=object.node,art=node.querySelector('.wallet,.printer')||node;return art.getBoundingClientRect();}
  function clamp(object){
    const s=scale(),area=scene.getBoundingClientRect(),box=bounds(object),margin=14*s,top=area.top+scene.offsetHeight*.10*s,bottom=area.top+scene.offsetHeight*.91*s;
    const dx=box.width>area.width-margin*2?area.left+margin-box.left:Math.max(area.left+margin-box.left,Math.min(0,area.right-margin-box.right));
    const dy=box.height>bottom-top?top-box.top:Math.max(top-box.top,Math.min(0,bottom-box.bottom));
    object.x+=dx/s;object.y+=dy/s;draw(object);
  }
  function save(){layouts[mode]=Object.fromEntries(objects.map(({id,x,y})=>[id,{x,y}]));try{localStorage.setItem(storageKey,JSON.stringify(layouts));}catch(_){} }
  function restore(){objects.forEach(object=>{const stored=layouts[mode]?.[object.id];object.x=Number.isFinite(stored?.x)?stored.x:0;object.y=Number.isFinite(stored?.y)?stored.y:0;draw(object);if(stored)clamp(object);});}
  function finish(cancel=false){
    if(!active)return;const current=active;active=null;
    if(cancel){current.object.x=current.x;current.object.y=current.y;draw(current.object);}else if(current.moved){current.suppress.until=Date.now()+400;save();}
    current.object.node.classList.remove('is-object-dragging');scene.classList.remove('is-arranging');
    if(current.object.node.hasPointerCapture(current.pointerId))current.object.node.releasePointerCapture(current.pointerId);
  }
  objects.forEach(object=>{
    const node=object.node,suppress={until:0};node.classList.add('movable-object');
    if(!node.hasAttribute('tabindex'))node.tabIndex=0;
    node.setAttribute('aria-description','拖动物件移动；聚焦物件后用方向键微调，Shift 加速。顶部“归位”恢复布局。');
    node.addEventListener('click',event=>{if(Date.now()<suppress.until){event.preventDefault();event.stopImmediatePropagation();}},true);
    node.addEventListener('pointerdown',event=>{
      if(event.button!==0||blocked()||event.target.closest('.photo-card,.physical-key,.readout-action,.print-actions,.source-page,.load-source,.upload-action,#closeSource'))return;
      active={object,startX:event.clientX,startY:event.clientY,x:object.x,y:object.y,pointerId:event.pointerId,moved:false,suppress};
    });
    document.addEventListener('pointermove',event=>{
      if(active?.object!==object||active.pointerId!==event.pointerId)return;
      if(!active.moved&&Math.hypot(event.clientX-active.startX,event.clientY-active.startY)<7)return;
      if(!active.moved){active.moved=true;node.setPointerCapture(event.pointerId);node.style.zIndex=String(++depth);node.classList.add('is-object-dragging');scene.classList.add('is-arranging');}
      event.preventDefault();const s=scale();object.x=active.x+(event.clientX-active.startX)/s;object.y=active.y+(event.clientY-active.startY)/s;draw(object);clamp(object);
    });
    node.addEventListener('pointerup',()=>{if(active?.object===object)finish();});
    node.addEventListener('pointercancel',()=>{if(active?.object===object)finish(true);});
    node.addEventListener('lostpointercapture',()=>{if(active?.object===object)finish(true);});
    node.addEventListener('keydown',event=>{
      if(event.target!==node||blocked()||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key))return;
      event.preventDefault();const step=event.shiftKey?20:5;object.x+=(event.key==='ArrowLeft'?-step:event.key==='ArrowRight'?step:0);object.y+=(event.key==='ArrowUp'?-step:event.key==='ArrowDown'?step:0);draw(object);clamp(object);save();
    });
  });
  document.addEventListener('pointerup',()=>finish());
  document.addEventListener('keydown',event=>{if(event.key==='Escape')finish(true);});
  reset.addEventListener('click',()=>{
    if(blocked())return;finish(true);
    objects.forEach(object=>{if(!reduced())object.node.classList.add('is-returning');object.x=object.y=0;object.node.style.removeProperty('z-index');draw(object);});
    layouts[mode]={};save();setTimeout(()=>objects.forEach(({node})=>node.classList.remove('is-returning')),460);
    reset.classList.add('is-resetting');setTimeout(()=>reset.classList.remove('is-resetting'),460);
  });
  function syncBusy(){reset.disabled=Boolean(document.querySelector('.printer.is-printing'));}
  new MutationObserver(syncBusy).observe(document.querySelector('#printer'),{attributes:true,attributeFilter:['class']});
  window.addEventListener('resize',()=>{const next=media.matches?'stacked':'wide';if(next!==mode){finish(true);mode=next;restore();}else if(!active)objects.forEach(clamp);},{passive:true});
  restore();syncBusy();
})();
