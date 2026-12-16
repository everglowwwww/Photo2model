'use strict';
(() => {
  const $=(selector,context=document)=>context.querySelector(selector);
  const data=window.P2M_DATA,core=window.P2M_CORE,store=window.P2M_STORE;
  const library=window.P2M_LIBRARY||{cases:[],prints:[]};
  if(library.cases.length)data.cases=library.cases;
  const state={cases:[...data.cases],loaded:data.cases[0],finish:'weathered',presentation:'diorama',phase:'idle',collection:data.initialCollection.map(item=>({...item,preview:true})),tasks:[],current:null,viewed:null,sound:false,printNumber:4,job:null,reviewing:null,importing:null};
  const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  const label=(items,id)=>items.find(item=>item.id===id)?.label||'';
  const labels=job=>({finish:label(data.finishes,job.finish),presentation:label(data.presentations,job.presentation)});
  const uid=prefix=>prefix+'-'+(crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random().toString(16).slice(2));
  const busy=()=>['feeding','printing','collecting'].includes(state.phase);
  const urls=new Map(),collecting=new Map();
  let audio,toastTimer,autoArchiveTimer,drag=null,dragClickSuppressedUntil=0;
  const on=(id,event,fn)=>$(id).addEventListener(event,e=>{try{Promise.resolve(fn(e)).catch(error=>toast(error.message||'操作未完成，请重试。'));}catch(error){toast(error.message||'操作未完成，请重试。');}});
  function setStatus(text){$('#machineStatus').textContent=text;}
  function toast(text){clearTimeout(toastTimer);$('#toast').textContent=text;$('#toast').hidden=false;toastTimer=setTimeout(()=>$('#toast').hidden=true,4200);}
  function openDialog(dialog){if(!dialog.open)dialog.showModal();}
  function closeDialog(id){if($(id).open)$(id).close();}
  function imageUrl(key,blob){if(!urls.has(key))urls.set(key,URL.createObjectURL(blob));return urls.get(key);}
  function sourceFor(id){return state.cases.find(item=>item.id===id);}
  function taskFor(id){return state.tasks.find(item=>item.id===id);}
  function candidateFor(task){return task?.versions?.find(v=>v.id===task.currentVersionId)||task?.versions?.at(-1);}
  function remember(){try{localStorage.setItem('p2m.workbench.v1',JSON.stringify({sourceId:state.phase==='idle'?null:state.loaded.id,finish:state.finish,presentation:state.presentation,sound:state.sound}));}catch(_){/* Photo and task persistence uses IndexedDB. */}}
  async function saveTask(task){await store.put('tasks',task);const index=state.tasks.findIndex(item=>item.id===task.id);if(index<0)state.tasks.unshift(task);else state.tasks[index]=task;renderCollection();return task;}
  const extension=blob=>({'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/gif':'gif','image/avif':'avif'}[blob?.type]||'png');
  function cleanTask(task){return {...task,versions:(task.versions||[]).map(({blob,...version})=>({...version,mime:blob?.type||''}))};}
  function download(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);}
  function downloadImage(src,name){const a=document.createElement('a');a.href=src;a.download=name;document.body.append(a);a.click();a.remove();}
  async function copyText(text){try{await navigator.clipboard.writeText(text);toast('指令已复制。');}catch(_){$('#instructionText').value=text;openDialog($('#instructionDialog'));$('#instructionText').focus();$('#instructionText').select();toast('已选中指令，可按 Command/Ctrl + C 复制。');}}
  function makePhoto({image,title,caption='PHOTO2MODEL',serial='',className='',action}){
    const node=document.createElement(action?'button':'div');if(action){node.type='button';node.setAttribute('aria-label',title);node.addEventListener('click',event=>{if(Date.now()<dragClickSuppressedUntil){event.preventDefault();return;}Promise.resolve(action(event)).catch(error=>toast(error.message));});}
    node.className='photo-card '+className;const picture=new Image();picture.className='photograph';picture.src=image;picture.alt=title;picture.draggable=false;picture.decoding='async';
    const text=document.createElement('span'),left=document.createElement('span'),right=document.createElement('span');text.className='photo-caption';left.textContent=caption;right.textContent=serial;text.append(left,right);node.append(picture,text);return node;
  }
  function toggleSource(open){if(busy())return;$('#sourceButton').setAttribute('aria-expanded',String(open));$('#sourceDrawer').hidden=!open;$('#sourceWallet').classList.toggle('is-open',open);if(open){tone();requestAnimationFrame(()=>{updateSourcePages();$('.photo-card',$('#sourceDrawer'))?.focus({preventScroll:true});});}}
  function renderSourcePhotos(){
    const holder=$('#sourcePhotos');holder.replaceChildren();$('#sourceCount').textContent=String(state.cases.length).padStart(2,'0');
    state.cases.forEach(item=>{const card=makePhoto({image:item.source,title:'取出原照：'+item.title,caption:item.title,serial:item.custom?'本地':'原照',className:item.id===state.loaded.id&&state.phase!=='idle'?'is-selected':'',action:()=>loadPhoto(item)});card.dataset.caseId=item.id;bindDrag(card,{type:'source',item});holder.append(card);});
  }
  function updateSourcePages(){const holder=$('#sourcePhotos');$('#sourcePrevious').disabled=holder.scrollLeft<2;$('#sourceNext').disabled=holder.scrollLeft+holder.clientWidth>=holder.scrollWidth-2;}
  function sourcePage(direction){$('#sourcePhotos').scrollBy({left:direction*$('#sourcePhotos').clientWidth,behavior:reducedMotion()?'instant':'smooth'});}
  function updateReadout(){
    $('#finishReadout').textContent=label(data.finishes,state.finish);$('#sceneReadout').textContent=label(data.presentations,state.presentation);
    $('#jobButton').title=state.phase==='idle'?'制作单':state.loaded.title+' · 制作单';
    if($('#jobDialog').open)updateJobSelection();remember();
  }
  function fixture(item=state.loaded,finish=state.finish,presentation=state.presentation){return item?.outputs?.[finish+':'+presentation]||null;}
  function loadPhoto(item){if(busy()){toast('正在冲印，请稍等。');return;}state.loaded=item;state.phase='loaded';toggleSource(false);renderSourcePhotos();updateReadout();tone();setStatus('已选「'+item.title+'」');toast('已放入「'+item.title+'」。按红色打印键'+(fixture()?'体验样张出片。':'打开 Codex 制作单。'));$('#printKey').focus({preventScroll:true});remember();}
  function showSettings(kind){
    if(busy())return;const finishes=kind==='finish',items=finishes?data.finishes:data.presentations,current=finishes?state.finish:state.presentation;
    $('#settingsTitle').textContent=finishes?'制作状态':'呈现形式';$('#settingsDescription').textContent=finishes?'控制模型表面的完成程度。':'控制模型周围的展示环境。';
    const list=$('#optionList');list.replaceChildren();list.setAttribute('role','radiogroup');list.setAttribute('aria-label',$('#settingsTitle').textContent);
    items.forEach((item,index)=>{const button=document.createElement('button');button.type='button';button.setAttribute('role','radio');button.setAttribute('aria-checked',String(current===item.id));const number=document.createElement('span'),strong=document.createElement('strong'),small=document.createElement('small');number.textContent='0'+(index+1);strong.textContent=item.label;small.textContent=item.description;button.append(number,strong,small);button.addEventListener('click',()=>{if(finishes)state.finish=item.id;else state.presentation=item.id;updateReadout();tone();closeDialog('#settingsDialog');setStatus(label(data.finishes,state.finish)+' · '+label(data.presentations,state.presentation));});list.append(button);});
    const buttons=[...list.querySelectorAll('button')],selected=buttons.find(button=>button.getAttribute('aria-checked')==='true')||buttons[0];buttons.forEach(button=>button.tabIndex=button===selected?0:-1);
    list.onkeydown=event=>{if(!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const i=buttons.indexOf(document.activeElement),next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(i+(['ArrowUp','ArrowLeft'].includes(event.key)?-1:1)+buttons.length)%buttons.length;buttons.forEach((b,index)=>b.tabIndex=index===next?0:-1);buttons[next].focus();};
    openDialog($('#settingsDialog'));
  }
  function imageFigure(src,name){const figure=document.createElement('figure'),img=new Image(),caption=document.createElement('figcaption');img.src=src;img.alt=name;img.className='viewer-image';caption.textContent=name;figure.append(img,caption);return figure;}
  function updateJobSelection(){
    $('#jobFinish').textContent=label(data.finishes,state.finish);$('#jobPresentation').textContent=label(data.presentations,state.presentation);$('#boxFields').hidden=state.presentation!=='box';$('#boxTitle').required=state.presentation==='box';
  }
  function updateCropField(){$('#cropSubjectField').hidden=$('#cropPolicy').value==='retain';$('#cropSubject').required=$('#cropPolicy').value!=='retain';}
  function newTask(){return {id:uid('task'),sourceId:state.loaded.id,title:state.loaded.title,finish:state.finish,presentation:state.presentation,cropPolicy:'retain',cropSubject:'',subjectNotes:'',environmentNotes:'',boxTitle:'PHOTO STUDY',scale:'',subjectConfirmed:false,status:'draft',repairAttempts:0,repairs:[],versions:[],createdAt:new Date().toISOString()};}
  function showJob(task=null){
    if(busy())return;if(state.phase==='idle'&&!task){toggleSource(true);return;}toggleSource(false);
    if(task){const source=sourceFor(task.sourceId);if(!source){toast('这张制作单的原照暂时无法读取。');return;}state.loaded=source;state.phase='loaded';state.finish=task.finish;state.presentation=task.presentation;renderSourcePhotos();updateReadout();}
    state.job=task||newTask();const job=state.job;$('#jobPreview').replaceChildren(imageFigure(state.loaded.source,state.loaded.title));
    for(const [id,key] of [['jobName','title'],['subjectNotes','subjectNotes'],['cropPolicy','cropPolicy'],['cropSubject','cropSubject'],['boxTitle','boxTitle'],['scale','scale']])$( '#'+id).value=job[key]||'';
    $('#subjectConfirmed').checked=Boolean(job.subjectConfirmed);$('#jobMessage').textContent='';updateJobSelection();updateCropField();openDialog($('#jobDialog'));
  }
  function gatherJob(){return {...state.job,title:$('#jobName').value.trim()||state.loaded.title,finish:state.finish,presentation:state.presentation,subjectNotes:$('#subjectNotes').value.trim(),cropPolicy:$('#cropPolicy').value,cropSubject:$('#cropSubject').value.trim(),boxTitle:$('#boxTitle').value.trim(),scale:$('#scale').value.trim(),subjectConfirmed:$('#subjectConfirmed').checked,updatedAt:new Date().toISOString()};}
  async function persistJob(status,validate=true){const job=gatherJob();if(validate)core.validate(job);job.status=status;await saveTask(job);state.job=job;return job;}
  async function sourceEntry(task){
    const source=sourceFor(task.sourceId);if(!source)throw new Error('原照不存在。');let blob=source.blob;
    if(!blob){try{const response=await fetch(source.source);if(!response.ok)throw new Error();blob=await response.blob();}catch(_){return null;}}
    const extension=blob.type==='image/jpeg'?'jpg':blob.type==='image/webp'?'webp':blob.type==='image/avif'?'avif':blob.type==='image/gif'?'gif':'png';return {name:'original.'+extension,data:blob};
  }
  async function exportTask(task,repair=null){
    const original=await sourceEntry(task),meta={schema:'photo2model.task.v1',skillHash:core.sourceHash,...cleanTask(task),originalIncluded:Boolean(original)};
    const entries=[{name:'task.json',data:JSON.stringify(meta,null,2)},{name:'制作单.md',data:core.brief(task,labels(task))},{name:'在Codex中运行.md',data:'# 在 Codex 中运行 Photo2Model\n\n1. 将本 ZIP 附加到 Codex 对话（或解压后附加原照和制作单.md）。\n2. 发送：请使用 $photo2model，先检查随附原照，再按制作单.md中的选择生成图片。\n3. 保存生成的图片，回到这张制作单点击「导入成片」，对照原照检查后出片。\n\n网页不会自动发送文件，也不会自动触发 Codex。生成尚未开始。\n'},{name:'prompt.txt',data:core.compile(task)}];if(original)entries.push(original);
    if(repair){const candidate=candidateFor(task);entries.push({name:'repair.txt',data:repair},{name:'latest-result.'+extension(candidate.blob),data:candidate.blob});}
    const bundle=await core.zip(entries);download(bundle,core.safeName(task.title)+(repair?'-修订'+(task.repairAttempts+1):'-制作单')+'.zip');
    if(!original){downloadImage(sourceFor(task.sourceId).source,core.safeName(task.title)+'-原照.png');toast('制作单已导出；原照另行保存后一起交给 Skill。');}
  }
  function prepareResultImport(task){state.importing=task.id;$('#resultInput').click();}
  async function readImage(file){
    if(!file||!/^image\/(jpeg|png|webp|gif|avif)$/.test(file.type))throw new Error('请选择 JPG、PNG、WebP、GIF 或 AVIF 图片。');
    if(file.size>20*1024*1024)throw new Error('图片请控制在 20 MB 以内。');
    const url=URL.createObjectURL(file),probe=new Image();probe.src=url;try{await probe.decode();return {width:probe.naturalWidth,height:probe.naturalHeight};}catch(_){throw new Error('图片无法打开，请换一种格式。');}finally{URL.revokeObjectURL(url);}
  }
  async function addLocalPhoto(file){
    const size=await readImage(file),item={id:uid('photo'),title:file.name.replace(/\.[^.]+$/,''),fileName:file.name,blob:file,...size,custom:true,outputs:{},createdAt:new Date().toISOString()};
    await store.put('photos',item);item.source=imageUrl(item.id,file);state.cases.push(item);loadPhoto(item);return item;
  }
  function dropContains(target,x,y,source=false){
    const box=target.getBoundingClientRect(),feed=source?$('#feedTarget').getBoundingClientRect():box;
    return x>=box.left&&x<=box.right&&y>=Math.min(box.top,feed.top)&&y<=box.bottom;
  }
  function renderReview(){
    const task=taskFor(state.reviewing),candidate=candidateFor(task);if(!task||!candidate)return;
    const versions=$('#resultVersion');versions.replaceChildren();task.versions.forEach((version,index)=>{const option=document.createElement('option');option.value=version.id;option.textContent='版本 '+String(index+1).padStart(2,'0')+' · '+version.name;versions.append(option);});versions.value=candidate.id;
    $('#reviewComparison').replaceChildren(imageFigure(sourceFor(task.sourceId).source,'原始照片'),imageFigure(imageUrl(candidate.id,candidate.blob),'导入成片'));
    const holder=$('#reviewChecks');holder.replaceChildren();core.gates.forEach(gate=>{const row=document.createElement('label'),input=document.createElement('input'),text=document.createElement('span');row.className='check-line';input.type='checkbox';input.dataset.gate=gate.id;input.checked=Boolean(candidate.checks?.[gate.id]);text.textContent=gate.label;row.append(input,text);holder.append(row);});
    $('#repairCount').textContent=(task.repairAttempts||0)+' / 2';$('#exportRepair').disabled=(task.repairAttempts||0)>=2;$('#reviewMessage').textContent='';syncApproval();
  }
  function syncApproval(){$('#approveResult').disabled=![...$('#reviewChecks').querySelectorAll('input')].every(input=>input.checked);}
  function readChecks(){return Object.fromEntries([...$('#reviewChecks').querySelectorAll('input')].map(input=>[input.dataset.gate,input.checked]));}
  function showReview(task){state.reviewing=task.id;closeDialog('#jobDialog');closeDialog('#archiveDialog');renderReview();openDialog($('#reviewDialog'));}
  async function rememberReview(){const task=taskFor(state.reviewing),candidate=candidateFor(task);candidate.checks=readChecks();task.status='review';await saveTask(task);return task;}
  async function motion(node,frames,options){if(!node||reducedMotion())return;const animation=node.animate(frames,options);await animation.finished.catch(()=>{});animation.cancel();}
  function renderOutput(record){
    $('#printOutlet').replaceChildren();$('#printActions').hidden=!record;if(!record)return null;
    const card=makePhoto({image:record.image,title:'拿起模型照片：'+record.title,caption:record.preview?'PHOTO2MODEL / SAMPLE':'PHOTO2MODEL / '+String(record.number).padStart(3,'0'),action:()=>showPrint(record)});bindDrag(card,{type:'output',item:record});$('#printOutlet').append(card);return card;
  }
  function openCurrentJob(){const task=state.tasks.find(item=>item.sourceId===state.loaded.id&&item.finish===state.finish&&item.presentation===state.presentation&&item.status!=='complete');if(task&&candidateFor(task))showReview(task);else showJob(task||null);}
  async function runPrint(){
    if(busy())return;if(state.phase==='idle'){toggleSource(true);return;}const image=fixture();
    if(!image){openCurrentJob();return;}
    toast('使用 Photo2Model Skill 预生成的对应结果，开始出片。');
    await playPrint({id:uid('print'),title:state.loaded.title,source:state.loaded.source,sourceId:state.loaded.id,image,imageRef:image,finish:state.finish,presentation:state.presentation,number:state.printNumber++,preview:true,preGenerated:true,createdAt:new Date().toISOString()});
  }
  async function playPrint(record){
    if(busy())return;if(state.current&&!state.collection.some(item=>item.id===state.current.id))await collect(state.current);
    clearTimeout(autoArchiveTimer);toggleSource(false);state.phase='feeding';state.current=null;$('#scene').classList.add('has-paper','is-feeding');$('#printer').classList.add('is-printing');$('#printKey').disabled=true;$('#printActions').hidden=true;
    $('#feeder').replaceChildren(makePhoto({image:state.loaded.source,title:state.loaded.title,caption:'ORIGINAL'}));setStatus('原照送入中');const pulses=setInterval(()=>tone('print'),300);
    try{
      await motion($('#feeder .photo-card'),[{transform:'translateY(-105%)',opacity:0},{transform:'translateY(-30%)',opacity:1,offset:.3},{transform:'translateY(110%)',opacity:1}],{duration:1800,easing:'ease-in-out'});
      $('#feeder').replaceChildren();$('#scene').classList.remove('is-feeding');state.phase='printing';setStatus('正在出片');state.current=record;const card=renderOutput(record);card.style.pointerEvents='none';$('#printActions').hidden=true;
      await motion(card,[{transform:'translateY(-103%)'},{transform:'translateY(-76%)',offset:.2},{transform:'translateY(-50%)',offset:.45},{transform:'translateY(-25%)',offset:.7},{transform:'translateY(0)'}],{duration:2400,easing:'linear'});
      card.style.pointerEvents='';state.phase='ready';$('#printActions').hidden=false;setStatus('出片完成');tone('done');autoArchiveTimer=setTimeout(()=>collect(record).catch(error=>toast(error.message)),reducedMotion()?1000:6000);
    }finally{clearInterval(pulses);$('#printer').classList.remove('is-printing');$('#printKey').disabled=false;}
  }
  function renderCollection(){$('#collectionCount').textContent='成片 '+String(library.prints.length).padStart(2,'0')+' · 收藏 '+String(state.collection.length).padStart(2,'0');}
  async function collect(record){
    if(state.collection.some(item=>item.id===record.id))return;if(collecting.has(record.id))return collecting.get(record.id);
    const pending=(async()=>{
      const saved={...record};delete saved.image;delete saved.source;if(!saved.blob)saved.imageRef=record.imageRef||record.image;
      await store.put('prints',saved);state.collection.push(record);renderCollection();
      if(record.taskId){const task=taskFor(record.taskId);task.status='complete';task.completedPrintId=record.id;await saveTask(task);}
      if($('#viewerDialog').open&&state.viewed?.id===record.id)updateCollectButton(record);
      if(state.current?.id===record.id){clearTimeout(autoArchiveTimer);state.phase='collecting';$('#printActions').hidden=true;
        const card=$('#printOutlet .photo-card');if(card&&!reducedMotion()){
          const box=card.getBoundingClientRect(),target=$('#collectionButton').getBoundingClientRect(),ghost=card.cloneNode(true);ghost.classList.add('archiving-photo');ghost.style.cssText='position:fixed;left:'+box.left+'px;top:'+box.top+'px;width:'+box.width+'px;height:'+box.height+'px;z-index:90;pointer-events:none;';ghost.setAttribute('aria-hidden','true');document.body.append(ghost);card.style.visibility='hidden';
          await motion(ghost,[{transform:'translate(0,0)',opacity:1},{transform:'translate('+(target.left+target.width*.2-box.left)+'px,'+(target.top+target.height*.2-box.top)+'px) rotate(7deg) scale(.5)',opacity:0}],{duration:650,easing:'cubic-bezier(.3,0,.3,1)'});ghost.remove();
        }
        renderOutput(null);$('#scene').classList.remove('has-paper');state.current=null;state.phase='loaded';setStatus('成片已归档');
      }
      $('#collectionWallet').classList.add('is-receiving');setTimeout(()=>$('#collectionWallet').classList.remove('is-receiving'),650);tone('done');remember();
    })();collecting.set(record.id,pending);try{await pending;}finally{collecting.delete(record.id);}
  }
  function updateCollectButton(record){const saved=state.collection.some(item=>item.id===record.id);$('#collectButton').textContent=saved?'已在收藏中':'收进收藏';$('#collectButton').disabled=saved;}
  function showPrint(record){
    if(busy())return;if(state.current?.id===record.id)collect(record).catch(error=>toast(error.message));toggleSource(false);state.viewed=record;
    $('#viewerTitle').textContent=record.title;$('#viewerMeta').textContent=label(data.finishes,record.finish)+' / '+label(data.presentations,record.presentation)+(record.preGenerated?' · Skill 预生成':record.preview||record.sample?' · 历史演示样张':' · 人工检查后归档');
    const comparison=$('#comparison');comparison.replaceChildren();comparison.classList.toggle('single',!record.source);if(record.source)comparison.append(imageFigure(record.source,'原始照片'));comparison.append(imageFigure(record.image,'微缩模型照片'));
    $('#viewerNote').textContent=record.preGenerated?'Skill 预生成成片 · 演示时按原照与风格调用，非现场实时生成。颜色与无法辨明的细节包含艺术推测。':record.preview||record.sample?'预制艺术样张 · 不代表本次实时生成。色彩与无法辨明的细节包含艺术推测。':'导入成片 · 检查项由用户确认，未进行自动图像验收。';updateCollectButton(record);$('#printAgainButton').hidden=!sourceFor(record.sourceId||record.caseId)||!fixture(sourceFor(record.sourceId||record.caseId),record.finish,record.presentation);$('#instructionButton').hidden=!record.source;$('#versionsButton').hidden=!record.taskId;openDialog($('#viewerDialog'));
  }
  function selectArchiveTab(kind){
    for(const name of ['library','prints','tasks']){const active=name===kind;$('#'+name+'Tab').setAttribute('aria-selected',String(active));$('#'+name+'Tab').tabIndex=active?0:-1;$('#'+name+'Panel').hidden=!active;}
  }
  function setupLibrary(){
    for(const [id,items] of [['librarySource',library.cases],['libraryFinish',data.finishes],['libraryPresentation',data.presentations]]){
      const select=$('#'+id);const all=document.createElement('option');all.value='';all.textContent='全部';select.append(all);
      items.forEach(item=>{const option=document.createElement('option');option.value=item.id;option.textContent=item.label||item.title;select.append(option);});select.addEventListener('change',renderLibrary);
    }
  }
  function renderLibrary(){
    const filters={sourceId:$('#librarySource').value,finish:$('#libraryFinish').value,presentation:$('#libraryPresentation').value};
    const records=library.prints.filter(item=>Object.entries(filters).every(([key,value])=>!value||item[key]===value));
    $('#libraryResultCount').textContent=records.length+' 张成片 · Skill 预生成';const grid=$('#libraryGrid');grid.replaceChildren();
    records.forEach(record=>{const article=document.createElement('article'),card=makePhoto({image:record.image,title:'查看成片：'+record.title+' · '+label(data.finishes,record.finish)+' · '+label(data.presentations,record.presentation),caption:record.title,serial:'MODEL',action:()=>{closeDialog('#archiveDialog');showPrint(record);}}),caption=document.createElement('span');card.querySelector('img').loading='lazy';caption.className='archive-caption';caption.textContent=label(data.finishes,record.finish)+' · '+label(data.presentations,record.presentation);article.append(card,caption);grid.append(article);});
  }
  function showArchive(kind='library'){
    if(busy())return;toggleSource(false);$('#collectionWallet').classList.add('is-open');selectArchiveTab(kind);renderLibrary();
    const grid=$('#archiveGrid');grid.replaceChildren();state.collection.slice().reverse().forEach(record=>{const article=document.createElement('article'),card=makePhoto({image:record.image,title:'打开收藏：'+record.title,caption:'PHOTO2MODEL',serial:record.preview||record.sample?'SAMPLE':String(record.number).padStart(3,'0'),action:()=>{closeDialog('#archiveDialog');showPrint(record);}}),caption=document.createElement('span');caption.className='archive-caption';caption.textContent=record.title+' · '+label(data.finishes,record.finish);article.append(card,caption);grid.append(article);});
    const list=$('#taskList');list.replaceChildren();const pending=state.tasks.filter(task=>task.status!=='complete');
    pending.forEach(task=>{const row=document.createElement('article'),img=new Image(),content=document.createElement('div'),title=document.createElement('h3'),meta=document.createElement('p'),button=document.createElement('button');row.className='task-row';img.src=sourceFor(task.sourceId)?.source||'';img.alt='';title.textContent=task.title;meta.textContent=label(data.finishes,task.finish)+' / '+label(data.presentations,task.presentation)+' · '+({draft:'草稿',waiting:'等待成片',review:'待复核'}[task.status]||'待处理');button.type='button';button.textContent=candidateFor(task)?'继续检查':'打开制作单';button.setAttribute('aria-label',button.textContent+'：'+task.title);button.addEventListener('click',()=>{closeDialog('#archiveDialog');candidateFor(task)?showReview(task):showJob(task);});content.append(title,meta);row.append(img,content,button);list.append(row);});
    if(!pending.length){const empty=document.createElement('p');empty.className='empty-archive';empty.textContent='暂时没有待处理的制作单。';list.append(empty);}openDialog($('#archiveDialog'));
  }
  function creativeBrief(record){const task=record.taskId&&taskFor(record.taskId);if(task)return core.brief(task,labels(task));return core.brief({title:record.title,finish:record.finish,presentation:record.presentation,cropPolicy:'retain',subjectConfirmed:true,boxTitle:'PHOTO STUDY'},labels(record));}
  function fitScene(){
    const root=document.documentElement;
    const stacked=matchMedia('(max-width:760px),(max-width:1024px) and (orientation:portrait)').matches;
    if(stacked){root.style.removeProperty('--scale');root.style.removeProperty('--scene-height');return;}
    // Keep the whole mat in view; short landscape windows can scroll instead of crushing controls.
    const scale=Math.min(document.documentElement.clientWidth/1440,Math.max(innerHeight,600)/900);
    root.style.setProperty('--scale',scale);root.style.setProperty('--scene-height',900*scale+'px');
  }

  on('#mobileState','click',()=>showSettings('finish'));on('#mobileScene','click',()=>showSettings('presentation'));on('#mobilePrint','click',runPrint);
  on('#stateKey','click',()=>showSettings('finish'));on('#sceneKey','click',()=>showSettings('presentation'));on('#printKey','click',runPrint);on('#jobButton','click',openCurrentJob);
  on('#jobFinish','click',()=>showSettings('finish'));on('#jobPresentation','click',()=>showSettings('presentation'));
  on('#defaultStyle','click',()=>{state.finish='weathered';state.presentation='diorama';updateReadout();closeDialog('#settingsDialog');});
  on('#sourceButton','click',()=>toggleSource($('#sourceDrawer').hidden));on('#closeSource','click',()=>{toggleSource(false);$('#sourceButton').focus();});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!$('#sourceDrawer').hidden){toggleSource(false);$('#sourceButton').focus();}});
  document.addEventListener('pointerdown',event=>{if(!drag&&!$('#sourceDrawer').hidden&&!$('#sourceWallet').contains(event.target))toggleSource(false);});
  on('#uploadButton','click',()=>$('#photoInput').click());
  on('#photoInput','change',async event=>{const file=event.target.files[0];event.target.value='';if(!file)return;await addLocalPhoto(file);showJob();});
  // Also accept a real image file dragged from Finder, not only archive cards.
  on('#viewport','dragover',event=>{if(!event.dataTransfer?.types.includes('Files'))return;event.preventDefault();const hit=dropContains($('#printer'),event.clientX,event.clientY,true);event.dataTransfer.dropEffect=hit&&!busy()?'copy':'none';$('#printer').classList.toggle('is-drop-target',hit&&!busy());});
  on('#viewport','dragleave',event=>{if(!event.currentTarget.contains(event.relatedTarget))$('#printer').classList.remove('is-drop-target');});
  on('#viewport','drop',async event=>{if(!event.dataTransfer?.types.includes('Files'))return;event.preventDefault();$('#printer').classList.remove('is-drop-target');if(!dropContains($('#printer'),event.clientX,event.clientY,true)){toast('请把照片放到打印机上，或从原照夹上传。');return;}if(busy()){toast('正在冲印，请稍等。');return;}const file=event.dataTransfer.files[0];if(!file)return;await addLocalPhoto(file);openCurrentJob();});
  on('#cropPolicy','change',updateCropField);
  on('#jobForm','submit',async event=>{event.preventDefault();try{const job=await persistJob('waiting');await exportTask(job);$('#jobMessage').textContent='已导出 ZIP。把它附加到 Codex 对话，发送「请使用 $photo2model 按制作单生成」，完成后回这里导入图片。';}catch(error){$('#jobMessage').textContent=error.message;}});
  on('#copyJob','click',async()=>{try{const job=await persistJob('waiting');await copyText(core.brief(job,labels(job)));}catch(error){$('#jobMessage').textContent=error.message;}});
  on('#saveDraft','click',async()=>{await persistJob('draft',false);$('#jobMessage').textContent=store.durable?'已暂存到本机浏览器。':'本次暂存仅在页面关闭前有效。';});
  on('#importResult','click',async()=>{try{const job=await persistJob('waiting');prepareResultImport(job);}catch(error){$('#jobMessage').textContent=error.message;}});
  on('#resultInput','change',async event=>{const file=event.target.files[0];event.target.value='';if(!file)return;const size=await readImage(file),task=taskFor(state.importing);if(!task)throw new Error('请先打开对应制作单。');const version={id:uid('version'),blob:file,name:file.name,...size,checks:{},importedAt:new Date().toISOString()};task.versions=[...(task.versions||[]),version];task.currentVersionId=version.id;task.status='review';await saveTask(task);showReview(task);});
  on('#reviewChecks','change',syncApproval);
  on('#resultVersion','change',async()=>{const task=taskFor(state.reviewing);candidateFor(task).checks=readChecks();task.currentVersionId=$('#resultVersion').value;await saveTask(task);renderReview();});
  on('#saveReview','click',async()=>{await rememberReview();closeDialog('#reviewDialog');toast(store.durable?'已保留在制作单里。':'本次内容仅保留至页面关闭。');});
  on('#importRevision','click',async()=>{const task=await rememberReview();prepareResultImport(task);});
  on('#exportRepair','click',async()=>{try{const task=await rememberReview(),prompt=core.repair(task,$('#repairGate').value,$('#repairNotes').value);await exportTask(task,prompt);task.repairAttempts=(task.repairAttempts||0)+1;task.repairs=[...(task.repairs||[]),{attempt:task.repairAttempts,prompt,gate:$('#repairGate').value,notes:$('#repairNotes').value,versionId:candidateFor(task).id,exportedAt:new Date().toISOString()}];task.status='waiting';await saveTask(task);$('#repairCount').textContent=task.repairAttempts+' / 2';$('#exportRepair').disabled=task.repairAttempts>=2;$('#reviewMessage').textContent='修订单已导出，原照和各版成片均已保留。';}catch(error){$('#reviewMessage').textContent=error.message;}});
  on('#approveResult','click',async()=>{const task=await rememberReview(),candidate=candidateFor(task);if(!core.gates.every(g=>candidate.checks[g.id]))throw new Error('请先完成所有适用检查。');const source=sourceFor(task.sourceId);state.loaded=source;state.finish=task.finish;state.presentation=task.presentation;state.phase='loaded';updateReadout();closeDialog('#reviewDialog');await playPrint({id:uid('print'),title:task.title,source:source.source,sourceId:source.id,image:imageUrl(candidate.id,candidate.blob),blob:candidate.blob,finish:task.finish,presentation:task.presentation,taskId:task.id,versionId:candidate.id,review:{checks:{...candidate.checks},confirmedBy:'user',at:new Date().toISOString()},number:state.printNumber++,preview:false,createdAt:new Date().toISOString()});});
  on('#collectionButton','click',()=>showArchive());on('#libraryTab','click',()=>selectArchiveTab('library'));on('#printsTab','click',()=>selectArchiveTab('prints'));on('#tasksTab','click',()=>selectArchiveTab('tasks'));
  $('.archive-tabs').addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const names=['library','prints','tasks'],current=names.findIndex(name=>$('#'+name+'Tab').getAttribute('aria-selected')==='true'),index=event.key==='Home'?0:event.key==='End'?2:(current+(event.key==='ArrowLeft'?-1:1)+3)%3,name=names[index];selectArchiveTab(name);$('#'+name+'Tab').focus();});
  on('#archiveDialog','close',()=>$('#collectionWallet').classList.remove('is-open'));
  on('#takePrint','click',()=>state.current&&showPrint(state.current));on('#storePrint','click',()=>state.current&&collect(state.current));on('#collectButton','click',()=>state.viewed&&collect(state.viewed));
  on('#printAgainButton','click',async()=>{const record=state.viewed,source=sourceFor(record.sourceId||record.caseId);if(!source)return;closeDialog('#viewerDialog');loadPhoto(source);state.finish=record.finish;state.presentation=record.presentation;updateReadout();await runPrint();});
  on('#sourcePrevious','click',()=>sourcePage(-1));on('#sourceNext','click',()=>sourcePage(1));on('#sourcePhotos','scroll',updateSourcePages);
  on('#viewerClose','click',()=>closeDialog('#viewerDialog'));
  on('#downloadButton','click',()=>{if(state.viewed)downloadImage(state.viewed.image,'Photo2Model-'+core.safeName(state.viewed.title)+'-'+state.viewed.finish+'-'+state.viewed.presentation+'.'+extension(state.viewed.blob));});
  on('#instructionButton','click',()=>{if(state.viewed){$('#instructionText').value=creativeBrief(state.viewed);openDialog($('#instructionDialog'));}});
  on('#versionsButton','click',()=>{const task=taskFor(state.viewed?.taskId);if(task){closeDialog('#viewerDialog');showReview(task);}});
  on('#copyInstruction','click',()=>copyText($('#instructionText').value));
  on('#aboutButton','click',()=>openDialog($('#aboutDialog')));on('#demoNote','click',()=>openDialog($('#aboutDialog')));
  on('#soundButton','click',()=>{state.sound=!state.sound;$('#soundButton').setAttribute('aria-pressed',String(state.sound));$('#soundButton b').textContent=state.sound?'开':'关';tone();remember();});
  document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('click',event=>{if(event.target===dialog){const box=dialog.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dialog.close();}}));
  core.gates.forEach(gate=>{const option=document.createElement('option');option.value=gate.id;option.textContent=gate.label;$('#repairGate').append(option);});
  async function init(){
    fitScene();setupLibrary();window.addEventListener('resize',()=>{fitScene();updateSourcePages();},{passive:true});
    // A scrollbar can change usable width after the resize event.
    if(window.ResizeObserver)new ResizeObserver(fitScene).observe($('#viewport'));
    const durable=await store.open();const [photos,prints,tasks]=await Promise.all([store.all('photos'),store.all('prints'),store.all('tasks')]);
    photos.forEach(photo=>state.cases.push({...photo,source:imageUrl(photo.id,photo.blob)}));state.tasks=tasks.sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)));
    prints.sort((a,b)=>(a.number||0)-(b.number||0)).forEach(print=>state.collection.push({...print,image:print.blob?imageUrl(print.id,print.blob):print.imageRef,source:sourceFor(print.sourceId)?.source||null}));
    state.printNumber=Math.max(3,...prints.map(item=>item.number||0))+1;
    let prefs={};try{prefs=JSON.parse(localStorage.getItem('p2m.workbench.v1')||'{}');}catch(_){}
    if(data.finishes.some(item=>item.id===prefs.finish))state.finish=prefs.finish;if(data.presentations.some(item=>item.id===prefs.presentation))state.presentation=prefs.presentation;
    if(sourceFor(prefs.sourceId)){state.loaded=sourceFor(prefs.sourceId);state.phase='loaded';}state.sound=Boolean(prefs.sound);$('#soundButton').setAttribute('aria-pressed',String(state.sound));$('#soundButton b').textContent=state.sound?'开':'关';
    renderSourcePhotos();renderCollection();updateReadout();renderOutput(null);setStatus('工作台已就绪');
    if(!durable)toast('当前浏览器无法保存本地资料，本次内容仅保留至页面关闭。');
  }
  init().catch(error=>toast('本地资料未能读取：'+error.message));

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
      const target=drag.payload.type==='source'?$('#printer'):$('#collectionZone');const inside=dropContains(target,event.clientX,event.clientY,drag.payload.type==='source');target.classList.toggle('is-drop-target',inside);
    });
    const end=event=>{
      if(!drag||drag.node!==node||drag.pointerId!==event.pointerId)return;
      const current=drag;drag=null;node.style.opacity='';current.ghost?.remove();
      const target=current.payload.type==='source'?$('#printer'):$('#collectionZone'),hit=dropContains(target,event.clientX,event.clientY,current.payload.type==='source');target.classList.remove('is-drop-target');
      if(current.moved){dragClickSuppressedUntil=Date.now()+450;event.preventDefault();if(hit){if(current.payload.type==='source'){loadPhoto(current.payload.item);runPrint().catch(error=>toast(error.message));}else collect(current.payload.item).catch(error=>toast(error.message));}else if(current.payload.type==='source')toast('将照片拖到打印机，或直接点击照片。');}
    };
    node.addEventListener('pointerup',end);node.addEventListener('pointercancel',event=>{if(drag?.node===node){drag.ghost?.remove();node.style.opacity='';drag=null;$('#printer').classList.remove('is-drop-target');$('#collectionZone').classList.remove('is-drop-target');}});
  }

})();
