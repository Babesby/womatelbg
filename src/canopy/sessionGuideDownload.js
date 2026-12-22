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
 stage.style.cssText='position:fixed;left:-20000px;top:0;width:900px;background:#fff;z-index:-1;';
 clone.style.width='900px';
 clone.style.maxWidth='900px';
 clone.style.margin='0';
 clone.style.boxSizing='border-box';
 stage.appendChild(clone);
 document.body.appendChild(stage);
 try{
  await Promise.all(Array.from(clone.querySelectorAll('img')).map(img=>img.complete?Promise.resolve():new Promise(resolve=>{img.onload=resolve;img.onerror=resolve})));
  const filename='WOMATE-'+String(row.id||'handbook').replace(/[^a-z0-9-]/gi,'-')+'-v'+String(row.version||1)+'.pdf';
  await engine().set({
   margin:[8,8,8,8],filename,
   image:{type:'jpeg',quality:0.98},
   html2canvas:{scale:2,useCORS:true,backgroundColor:'#ffffff',windowWidth:950,scrollX:0,scrollY:0},
   jsPDF:{unit:'mm',format:'a4',orientation:'portrait'},
   pagebreak:{mode:['css','legacy'],avoid:['tr','.hostSheetBrand','.hostSheetSection']}
  }).from(clone).save();
 }finally{stage.remove()}
}
