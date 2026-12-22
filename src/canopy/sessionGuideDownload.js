// Standalone printable guide for private sharing. Do not include applicant data.
const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
export function sessionGuideHtml(row){
 const lines=String(row.body||'').split(/\r?\n/),blocks=[];
 for(let i=0;i<lines.length;){
  const line=lines[i++].trim();if(!line)continue;
  if(line.startsWith('|')&&line.endsWith('|')){
   const table=[];let current=line;
   do{const cells=current.slice(1,-1).split('|').map(v=>v.trim());if(!cells.every(v=>/^:?-+:?$/.test(v)))table.push(cells);current=lines[i]?.trim()||'';if(!current.startsWith('|')||!current.endsWith('|'))break;i++;}while(true);
   if(table.length)blocks.push('<table><thead><tr>'+table[0].map(c=>'<th scope="col">'+esc(c)+'</th>').join('')+'</tr></thead><tbody>'+table.slice(1).map(r=>'<tr>'+r.map((c,j)=>j===0?'<th scope="row">'+esc(c)+'</th>':'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table>');
  }else if(line.startsWith('# '))blocks.push('<h1>'+esc(line.slice(2))+'</h1>');
  else if(line.startsWith('## '))blocks.push('<h2>'+esc(line.slice(3))+'</h2>');
  else if(line.startsWith('### '))blocks.push('<h3>'+esc(line.slice(4))+'</h3>');
  else if(line.startsWith('> '))blocks.push('<blockquote>'+esc(line.slice(2))+'</blockquote>');
  else if(line.startsWith('- '))blocks.push('<p class="bullet">• '+esc(line.slice(2))+'</p>');
  else blocks.push('<p>'+esc(line)+'</p>');
 }
 return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(row.title)+'</title><style>body{margin:0;background:#edf3ee;color:#173d35;font:15px/1.65 Arial,sans-serif;overflow-wrap:anywhere}main{max-width:780px;margin:32px auto;background:#fff;padding:36px 44px}header{border-bottom:4px solid #b8ef50;padding-bottom:18px;margin-bottom:24px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}header b{font-size:28px;letter-spacing:-.05em;color:#073b39}header small{color:#345b50}h1{font-size:32px;line-height:1.15;color:#073b39}h2{font-size:17px;background:#0e4d4a;color:white;padding:10px 14px;margin-top:30px;break-after:avoid}h3{color:#0e4d4a;font-size:16px;break-after:avoid}p{margin:9px 0}.bullet{padding-left:12px}table{width:100%;border-collapse:collapse;table-layout:fixed;margin:14px 0;font-size:14px}td,th{padding:9px;border:1px solid #c1d9d0;text-align:left;vertical-align:top}thead th{background:#0e4d4a;color:white}tbody th{background:#e8f2ef;width:34%}blockquote{margin:16px 0;background:#f2f8e9;border-left:5px solid #b8ef50;padding:14px}footer{margin-top:32px;border-top:1px solid #c1d9d0;padding-top:14px;font-size:13px}.draft{background:#fff1cf;padding:10px;color:#684800;font-weight:bold}@media(max-width:600px){main{margin:0;padding:20px}h1{font-size:26px}td,th{padding:7px}}@media print{body{background:white}main{margin:0;padding:0;max-width:none}h2,th,blockquote{print-color-adjust:exact;-webkit-print-color-adjust:exact}tr{break-inside:avoid}header{break-after:avoid}@page{margin:14mm}}</style></head><body><main><header><b>WOMATE<span style="color:#75a931">.</span></b><small>Women in Climate · She Leads Asia 2027<br>Version '+esc(row.version)+' · '+esc(row.status)+'</small></header>'+(row.status!=='approved'?'<p class="draft">DRAFT — not approved for distribution</p>':'')+blocks.join('')+'<footer><strong>WOMATE — Women in Climate</strong><br>womate.org · womatead@gmail.com</footer></main></body></html>';
}
// Export the actual document as a PDF, not an HTML or text attachment.
// Canvas-based pages preserve the official logo without third-party PDF dependencies.
const loadLogo=()=>new Promise(resolve=>{
 const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>resolve(null);
 image.src='/assets/img/logo.svg';
});
const byteString=bytes=>{let out='';for(let i=0;i<bytes.length;i+=8192)out+=String.fromCharCode(...bytes.subarray(i,i+8192));return out};
function pdfFromJpegs(images){
 const encoder=new TextEncoder(),chunks=[],offsets=[0];let length=0;
 const push=x=>{const b=typeof x==='string'?encoder.encode(x):x;chunks.push(b);length+=b.length};
 const obj=(n,body)=>{offsets[n]=length;push(n+' 0 obj\\n');push(body);push('\\nendobj\\n')};
 push('%PDF-1.4\\n');
 const count=2+images.length*3;
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
 obj(2,'<< /Type /Pages /Count '+images.length+' /Kids ['+images.map((_,i)=>(3+i*3)+' 0 R').join(' ') +'] >>');
 images.forEach((bytes,i)=>{
  const page=3+i*3,img=page+1,content=page+2;
  obj(page,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im'+i+' '+img+' 0 R >> >> /Contents '+content+' 0 R >>');
  offsets[img]=length;push(img+' 0 obj\\n<< /Type /XObject /Subtype /Image /Width 1190 /Height 1684 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+bytes.length+' >>\\nstream\\n');push(bytes);push('\\nendstream\\nendobj\\n');
  const stream='q 595 0 0 842 0 0 cm /Im'+i+' Do Q';
  obj(content,'<< /Length '+stream.length+' >>\\nstream\\n'+stream+'\\nendstream');
 });
 const xref=length;push('xref\\n0 '+(count+1)+'\\n0000000000 65535 f \\n');
 for(let i=1;i<=count;i++)push(String(offsets[i]).padStart(10,'0')+' 00000 n \\n');
 push('trailer\\n<< /Size '+(count+1)+' /Root 1 0 R >>\\nstartxref\\n'+xref+'\\n%%EOF');
 return new Blob(chunks,{type:'application/pdf'});
}
export async function downloadSessionGuide(row){
 if(!row||!row.body)throw Error('Document content is unavailable.');
 const logo=await loadLogo(),canvas=document.createElement('canvas');
 canvas.width=1190;canvas.height=1684;
 const ctx=canvas.getContext('2d');if(!ctx)throw Error('PDF rendering is not supported in this browser.');
 const pages=[];let y=0;
 const ink='#173d35',left=92,right=1098;
 const font=(size,bold=false)=>{ctx.font=(bold?'bold ':'')+size+'px Arial, sans-serif'};
 const page=()=>{ctx.fillStyle='#fff';ctx.fillRect(0,0,1190,1684);y=92;
  if(logo){const w=156,h=w*logo.naturalHeight/logo.naturalWidth;ctx.drawImage(logo,left,y,w,h);y+=Math.max(h,78)+22}
  else {font(30,true);ctx.fillStyle=ink;ctx.fillText('WOMATE',left,y+38);y+=92}
  ctx.fillStyle=ink;font(19,true);ctx.fillText('SHE LEADS ASIA 2027',left,y+12);y+=38;
  ctx.fillStyle='#cdebd8';ctx.fillRect(left,y,right-left,3);y+=38;
  if(row.status!=='approved'){ctx.fillStyle='#8c5a00';font(19,true);ctx.fillText('DRAFT — NOT APPROVED FOR DISTRIBUTION',left,y);y+=40}
 };
 const finish=()=>{ctx.fillStyle='#e2e9e5';ctx.fillRect(left,1585,right-left,2);ctx.fillStyle=ink;font(16);ctx.fillText('WOMATE — Women in Climate  |  womate.org',left,1617);
  const base64=canvas.toDataURL('image/jpeg',0.92).split(',')[1],binary=atob(base64),bytes=new Uint8Array(binary.length);
  for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);pages.push(bytes)};
 const ensure=h=>{if(y+h>1550){finish();page()}};
 const line=(value,size=22,bold=false,indent=0,color=ink)=>{
  font(size,bold);const words=String(value).split(/\\s+/);let part='';
  const emit=()=>{ensure(size*1.55);ctx.fillStyle=color;ctx.fillText(part,left+indent,y);y+=size*1.55;part=''};
  for(const word of words){const test=part?part+' '+word:word;if(ctx.measureText(test).width>right-left-indent&&part)emit();part=part?part+' '+word:word}
  if(part)emit();
 };
 page();
 const lines=String(row.body).split(/\\r?\\n/);
 for(let i=0;i<lines.length;i++){
  const t=lines[i].trim();if(!t){y+=12;continue}
  if(/^\\|.*\\|$/.test(t)){
   const cells=t.slice(1,-1).split('|').map(v=>v.trim());
   if(cells.every(v=>/^:?-+:?$/.test(v)))continue;
   ensure(68);ctx.fillStyle='#f0f6f2';ctx.fillRect(left,y-23,right-left,60);
   line(cells.join('  |  '),18,i===0,8);y+=10;continue;
  }
  if(t.startsWith('# ')){ensure(88);y+=16;line(t.slice(2),36,true);y+=18}
  else if(t.startsWith('## ')){ensure(72);y+=15;line(t.slice(3),27,true);y+=12}
  else if(t.startsWith('### ')){ensure(60);y+=12;line(t.slice(4),23,true);y+=8}
  else if(t.startsWith('- '))line('• '+t.slice(2),21,false,15);
  else line(t,21);
 }
 finish();
 const pdf=pdfFromJpegs(pages),url=URL.createObjectURL(pdf),a=document.createElement('a');
 a.href=url;a.download=String(row.title||row.id).replace(/[^a-z0-9 -]/gi,'').trim().replace(/\\s+/g,'-')+(row.status==='approved'?'':'-DRAFT')+'.pdf';
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
