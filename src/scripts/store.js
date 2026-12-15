'use strict';
window.P2M_STORE = (() => {
  let db=null;const memory={photos:new Map(),prints:new Map(),tasks:new Map()};
  async function open() {
    try {
      db=await new Promise((resolve,reject)=>{const request=indexedDB.open('Photo2ModelWorkbench',1);request.onupgradeneeded=()=>{for(const name of Object.keys(memory))request.result.createObjectStore(name,{keyPath:'id'});};request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);request.onblocked=()=>reject(new Error('本地资料库正在另一个窗口升级。'));});
      return true;
    } catch (_) {return false;}
  }
  function transact(name,mode,action) {
    return new Promise((resolve,reject)=>{const tx=db.transaction(name,mode),request=action(tx.objectStore(name));let value;request.onsuccess=()=>value=request.result;tx.oncomplete=()=>resolve(value);tx.onerror=()=>reject(tx.error||request.error);tx.onabort=()=>reject(tx.error||request.error||new Error('本地保存未完成'));});
  }
  return {open,get durable(){return Boolean(db);},async all(name){return db?transact(name,'readonly',s=>s.getAll()):[...memory[name].values()];},async put(name,value){if(db)return transact(name,'readwrite',s=>s.put(value));memory[name].set(value.id,value);return value.id;}};
})();
