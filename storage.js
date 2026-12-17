// Install the library bridge before the shared reader module runs.
window.lumos=(()=>{
 let db
 async function transact(stores,mode,run){
  const database=await (db??=new Promise((resolve,reject)=>{
   const r=indexedDB.open('LumosLibrary',1)
   r.onupgradeneeded=()=>{
    r.result.createObjectStore('pdf')
    r.result.createObjectStore('events',{keyPath:'seq',autoIncrement:true})
   }
   r.onerror=()=>reject(r.error)
   r.onsuccess=()=>{
    r.result.onversionchange=()=>{r.result.close();db=null}
    resolve(r.result)
   }
  }).catch(e=>{db=null;throw e}))
  return new Promise((resolve,reject)=>{
   const tx=database.transaction(stores,mode)
   let result
   tx.oncomplete=()=>resolve(result?.result)
   tx.onabort=()=>reject(tx.error||Error('Library write interrupted'))
   try{result=run(...stores.map(s=>tx.objectStore(s)))}catch(e){tx.abort();reject(e)}
  })
 }
 const row=e=>({payload:JSON.stringify(e)})
 async function put(bytes,title,replace=false,owner=''){
  const digest=await crypto.subtle.digest('SHA-256',bytes)
  const id=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')
  await transact(['pdf','events'],'readwrite',(files,events)=>{
   const check=files.getKey(id)
   check.onsuccess=()=>{
    if(check.result&&replace){files.put(bytes,id);return}
    if(!check.result)files.add(bytes,id)
    events.add(row({type:'book',id,title,_owner:owner}))
   }
  })
  return id
 }
 return {put,async call(op,arg){
  switch(op){
   case 'put':return put(arg.bytes,arg.title,false,arg.owner)
   case 'purge':{
    if(!/^[a-f0-9]{64}$/.test(arg))throw Error('Invalid PDF id')
    if(navigator.storage?.getDirectory)try{
     const folder=await (await navigator.storage.getDirectory()).getDirectoryHandle('LumosPDF')
     await folder.removeEntry(arg+'.pdf')
    }catch(err){if(err.name!=='NotFoundError')throw err}
    if(window.caches)await (await caches.open('LumosPDF')).delete(new URL('./LumosPDF/'+arg+'.pdf',location.href))
    return transact(['pdf'],'readwrite',s=>s.delete(arg))
   }
   case 'pdfKeys':return transact(['pdf'],'readonly',s=>s.getAllKeys())
   case 'pdf':{
    const bytes=await transact(['pdf'],'readonly',s=>s.get(arg))
    if(!bytes?.byteLength)throw Error('This PDF is missing on this iPad. Reconnect Drive and tap Sync now.')
    return bytes
   }
   case 'events':return transact(['events'],'readonly',s=>s.getAll(IDBKeyRange.lowerBound(arg,true)))
   case 'add':return transact(['events'],'readwrite',s=>{for(const e of arg)s.add(row(e))})
   case 'save':return this.exportFile(arg)
   case 'auth':return this.authorize(arg)
   default:throw Error('Unavailable on iPad')
  }
 }}
})()
