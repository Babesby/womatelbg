// Download the actual rendered Canopy handbook, not a separately typeset print view.
// html2pdf uses the existing DOM and CSS, preserving its on-screen layout.
let pdfLoader;
function loadPdfEngine(){
 if(window.html2pdf)return Promise.resolve(window.html2pdf);
 if(!pdfLoader)pdfLoader=new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src='https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.2/html2pdf.bundle.min.js';
  script.crossOrigin='anonymous';
  script.onload=()=>window.html2pdf?resolve(window.html2pdf):reject(Error('PDF engine unavailable'));
  script.onerror=()=>reject(Error('Unable to load PDF engine. Check your connection.'));
  document.head.appendChild(script);
 }).catch(error=>{pdfLoader=null;throw error});
 return pdfLoader;
}
export async function downloadSessionGuide(row,element){
 if(!row?.body)throw Error('Document content is unavailable.');
 if(!element)throw Error('The handbook preview must be visible to download its PDF.');
 const engine=await loadPdfEngine();
 const clone=element.cloneNode(true);
 const stage=document.createElement('div');
 stage.style.cssText='position:absolute;left:0;top:0;width:760px;background:#fff;z-index:-1;pointer-events:none;';
 clone.style.width='760px';
 clone.style.maxWidth='760px';
 clone.style.margin='0';
 clone.style.boxSizing='border-box';
 // Remove viewport-driven sizing and horizontal scroll from the export copy.
 clone.style.padding='28px';
 clone.style.margin='0';
 clone.style.overflow='visible';
 clone.style.border='0';
 clone.style.borderRadius='0';
 for(const table of clone.querySelectorAll('.hostSheetTableWrap')){table.style.overflow='visible';table.style.width='100%'}
 for(const img of clone.querySelectorAll('img')){
  try{
   const url=new URL(img.getAttribute('src'),window.location.origin);
   if(url.origin===window.location.origin){
    const response=await fetch(url.href);
    if(response.ok){
     const blob=await response.blob();
     img.src=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob)});
    }
   }
  }catch(e){console.warn('Handbook logo could not be embedded',e)}
 }
 stage.appendChild(clone);
 document.body.appendChild(stage);
 try{
  await Promise.all(Array.from(clone.querySelectorAll('img')).map(img=>img.complete?Promise.resolve():new Promise(resolve=>{img.onload=resolve;img.onerror=resolve})));
  const filename='WOMATE-'+String(row.id||'handbook').replace(/[^a-z0-9-]/gi,'-')+'-v'+String(row.version||1)+'.pdf';
  await engine().set({
   margin:[8,8,8,8],filename,
   image:{type:'jpeg',quality:0.98},
   html2canvas:{scale:2,useCORS:true,backgroundColor:'#ffffff',windowWidth:760,scrollX:0,scrollY:0},
   jsPDF:{unit:'mm',format:'a4',orientation:'portrait'},
   pagebreak:{mode:['css','legacy'],avoid:['tr','.hostSheetBrand']}
  }).from(clone).save();
 }finally{stage.remove()}
}
