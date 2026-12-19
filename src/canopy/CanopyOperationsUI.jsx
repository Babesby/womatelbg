import React from 'react';
import {Search,ChevronLeft,ChevronRight} from 'lucide-react';
import './canopyOperationsUI.css';

export function OperationsSearch({value,onChange,label='Search records',placeholder='Search',disabled=false}){
 return <label className="c27-search co-search"><Search size={17} aria-hidden="true"/><input aria-label={label} type="search" placeholder={placeholder} value={value} onChange={e=>onChange(e.target.value)} disabled={disabled}/></label>;
}
export function OperationsPages({page,setPage,total,size=25}){
 const last=Math.max(0,Math.ceil(total/size)-1),current=Math.min(page,last);
 return <div className="co-pagination"><span>{total?current*size+1:0}–{Math.min((current+1)*size,total)} of {total}</span><div><button type="button" aria-label="Previous page" disabled={current===0} onClick={()=>setPage(current-1)}><ChevronLeft size={17}/></button><button type="button" aria-label="Next page" disabled={current>=last} onClick={()=>setPage(current+1)}><ChevronRight size={17}/></button></div></div>;
}
export function communicationCategory(){
 const hash=window.location.hash.slice(1);
 return ['complaints','reminders','admissions'].includes(hash)?hash:'warnings';
}
export function CommunicationTabs({value,onChange,admissions=false}){
 const tabs=[['warnings','Warnings & feedback'],['complaints','Complaints'],['reminders','Reminders'],...(admissions?[['admissions','Admissions email']]:[])];
 return <nav className="canopyCommsTabs co-tabs" aria-label="Communication category">{tabs.map(([id,label])=><button type="button" key={id} aria-pressed={value===id} onClick={()=>onChange(id)}>{label}</button>)}</nav>;
}


export function OperationsRecords({rows=[],columns,rowKey=r=>r.id||r.user_id,searchText=r=>Object.values(r).filter(v=>typeof v==='string').join(' '),details,empty='No matching records',size=25,filters,toolbar,loading=false}){
 const [query,setQuery]=React.useState(''),[page,setPage]=React.useState(0),[expanded,setExpanded]=React.useState('');
 const filtered=rows.filter(r=>String(searchText(r)||'').toLowerCase().includes(query.trim().toLowerCase()));
 const current=Math.min(page,Math.max(0,Math.ceil(filtered.length/size)-1));
 return <section className="c27-list co-records"><div className="c27-filterBar"><OperationsSearch value={query} onChange={v=>{setQuery(v);setPage(0);setExpanded('')}}/>{filters}{toolbar}</div><div className="c27-listTableWrap"><table className="c27-listTable"><thead><tr>{columns.map(c=><th key={c.label}>{c.label}</th>)}{details&&<th>Details</th>}</tr></thead><tbody>{filtered.slice(current*size,(current+1)*size).map(r=>{const key=rowKey(r);return <React.Fragment key={key}><tr>{columns.map(c=><td key={c.label} data-label={c.label}>{c.render?c.render(r):r[c.key]??'—'}</td>)}{details&&<td><button className="co-button" type="button" aria-expanded={expanded===key} onClick={()=>setExpanded(expanded===key?'':key)}>{expanded===key?'Close':'View'}</button></td>}</tr>{details&&expanded===key&&<tr className="c27-expandedRow"><td colSpan={columns.length+1}><div className="c27-expanded">{details(r)}</div></td></tr>}</React.Fragment>})}{!filtered.length&&<tr><td colSpan={columns.length+(details?1:0)} className="c27-empty">{loading?'Loading…':empty}</td></tr>}</tbody></table></div><OperationsPages page={current} setPage={v=>{setPage(v);setExpanded('')}} total={filtered.length} size={size}/></section>;
}
export function OperationsMetrics({items}){return <div className="co-compactMetrics">{items.map(([label,value])=><div key={label}><strong>{value??'—'}</strong><span>{label}</span></div>)}</div>}
export function OperationsTabs({items,value,onChange}){return <nav className="co-tabs co-compactTabs" aria-label="View">{items.map(([id,label])=><button type="button" key={id} aria-pressed={value===id} onClick={()=>onChange(id)}>{label}</button>)}</nav>}
