const base=new URL('./',location.href)
const digest='__HASH__',table=__TABLE__
const prefix='lumos:'+base.pathname+':',name=prefix+digest+'-v1'
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const r=await fetch('./reader-'+digest+'.bin',{cache:'reload'})
 if(!r.ok)throw Error('Reader unavailable')
 const bytes=await r.arrayBuffer()
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('')
 if(hash!==digest)throw Error('Incomplete reader download')
 const data=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 if(data.byteLength!==table.at(-1)[2])throw Error('Incomplete library')
 const cache=await caches.open(name)
 for(let i=0;i<table.length;i+=12){
  await Promise.all(table.slice(i,i+12).map(([file,start,end,type])=>cache.put(new URL(file,base).href,new Response(data.slice(start,end),{headers:{'Content-Type':type}}))))
 }
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==name)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(base.href))return
 const path=u.pathname.slice(base.pathname.length)||'index.html'
 if(!table.some(x=>x[0]===path))return
 e.respondWith(caches.open(name).then(async c=>(await c.match(new URL(path,base).href))||Response.error()))
})
