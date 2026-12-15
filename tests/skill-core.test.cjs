const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const context=vm.createContext({window:{},TextEncoder,Uint8Array,DataView,Blob});
for(const file of ['skill-modules.js','skill-core.js'])vm.runInContext(fs.readFileSync(path.join(root,'src','scripts',file),'utf8'),context);
const core=context.window.P2M_CORE;
const job={title:'测试照片',finish:'bare',presentation:'diorama',cropPolicy:'retain',subjectConfirmed:true,boxTitle:'TRACKED VEHICLE',scale:''};

test('all sixteen combinations compile exactly the selected modules without placeholders or review blocks',()=>{
  for(const finish of ['bare','primed','painted','weathered'])for(const presentation of ['diorama','studio','workbench','box']){
    const result=core.compile({...job,finish,presentation});
    assert.equal((result.match(/Build state —/g)||[]).length,1);
    assert.equal((result.match(/Presentation —/g)||[]).length,1);
    assert.doesNotMatch(result,/\{\{|\}\}|### Hard failures|### Repair block/);
    assert.ok(result.includes(context.window.P2M_MODULES.states[finish]));
    if(presentation!=='box')assert.doesNotMatch(result,/TRACKED VEHICLE|SCALE MODEL KIT/);
  }
});
test('subject review and explicit omission/reconstruction targets are required',()=>{
  assert.throws(()=>core.compile({...job,subjectConfirmed:false}),/确认/);
  assert.throws(()=>core.compile({...job,cropPolicy:'omit'}),/主体/);
  assert.throws(()=>core.compile({...job,cropPolicy:'approximate'}),/主体/);
  const omitted=core.compile({...job,cropPolicy:'omit',cropSubject:'frame-cropped secondary truck'});
  assert.match(omitted,/User-approved omission: frame-cropped secondary truck/);
  assert.match(omitted,/dependent people, loads and connections/);
  assert.match(core.compile({...job,cropPolicy:'approximate',cropSubject:'left rear'}),/explicitly approximate/);
});
test('box title and optional scale resolve without inventing an unselected scale line',()=>{
  const noScale=core.compile({...job,presentation:'box'});
  assert.match(noScale,/TRACKED VEHICLE/);assert.doesNotMatch(noScale,/SCALE MODEL KIT/);
  assert.match(core.compile({...job,presentation:'box',scale:'1:35'}),/1:35 SCALE MODEL KIT/);
  assert.throws(()=>core.compile({...job,presentation:'box',boxTitle:''}),/标题/);
  assert.throws(()=>core.compile({...job,presentation:'box',scale:'arbitrary'}),/比例/);
  assert.doesNotThrow(()=>core.compile({...job,presentation:'studio',scale:'arbitrary'}));
});
test('repair uses the relevant block and stops at two exports',()=>{
  assert.match(core.repair(job,'perspective','wrong ground plane'),/camera\/geometry authority/);
  assert.match(core.repair(job,'subjects'),/dependent people, loads or connections/);
  assert.throws(()=>core.repair({...job,repairAttempts:2},'finish'),/两次/);
});
test('stored ZIP has valid offsets, UTF-8 names, file contents and CRC values',async()=>{
  const files=[{name:'制作单.md',data:'你好，模型！'},{name:'original.png',data:new Uint8Array([1,2,3,4])}];
  const bytes=new Uint8Array(await (await core.zip(files)).arrayBuffer()),view=new DataView(bytes.buffer),end=bytes.length-22;
  assert.equal(view.getUint32(end,true),0x06054b50);assert.equal(view.getUint16(end+10,true),2);
  let offset=0;
  for(const file of files){
    assert.equal(view.getUint32(offset,true),0x04034b50);assert.equal(view.getUint16(offset+6,true),0x800);
    const nameLength=view.getUint16(offset+26,true),size=view.getUint32(offset+18,true);
    assert.equal(new TextDecoder().decode(bytes.slice(offset+30,offset+30+nameLength)),file.name);
    const actual=bytes.slice(offset+30+nameLength,offset+30+nameLength+size);
    const expected=typeof file.data==='string'?new TextEncoder().encode(file.data):file.data;
    assert.deepEqual([...actual],[...expected]);
    let crc=0xffffffff;for(const b of expected){crc^=b;for(let i=0;i<8;i++)crc=crc&1?0xedb88320^(crc>>>1):crc>>>1;}
    assert.equal(view.getUint32(offset+14,true),(crc^0xffffffff)>>>0);
    offset+=30+nameLength+size;
  }
  assert.equal(view.getUint32(end+16,true),offset);assert.equal(view.getUint32(offset,true),0x02014b50);
});
