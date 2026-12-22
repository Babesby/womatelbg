// Export the same rendered handbook element that Admin previews.
// Rasterize the element itself (not an off-screen viewport) and slice the
// resulting canvas into A4 pages without horizontal offsets or blank pages.
let pdfLoader;
let canvasLoader;
function loadCanvasEngine(){
 if(window.html2canvas)return Promise.resolve(window.html2canvas);
 if(!canvasLoader)canvasLoader=new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src='https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
  script.crossOrigin='anonymous';
  script.onload=()=>window.html2canvas?resolve(window.html2canvas):reject(Error('Capture engine unavailable'));
  script.onerror=()=>reject(Error('Unable to load capture engine'));
  document.head.appendChild(script);
 }).catch(e=>{canvasLoader=null;throw e});
 return canvasLoader;
}
function loadPdfEngine(){
 if(window.html2pdf)return Promise.resolve(window.html2pdf);
 if(!pdfLoader)pdfLoader=new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src='https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.2/html2pdf.bundle.min.js';
  script.crossOrigin='anonymous';
  script.onload=()=>window.html2pdf?resolve(window.html2pdf):reject(Error('PDF engine unavailable'));
  script.onerror=()=>reject(Error('Unable to load PDF engine'));
  document.head.appendChild(script);
 }).catch(e=>{pdfLoader=null;throw e});
 return pdfLoader;
}
async function loadJsPdf(){
 if(window.jspdf?.jsPDF)return window.jspdf.jsPDF;
 await new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.2/jspdf.umd.min.js';
  script.crossOrigin='anonymous';
  script.onload=resolve;script.onerror=()=>reject(Error('Unable to load PDF writer'));
  document.head.appendChild(script);
 });
 if(!window.jspdf?.jsPDF)throw Error('PDF writer unavailable');
 return window.jspdf.jsPDF;
}
async function loadLogo(clone){
 for(const img of clone.querySelectorAll('img')){
  try{
   const url=new URL(img.getAttribute('src'),window.location.origin);
   if(url.origin!==window.location.origin)continue;
   const response=await fetch(url.href);
   if(!response.ok)continue;
   const blob=await response.blob();
   img.src=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob)});
  }catch(e){console.warn('Unable to embed handbook image',e)}
 }
}
export async function downloadSessionGuide(row,element){
 if(!row?.body)throw Error('Document content is unavailable.');
 if(!element)throw Error('Handbook preview must be visible to download.');
 await loadCanvasEngine();
 const clone=element.cloneNode(true);
 const stage=document.createElement('div');
 const width=760;
 stage.style.cssText='position:absolute;left:0;top:0;width:760px;z-index:2147483647;pointer-events:none;background:#fff;';
 clone.style.cssText+=';box-sizing:border-box;width:760px;max-width:760px;margin:0;padding:30px;border:0;border-radius:0;overflow:visible;';
 for(const table of clone.querySelectorAll('.hostSheetTableWrap')){table.style.overflow='visible';table.style.width='100%'}
 await loadLogo(clone);
 stage.appendChild(clone);
 document.body.appendChild(stage);
 try{
  await document.fonts?.ready;
  await Promise.all([...clone.querySelectorAll('img')].map(img=>img.complete?Promise.resolve():new Promise(resolve=>{img.onload=resolve;img.onerror=resolve})));
  // Capture the real DOM directly. html2pdf internally clones into a negative
  // offset container; that is what clipped the left side in previous exports.
  // Its bundled html2canvas is loaded above, but never call html2pdf().from().
  const capture=window.html2canvas;
  if(typeof capture!=='function')throw Error('Handbook capture engine unavailable.');
  const canvas=await capture(clone,{
   scale:2,useCORS:true,backgroundColor:'#ffffff',
   width:width,height:Math.ceil(clone.getBoundingClientRect().height),
   windowWidth:Math.max(window.innerWidth,width),
   scrollX:0,scrollY:-window.scrollY,
   logging:false
  });
  const jsPDF=await loadJsPdf();
  const pdf=new jsPDF({orientation:'portrait',unit:'mm',format:'a4'});
  const pageWidth=210,pageHeight=297,margin=9;
  const contentWidth=pageWidth-2*margin,contentHeight=pageHeight-2*margin;
  const sliceHeight=Math.max(1,Math.floor(canvas.width*contentHeight/contentWidth));
  let page=0;
  for(let y=0;y<canvas.height;y+=sliceHeight){
   const h=Math.min(sliceHeight,canvas.height-y);
   if(h<=2)break;
   const part=document.createElement('canvas');
   part.width=canvas.width;part.height=h;
   const ctx=part.getContext('2d');
   ctx.fillStyle='#fff';ctx.fillRect(0,0,part.width,part.height);
   ctx.drawImage(canvas,0,y,canvas.width,h,0,0,canvas.width,h);
   if(page++)pdf.addPage();
   pdf.addImage(part.toDataURL('image/jpeg',0.95),'JPEG',margin,margin,contentWidth,h*contentWidth/canvas.width);
  }
  if(!page)throw Error('Handbook rendered empty.');
  pdf.save('WOMATE-'+String(row.id||'handbook').replace(/[^a-z0-9-]/gi,'-')+'-v'+String(row.version||1)+'.pdf');
 }finally{stage.remove()}
}
