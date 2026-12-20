import React from 'react';
import './hostSessionSheet.css';

const splitRow=line=>line.trim().slice(1,-1).split('|').map(cell=>cell.trim());
export default function HostSessionSheet({body,module,role='HOST COORDINATOR',primaryHeading=false}){
 const lines=String(body||'').split(/\r?\n/).filter(line=>line.trim());
 const blocks=[];
 const Title=primaryHeading?'h1':'h2';
 for(let i=0;i<lines.length;){
  const line=lines[i];
  if(line.startsWith('|')&&line.endsWith('|')){
   const rows=[];
   while(i<lines.length&&lines[i].startsWith('|')&&lines[i].endsWith('|')){
    const cells=splitRow(lines[i++]);
    if(!cells.every(cell=>/^:?-+:?$/.test(cell)))rows.push(cells);
   }
   if(rows.length)blocks.push(<div className="hostSheetTableWrap" key={i}><table><thead><tr>{rows[0].map((cell,j)=><th scope="col" key={j}>{cell}</th>)}</tr></thead><tbody>{rows.slice(1).map((row,k)=><tr key={k}>{row.map((cell,j)=>j===0?<th scope="row" key={j}>{cell}</th>:<td key={j}>{cell}</td>)}</tr>)}</tbody></table></div>);
   continue;
  }
  const key=i++;
  if(line.startsWith('# '))blocks.push(<Title className="hostSheetTitle" key={key}>{line.slice(2)}</Title>);
  else if(line.startsWith('## '))blocks.push(<h3 className="hostSheetSection" key={key}>{line.slice(3)}</h3>);
  else if(line.startsWith('### '))blocks.push(<h4 key={key}>{line.slice(4)}</h4>);
  else if(line.startsWith('> '))blocks.push(<blockquote key={key}>{line.slice(2)}</blockquote>);
  else if(line.startsWith('- '))blocks.push(<p className="hostSheetBullet" key={key}>{line.slice(2)}</p>);
  else if(/^\d+\. /.test(line)){const [n,...rest]=line.split(' ');blocks.push(<div className="hostSheetStep" key={key}><span>{n.slice(0,-1)}</span><p>{rest.join(' ')}</p></div>);}
  else blocks.push(<p key={key}>{line}</p>);
 }
 return <article className="hostSheet"><div className="hostSheetBrand"><img src="/assets/img/logo.svg" alt="WOMATE — Women in Climate"/><span>Driving inclusive climate action<br/>with technology</span></div><div className="hostSheetKicker">SHE LEADS ASIA 2027{module?' · MODULE '+module:''} · {role}</div>{blocks}<div className="hostSheetEnd"><strong>WOMATE — Women in Climate</strong><span>Knowledge · Technology · Community</span></div></article>
}
