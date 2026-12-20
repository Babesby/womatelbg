import React from 'react';
import {Search,X,ChevronLeft,ChevronRight} from 'lucide-react';
import './Canopy2027AdminTables.css';
import './canopyOperationsUI.css';

export function OperationsSearch({value='',onChange,label='Search records',disabled=false}){
 const [open,setOpen]=React.useState(false), input=React.useRef(null), trigger=React.useRef(null), id=React.useId();
 const expanded=open||Boolean(value);
 function close(){onChange('');setOpen(false);trigger.current?.focus()}
 React.useEffect(()=>{if(open)input.current?.focus()},[open]);
 return <div className={'co-iconSearch'+(expanded?' is-expanded':'')}><button ref={trigger} type="button" className="co-button co-searchTrigger" aria-label={label} title={label} aria-expanded={expanded} aria-controls={expanded?id:undefined} disabled={disabled} onClick={()=>{setOpen(true);input.current?.focus()}}><Search size={18} aria-hidden="true"/></button>{expanded&&<><input id={id} ref={input} aria-label={label} type="search" value={value} onChange={e=>onChange(e.target.value)} onKeyDown={e=>{if(e.key==='Escape'){e.preventDefault();close()}}} disabled={disabled}/><button type="button" className="co-searchClear" aria-label="Clear and close search" title="Clear search" onClick={close}><X size={15}/></button></>}</div>;
}
export function OperationsPages({page,setPage,total,size=25}){
 const last=Math.max(0,Math.ceil(total/size)-1),current=Math.min(page,last);
 return <div className="co-pagination"><span>{total?current*size+1:0}–{Math.min((current+1)*size,total)} of {total}</span><div><button type="button" aria-label="Previous page" disabled={current===0} onClick={()=>setPage(current-1)}><ChevronLeft size={17}/></button><button type="button" aria-label="Next page" disabled={current>=last} onClick={()=>setPage(current+1)}><ChevronRight size={17}/></button></div></div>;
}
export function communicationCategory(){
 const hash=window.location.hash.slice(1);
 return ['complaints','reminders','admissions'].includes(hash)?hash:'warnings';
}
export function CommunicationTabs({value,onChange,admissions=false,moduleScoped=false}){
 const tabs=[['warnings','Warnings & feedback'],...(!moduleScoped?[['complaints','Complaints']]:[]),['reminders','Reminders'],...(admissions?[['admissions','Admissions email']]:[])];
 return <nav className="canopyCommsTabs co-tabs" aria-label="Communication category">{tabs.map(([id,label])=><button type="button" key={id} aria-pressed={value===id} onClick={()=>onChange(id)}>{label}</button>)}</nav>;
}


export function OperationsRecords({rows=[],columns,rowKey=r=>r.id||r.user_id,searchText=r=>Object.values(r).filter(v=>typeof v==='string').join(' '),details,empty='No matching records',size=25,filters,toolbar,extraControls,loading=false,error='',query:controlledQuery,onQueryChange,searchLabel='Search records',className=''}){
 const [localQuery,setLocalQuery]=React.useState(''),[page,setPage]=React.useState(0),[expanded,setExpanded]=React.useState('');
 const query=controlledQuery??localQuery;
 const setQuery=v=>{if(onQueryChange)onQueryChange(v);else setLocalQuery(v)};
 const filtered=rows.filter(r=>String(searchText(r)||'').toLowerCase().includes(query.trim().toLowerCase()));
 React.useEffect(()=>{setPage(0);setExpanded('')},[rows.length,query]);
 const current=Math.min(page,Math.max(0,Math.ceil(filtered.length/size)-1));
 return <section className={'c27-list co-records '+className}><div className="c27-filterBar"><OperationsSearch label={searchLabel} value={query} onChange={v=>{setQuery(v);setPage(0);setExpanded('')}}/>{filters}{toolbar}</div>{extraControls}<div className="c27-listTableWrap"><table className="c27-listTable co-responsiveRecords"><thead><tr>{columns.map(c=><th key={c.label}>{c.label}</th>)}{details&&<th>Details</th>}</tr></thead><tbody>{filtered.slice(current*size,(current+1)*size).map(r=>{const key=rowKey(r);return <React.Fragment key={key}><tr>{columns.map(c=><td key={c.label} data-label={c.label}>{c.render?c.render(r):r[c.key]??'—'}</td>)}{details&&<td className="c27-rowAction"><button className="co-button" type="button" aria-expanded={expanded===key} onClick={()=>setExpanded(expanded===key?'':key)}>{expanded===key?'Close':'View'}</button></td>}</tr>{details&&expanded===key&&<tr className="c27-expandedRow"><td colSpan={columns.length+1}><div className="c27-expanded">{details(r)}</div></td></tr>}</React.Fragment>})}{!filtered.length&&<tr className="c27-emptyRow"><td colSpan={columns.length+(details?1:0)} className="c27-empty">{loading?'Loading…':error?'Records unavailable — retry to load':empty}</td></tr>}</tbody></table></div><OperationsPages page={current} setPage={v=>{setPage(v);setExpanded('')}} total={filtered.length} size={size}/></section>;
}
export function OperationsMetrics({items}){return <div className="co-compactMetrics">{items.map(([label,value])=><div key={label}><strong>{value??'—'}</strong><span>{label}</span></div>)}</div>}
export function OperationsTabs({items,value,onChange}){return <nav className="co-tabs co-compactTabs" aria-label="View">{items.map(([id,label])=><button type="button" key={id} aria-pressed={value===id} onClick={()=>onChange(id)}>{label}</button>)}</nav>}

// Presentation-only normalisation. Never rewrite a learner's stored country.
export function countryLabel(value){
 const name=String(value||'').replace(/[\u{1F1E6}-\u{1F1FF}]/gu,'').trim().replace(/\s+/g,' ');
 if(!name)return '';
 const key=name.toLocaleLowerCase('en');
 const aliases={'the gambia':'Gambia','gambia':'Gambia','the united republic of tanzania':'Tanzania','united republic of tanzania':'Tanzania','tanzania':'Tanzania','bénin':'Benin','benin':'Benin','ghana':'Ghana','uganda':'Uganda','malawi':'Malawi','sierra leone':'Sierra Leone','papua new guinea':'Papua New Guinea','south africa':'South Africa'};
 return aliases[key]||name.toLocaleLowerCase('en').replace(/(^|[\s-])\p{L}/gu,m=>m.toLocaleUpperCase('en'));
}
export function OperationsCountry({rows,value,onChange}){
 const countries=[...new Set(rows.map(r=>countryLabel(r.country)).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
 return <select className="co-filterSelect" aria-label="Country" value={value} onChange={e=>onChange(e.target.value)}><option value="all">All countries</option>{countries.map(c=><option key={c} value={c}>{c}</option>)}</select>;
}
