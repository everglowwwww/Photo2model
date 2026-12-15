'use strict';
(() => {
  const modules = window.P2M_MODULES;
  const gates = [
    {id:'subjects',label:'主体数量、形态与关系正确'},
    {id:'finish',label:'制作状态正确，原有结构破损得到保留'},
    {id:'framing',label:'底座／支撑（如有）完整入镜，周围留有空间'},
    {id:'perspective',label:'模型、地面与底座的视点一致'},
    {id:'background',label:'背景符合所选呈现形式'},
    {id:'material',label:'能看出实体微缩模型的材质与尺度'},
    {id:'artifacts',label:'没有多余主体、错误文字或无依据的细节'}
  ];
  const clean = value => String(value || '').trim();
  const safeName = value => clean(value).replace(/[\x00-\x1f/\\:*?"<>|]/g,'-').slice(0,80) || 'Photo2Model';
  function validate(job, requireReview = true) {
    if (!modules.states[job.finish] || !modules.presentations[job.presentation]) throw new Error('请选择制作状态和呈现形式。');
    if (!['retain','approximate','omit'].includes(job.cropPolicy)) throw new Error('请确认画框裁切部分的处理方式。');
    if (job.cropPolicy !== 'retain' && !clean(job.cropSubject)) throw new Error('请注明需要补全或省略的主体。');
    if (job.presentation === 'box' && !clean(job.boxTitle)) throw new Error('请填写有画面依据的盒面标题。');
    if (job.presentation === 'box' && clean(job.scale) && !/^1:[1-9]\d{0,3}$/.test(clean(job.scale))) throw new Error('比例请填写为 1:35 这样的格式，或留空。');
    if (requireReview && !job.subjectConfirmed) throw new Error('请先查看原照，确认主体与裁切处理。');
  }
  function resolve(text, job) {
    const values = {
      subject_blueprint: clean(job.subjectNotes) || 'the source-supported subjects visible in the original photograph, using the retained subset and frame-crop decisions below; inspect the original first to establish supported counts, silhouettes, poses, intrinsic damage and relationships',
      environment_fragments: clean(job.environmentNotes) || 'the source-supported near-ground fragments needed for the retained subjects and their relationships',
      box_title: clean(job.boxTitle), scale_label: clean(job.scale)
    };
    if (!values.scale_label) text = text.replace('Allow only two prominent readable text elements on the generated package:', 'Allow only one prominent readable text element on the generated package:').replace(/2\. "\{\{scale_label\}\} SCALE MODEL KIT" when a scale was selected\.\n?/g,'');
    text = text.replace(/\{\{(\w+)\}\}/g, (_, key) => values[key] ?? '');
    if (/\{\{|\}\}/.test(text)) throw new Error('制作单尚有未完成的字段。');
    return text;
  }
  function compile(job, options = {}) {
    validate(job, options.requireReview !== false);
    const selection = job.cropPolicy === 'omit'
      ? 'User-approved omission: '+clean(job.cropSubject)+'. First update the retained subject counts and remaining relationships. Omit its dependent people, loads and connections only where they belong to that omitted subject; preserve similar fittings belonging to retained subjects. Do not leave dangling connections or reintroduce omitted subjects.'
      : job.cropPolicy === 'approximate'
        ? 'User-approved approximate reconstruction of frame-cropped parts: '+clean(job.cropSubject)+'. Preserve evidenced geometry; treat unseen geometry as an explicitly approximate artistic reconstruction, never as observed or historically verified.'
        : 'For frame-cropped subjects, preserve the evidenced portion as photographed. Do not silently reconstruct unseen geometry or omit the subject. Intrinsic structural damage and natural occlusion are not frame cropping.';
    return [resolve(modules.base,job), selection, resolve(modules.states[job.finish],job), resolve(modules.presentations[job.presentation],job), 'Preserve the original photograph aspect ratio by default. Keep the original as the visual and camera authority. Any inferred monochrome colors are artistic choices, not verified historical facts.'].join('\n\n');
  }
  function brief(job, labels) {
    const prompt=compile(job);
    const crop={retain:'保留原照可见部分',approximate:'近似补全',omit:'省略指定裁切主体'}[job.cropPolicy];
    return '# '+(clean(job.title)||'Photo2Model 制作单')+'\n\n使用 $photo2model，先检查随附原照，再完成以下制作。\n\n制作状态：'+labels.finish+'\n呈现形式：'+labels.presentation+'\n画框裁切：'+crop+(clean(job.cropSubject)?' — '+clean(job.cropSubject):'')+'\n'+(job.subjectNotes?'主体备注：'+clean(job.subjectNotes)+'\n':'')+'\n原照是主体、关系与视点的依据。请先形成主体蓝图；无法判断的重要内容应说明不确定性，不把此制作单当成已经完成图像分析。模型颜色与近似补全部分属于艺术表达。\n\n## Generation prompt\n\n'+prompt+'\n\n## 成片检查\n\n'+gates.map(g=>'- [ ] '+g.label).join('\n')+'\n\n最多进行两次针对性修订，保留原照、历史成片及每次实际指令。\n';
  }
  function repair(job, gate, notes = '') {
    validate(job);
    if ((job.repairAttempts || 0) >= 2) throw new Error('这张制作单已导出两次修订，请先保留并评估现有版本。');
    if (!gates.some(item=>item.id===gate)) throw new Error('请选择需要修订的问题。');
    const selected = gate === 'subjects' ? modules.repairs.subjects : gate === 'perspective' ? modules.repairs.perspective : ['finish','material'].includes(gate) ? modules.repairs.states[job.finish] : modules.repairs.presentations[job.presentation];
    return 'Input roles: original photograph = source, subject and camera authority; latest imported result = edit target and selected finish reference. Preserve correct features and all user-approved omissions.\n\n'+resolve(selected,job)+(clean(notes)?'\n\nUser-observed defect: '+clean(notes):'')+'\n\nApproved selection and generation specification:\n'+compile(job);
  }
  const crcTable = Array.from({length:256},(_,n)=>{for(let i=0;i<8;i++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0;});
  const crc32 = bytes => {let crc=0xffffffff;for(const b of bytes)crc=crcTable[(crc^b)&255]^(crc>>>8);return (crc^0xffffffff)>>>0;};
  async function zip(entries) {
    const encoder=new TextEncoder(),parts=[],directory=[];let offset=0;
    for(const entry of entries) {
      const name=encoder.encode(entry.name),bytes=typeof entry.data==='string'?encoder.encode(entry.data):entry.data instanceof Uint8Array?entry.data:new Uint8Array(await entry.data.arrayBuffer());
      const crc=crc32(bytes),header=new Uint8Array(30+name.length),h=new DataView(header.buffer);
      h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x800,true);h.setUint32(14,crc,true);h.setUint32(18,bytes.length,true);h.setUint32(22,bytes.length,true);h.setUint16(26,name.length,true);header.set(name,30);
      const central=new Uint8Array(46+name.length),c=new DataView(central.buffer);
      c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x800,true);c.setUint32(16,crc,true);c.setUint32(20,bytes.length,true);c.setUint32(24,bytes.length,true);c.setUint16(28,name.length,true);c.setUint32(42,offset,true);central.set(name,46);
      parts.push(header,bytes);directory.push(central);offset+=header.length+bytes.length;
    }
    const size=directory.reduce((n,item)=>n+item.length,0),end=new Uint8Array(22),e=new DataView(end.buffer);
    e.setUint32(0,0x06054b50,true);e.setUint16(8,entries.length,true);e.setUint16(10,entries.length,true);e.setUint32(12,size,true);e.setUint32(16,offset,true);
    return new Blob([...parts,...directory,end],{type:'application/zip'});
  }
  window.P2M_CORE={gates,compile,brief,repair,zip,safeName,validate,sourceHash:modules.sourceHash};
})();
