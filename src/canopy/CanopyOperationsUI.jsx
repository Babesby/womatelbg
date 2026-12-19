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
