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
export function downloadSessionGuide(row){
 const url=URL.createObjectURL(new Blob([sessionGuideHtml(row)],{type:'text/html;charset=utf-8'})),a=document.createElement('a');
 a.href=url;a.download=row.id+'-v'+row.version+(row.status==='approved'?'':'-draft')+'.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
