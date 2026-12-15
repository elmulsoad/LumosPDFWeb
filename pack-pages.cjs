// Keep Pages transfers small and check the compressed reader before installing.
const fs=require('node:fs'),crypto=require('node:crypto'),zlib=require('node:zlib')
const read=f=>fs.readFileSync(f,'utf8')
const put=(f,data)=>fs.writeFileSync('public/'+f,data)
fs.mkdirSync('public',{recursive:true})
const manifest=JSON.parse(read('manifest.webmanifest'))
manifest.start_url='./index.html'
put('versions.json',read('versions.json'))
put('manifest.webmanifest',JSON.stringify(manifest))
for(const icon of ['icon192.png','icon512.png'])put(icon,fs.readFileSync(icon))
const assets=JSON.parse(read('sw.js').match(/^const assets=(\[.*?\])\.map/m)[1])
// Safari may request a dedicated worker directly from the network.
fs.mkdirSync('public/vendor',{recursive:true})
fs.copyFileSync('vendor/pdf.worker.min.mjs','public/vendor/pdf.worker.min.mjs')
// Safari can reject both Worker construction and a later dynamic module import.
 // Keep PDF.js's normal background path, but embed the matching fallback in the reader.
const worker=read('vendor/pdf.worker.min.mjs').trimEnd()
const suffix='globalThis.pdfjsWorker={WorkerMessageHandler};export{WorkerMessageHandler};'
if(!worker.endsWith(suffix)||!read('vendor/pdf.min.mjs').includes('static get _setupFakeWorkerGlobal'))throw Error('Review PDF.js fallback for this version')
const fallback='\nfunction localPdfHandler(){\n'+worker.slice(0,-suffix.length)+'\nreturn WorkerMessageHandler;\n}\n'
const install="let localPdfPromise; Object.defineProperty(pdf.PDFWorker,'_setupFakeWorkerGlobal',{get(){return localPdfPromise??=Promise.resolve().then(localPdfHandler)}})\n"
const app=read('app.js').trimEnd()
if(!app.endsWith('start()'))throw Error('Reader startup changed')
const bundled=Buffer.from(app.slice(0,-7)+fallback+install+'start()\n')
const buffers=[],table=[]
let offset=0
for(const path of assets){
 const data=path==='app.js'?bundled:fs.readFileSync(path==='manifest.webmanifest'?'public/'+path:path)
 const ext=path.split('.').pop()
 const type=({html:'text/html; charset=utf-8',js:'text/javascript',mjs:'text/javascript',wasm:'application/wasm',png:'image/png',css:'text/css',webmanifest:'application/manifest+json'})[ext]||'application/octet-stream'
 table.push([path,offset,offset+data.length,type])
 offset+=data.length
 buffers.push(data)
}
const pack=zlib.gzipSync(Buffer.concat(buffers),{level:9})
const digest=crypto.createHash('sha256').update(pack).digest('hex')
put('reader-'+digest+'.bin',pack)
put('sw.js',read('pages-worker.js').replace('__HASH__',digest).replace('__TABLE__',JSON.stringify(table)))
put('index.html',read('pages-start.html'))
