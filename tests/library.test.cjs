const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({window:{}});
vm.runInContext(fs.readFileSync(path.join(root,'src/scripts/library-catalog.js'),'utf8'),ctx);
const lib=ctx.window.P2M_LIBRARY,sha=file=>crypto.createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex');
test('four distinct originals cover all 64 independent state/presentation pairs with unique real images',()=>{
 assert.equal(lib.complete,true);assert.equal(lib.cases.length,4);assert.equal(lib.prints.length,64);
 assert.equal(new Set(lib.cases.map(c=>sha(c.source))).size,4);
 const ids=new Set(),hashes=new Set();
 for(const c of lib.cases){
  assert.equal(Object.keys(c.outputs).length,16);
  for(const f of ['bare','primed','painted','weathered'])for(const p of ['diorama','studio','workbench','box']){
   const image=c.outputs[f+':'+p],entry=lib.prints.find(x=>x.sourceId===c.id&&x.finish===f&&x.presentation===p);
   assert.ok(entry);assert.equal(entry.image,image);assert.equal(entry.source,c.source);assert.equal(entry.preGenerated,true);
   assert.ok(!ids.has(entry.id));ids.add(entry.id);hashes.add(sha(image));
   const bytes=fs.readFileSync(path.join(root,image));assert.equal(bytes.subarray(1,4).toString(),'PNG');assert.ok(bytes.readUInt32BE(16)>=900);assert.ok(bytes.readUInt32BE(20)>=900);
  }
 }
 assert.equal(ids.size,64);assert.equal(hashes.size,64);
});
test('each displayed result traces to a reviewed version, exact prompt and matching preserved source',()=>{
 for(const entry of lib.prints){
  const record=JSON.parse(fs.readFileSync(path.join(root,entry.generationRecord)));
  assert.equal(record.status,'accepted_for_demo');assert.equal(record.output,entry.image);assert.equal(record.sha256,sha(entry.image));
  assert.equal(record.source,entry.source);assert.ok(record.review.reviewer);assert.ok((record.repairAttempts||0)<=2);
  const prompt=record.latestRepairPrompt||record.exactHistoricalPrompt||record.exactPrompt||record.prompt;
  assert.ok(fs.existsSync(path.join(root,prompt)),prompt);
 }
 for(const c of lib.cases){const meta=JSON.parse(fs.readFileSync(path.join(root,c.metadata)));assert.equal(meta.sha256,sha(c.source));assert.ok(meta.blueprint&&meta.camera&&meta.uncertainty);}
});
