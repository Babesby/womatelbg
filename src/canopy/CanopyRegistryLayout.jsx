import React,{useState} from 'react';
import {Download,RefreshCw} from 'lucide-react';
import {OperationsMetrics,OperationsRecords,OperationsCountry,countryLabel} from './CanopyOperationsUI';

export default function CanopyRegistryLayout({rows=[],metrics=[],columns,statuses,initialStatus='all',matchesStatus,searchText,exportRows,onRefresh,busy=false,error,note,rules,tester=false}){
 const [query,setQuery]=useState(''),[country,setCountry]=useState('all'),[status,setStatus]=useState(initialStatus);
 const filtered=rows.filter(r=>(country==='all'||countryLabel(r.country)===country)&&matchesStatus(r,status));
 const matching=filtered.filter(r=>String(searchText(r)||'').toLowerCase().includes(query.trim().toLowerCase()));
 return <section className="co-compactWorkspace co-registryWorkspace">
   <OperationsMetrics items={metrics}/>
   {error&&<p className="co-feedback" role="alert">{error}</p>}{note&&<p role="status" className="co-feedback">{note}</p>}
   <OperationsRecords className="co-registryRecords" key={status+'|'+country} rows={filtered} columns={columns} size={15} query={query} onQueryChange={setQuery} searchText={searchText} searchLabel="Search graduate candidates" loading={busy&&!rows.length} empty={rows.length?'No matching graduates':'No graduate records yet'} filters={<><OperationsCountry rows={rows} value={country} onChange={setCountry}/><select className="co-filterSelect" aria-label="Graduate status" value={status} onChange={e=>setStatus(e.target.value)}>{statuses.map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></>} toolbar={<div className="co-toolbarActions">{onRefresh&&<button type="button" className="co-button co-iconButton" title="Refresh registry" aria-label="Refresh registry" onClick={onRefresh} disabled={busy}><RefreshCw size={17}/></button>}<button type="button" className="co-button co-iconButton" title="Export filtered registry" aria-label="Export filtered registry" disabled={tester||busy||!matching.length} onClick={()=>exportRows(matching)}><Download size={17}/></button></div>}/>
   {rules&&<details className="co-registryRules"><summary>Eligibility criteria</summary><p>{rules}</p></details>}
   {tester&&<p className="co-help">Read-only sample records. Export disabled.</p>}
 </section>;
}
