import * as mu from './mupdf.js'

// Only recode ordinary, opaque RGB photos. Never rasterize the page.
function optimizeImage(doc,ref){
 const get=k=>ref.get(k)
 if(!ref.isStream()||get('Subtype').valueOf()!=='Image')return
 const space=get('ColorSpace').resolve()
 if(space.valueOf()!=='DeviceRGB'&&!(space.isArray()&&space.get(0).valueOf()==='ICCBased'&&space.get(1).get('N').valueOf()===3))return
 const width=get('Width').valueOf(),height=get('Height').valueOf()
 if(width*height<250000||width*height>16000000||get('BitsPerComponent').valueOf()!==8)return
 if(['Mask','SMask','Decode','ImageMask','Alternates','SMaskInData'].some(k=>!get(k).isNull()))return
 if(!['DCTDecode','FlateDecode'].includes(get('Filter').valueOf()))return
 let image,pix
 try{
  image=doc.loadImage(ref)
  pix=image.toPixmap()
  if(pix.getNumberOfComponents()!==3)return
  const jpeg=pix.asJPEG(76)
  if(jpeg.length>=get('Length').valueOf()*.95)return
  ref.put('Filter',doc.newName('DCTDecode'))
  ref.delete('DecodeParms')
  ref.writeRawStream(jpeg)
 }finally{pix?.destroy();image?.destroy()}
}
export function compressData(bytes,photos){
 const doc=new mu.PDFDocument(bytes)
 let buf
 try{
  if(doc.needsPassword()||!doc.getTrailer().get('Encrypt').isNull())throw Error('This PDF is protected.')
  for(let i=1;i<doc.countObjects();i++){
   const ref=doc.newIndirect(i)
   try{
    if(ref.get('Type').valueOf()==='Sig'||!ref.get('ByteRange').isNull())throw Error('Signed PDFs are kept unchanged.')
    if(photos)optimizeImage(doc,ref)
   }finally{ref.destroy()}
  }
  buf=doc.saveToBuffer('garbage=deduplicate,compress,compress-images,compress-fonts')
  const result=buf.asUint8Array()
  if(result.length>=bytes.byteLength)return null
  const check=new mu.PDFDocument(result)
  try{if(check.countPages()!==doc.countPages())throw Error('Page count changed.')}finally{check.destroy()}
  return result.slice()
 }finally{buf?.destroy();doc.destroy()}
}
if(typeof document==='undefined'&&typeof self!=='undefined'){
self.onmessage=({data})=>{
 try{
  const bytes=compressData(data.bytes,data.photos)
  self.postMessage({bytes},bytes?[bytes.buffer]:[])
 }catch(e){self.postMessage({error:e.message})}
}
self.postMessage({ready:true})
}
