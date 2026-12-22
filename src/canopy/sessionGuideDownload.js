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
// Print the same styled handbook shown in Canopy. Browser Save as PDF preserves
// the DOM, table structure, branding and print pagination instead of re-typesetting.
export function downloadSessionGuide(row){
 if(!row?.body)throw Error('Document content is unavailable.');
 const popup=window.open('','_blank');
 if(!popup)throw Error('Allow pop-ups for WOMATE to open the PDF print view.');
 const isSession=/^(host|coordinator|speaker)-session-0[1-5]$/.test(row.id);
 const module=row.id.slice(-2);
 const role=row.id.startsWith('speaker-')?'GUEST SPEAKER / EXPERT':row.id.startsWith('coordinator-')?'LEARNING EXPERIENCE COORDINATOR':'HOST COORDINATOR';
 const printable=sessionGuideHtml(row)
  .replace(/<header>[\\s\\S]*?<\\/header>/, '<header class="printBrand"><img src="/assets/img/logo.svg" alt="WOMATE — Women in Climate"><span>DRIVING INCLUSIVE CLIMATE ACTION<br>WITH TECHNOLOGY</span></header><div class="printKicker">SHE LEADS ASIA 2027'+(isSession?' · MODULE '+esc(module)+' · '+esc(role):'')+'</div>')
  .replace(/<footer>[\\s\\S]*?<\\/footer>/, '<footer>WOMATE — Women in Climate · Knowledge · Technology · Community</footer>')
  .replace('</style>', `</style><style>
  body{background:#fff;color:#26483f;font:15px/1.65 Arial,sans-serif}
  main{max-width:900px;margin:0 auto;padding:48px;border:1px solid #d8e6e0;box-sizing:border-box}
  .printBrand{display:flex;align-items:center;justify-content:space-between;border:0;padding:0;margin:0 0 28px}
  .printBrand img{width:215px;height:auto;max-width:45%;object-fit:contain}
  .printBrand span{text-align:right;font-size:12px;font-weight:750;color:#0e4d4a;line-height:1.4}
  .printKicker{font-size:11px;font-weight:750;letter-spacing:.07em;color:#0e4d4a;margin-bottom:8px}
  h1{font-size:34px;line-height:1.15;letter-spacing:-.025em;margin:0 0 18px;color:#073b39}
  h1+p{background:#eef5f1;border-left:7px solid #c6ff52;padding:10px 12px;font-size:13px;font-weight:700;margin:12px 0 18px}
  h2{background:#0e4d4a;color:#fff;font-size:15px;text-transform:uppercase;letter-spacing:.03em;line-height:1.4;padding:10px 14px;margin:28px 0 14px;border-radius:2px}
  h3{color:#0e4d4a;font-size:16px;margin:20px 0 9px}
  p{font-size:15px;line-height:1.65;margin:8px 0}
  .bullet{padding-left:17px;margin:7px 0}
  table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:13px;line-height:1.5;margin:14px 0 22px}
  th,td{border:1px solid #c1d9d0;text-align:left;vertical-align:top;padding:9px 12px;color:#26483f}
  thead th{background:#0e4d4a;color:#fff}
  tbody th{background:#e8f2ef;color:#0e4d4a;width:34%}
  footer{border-top:1px solid #c1d9d0;font-size:11px;color:#0e4d4a;margin-top:32px}
  @page{size:A4;margin:14mm}
  @media print{body{margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}main{border:0;padding:0;margin:0;max-width:none}tr,blockquote{break-inside:avoid}h1,h2,h3{break-after:avoid}.printBrand{break-inside:avoid}}
  </style>`);
 popup.document.open();popup.document.write(printable);popup.document.close();
 popup.onload=()=>{popup.focus();popup.print()};
}
