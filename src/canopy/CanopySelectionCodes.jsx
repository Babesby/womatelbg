import {confirmCanopy} from './canopyDialogs.js';
import {RefreshCw,Trash2} from "lucide-react";
import {OperationsRecords,OperationsTabs} from './CanopyOperationsUI';
﻿import React,{useEffect,useState}from'react';

const U=(
  import.meta.env.VITE_CANOPY_SUPABASE_URL||
  import.meta.env.VITE_SUPABASE_URL||
  ''
).replace(/\/$/,'');

const K=
  import.meta.env.VITE_CANOPY_SUPABASE_ANON_KEY||
  import.meta.env.VITE_SUPABASE_ANON_KEY||
  '';

async function rpc(session,name,body={}){
  if(!U||!K)throw new Error('Supabase is not configured.');

  const r=await fetch(`${U}/rest/v1/rpc/${name}`,{
    method:'POST',
    headers:{
      apikey:K,
      Authorization:`Bearer ${session?.access_token||K}`,
      'Content-Type':'application/json'
    },
    body:JSON.stringify(body)
  });

  let data=null;
  try{data=await r.json()}catch{}

  if(!r.ok){
    throw new Error(
      data?.message||
      data?.error||
      'The selection-code request failed.'
    );
  }

  return data;
}

export default function CanopySelectionCodes({session,cohort=null}){
  const[form,setForm]=useState({
    full_name:'',
    email:'',
    programme_name:'She Leads Climate Mentorship Programme',
    programme_slug:'she-leads-2026',
    cohort_label:'Cohort 2 · 2026',
    expires_at:''
  });

  const[rows,setRows]=useState([]);const[loading,setLoading]=useState(true);const[filter,setFilter]=useState('all');const[tab,setTab]=useState('register');
  const[generated,setGenerated]=useState(null);
  const[busy,setBusy]=useState('');
  const[msg,setMsg]=useState('');
  const[directoryState,setDirectoryState]=useState(null);
  const[directoryBusy,setDirectoryBusy]=useState(false);
  const is2027Directory=['she-leads-climate-c3-2027','she-leads-asia-c1-2027'].includes(cohort?.cohort_key);

  const loadDirectoryState=async()=>{
    if(!is2027Directory){setDirectoryState(null);return}
    try{setDirectoryState(await rpc(session,'womate_2027_admin_directory_state',{p_cohort:cohort.cohort_key}))}
    catch(e){setMsg('Directory status: '+e.message)}
  };
  const publishDirectory=async publish=>{
    if(!is2027Directory)return;
    if(publish&&!await confirmCanopy('Publish the '+cohort.display_name+' selected-participant directory? Only accepted participants who explicitly opted in will be listed. Personal selection codes will stay private.'))return;
    setDirectoryBusy(true);setMsg('');
    try{
      await rpc(session,'womate_2027_admin_publish_selected_directory',{p_cohort:cohort.cohort_key,p_publish:publish});
      await loadDirectoryState();
      setMsg(publish?'The selected-participant showcase is now published. Only consented, accepted participants are visible.':'This cohort’s public selected-participant showcase is now hidden.');
    }catch(e){setMsg(e.message)}finally{setDirectoryBusy(false)}
  };


  const load=async()=>{
    setLoading(true);
    try{
      const data=await rpc(
        session,
        'womate_list_selected_card_invites'
      );
      setRows(Array.isArray(data)?data:[]);
    }catch(e){
      setMsg(e.message);
    }finally{setLoading(false)}
  };

  useEffect(()=>{
    const isLegacy=!cohort||cohort.cohort_key==='she-leads-climate-c2-2026';
    setForm(v=>({...v,
      programme_name:cohort?.display_name?.split(' · ')[0]||'She Leads Climate Mentorship Programme',
      programme_slug:cohort?.programme_key||'she-leads-2026',
      cohort_label:isLegacy?'Cohort 2 · 2026':(cohort?.display_name||'')
    }));
    load();
    loadDirectoryState();
  },[cohort?.cohort_key]);
  const acceptedLabels=new Set([
    cohort?.display_name,
    cohort?.cohort_key==='she-leads-climate-c2-2026'?'Cohort 2 · 2026':null
  ].filter(Boolean));
  const displayRows=cohort?rows.filter(row=>acceptedLabels.has(row.cohort_label)):rows;

  const create=async(e)=>{
    e?.preventDefault?.();

    if(!form.full_name.trim()||!form.email.trim())return;

    setBusy('create');
    setMsg('');
    setGenerated(null);

    try{
      const result=await rpc(
        session,
        'womate_create_selected_card_invite',
        {
          p_email:form.email.trim(),
          p_full_name:form.full_name.trim(),
          p_programme_slug:form.programme_slug,
          p_programme_name:form.programme_name,
          p_cohort_label:form.cohort_label,
          p_expires_at:form.expires_at
            ?new Date(form.expires_at).toISOString()
            :null
        }
      );

      setGenerated(result);

      setMsg(
        'Selection code generated. Copy it now — only its secure hash is stored in WOMATE.'
      );

      await load();
    }catch(e){
      setMsg(e.message);
    }finally{
      setBusy('');
    }
  };

  const regenerate=async(row)=>{
    setBusy(row.id);
    setMsg('');
    setGenerated(null);

    try{
      const result=await rpc(
        session,
        'womate_create_selected_card_invite',
        {
          p_email:row.email,
          p_full_name:row.full_name,
          p_programme_slug:row.programme_slug,
          p_programme_name:row.programme_name,
          p_cohort_label:row.cohort_label,
          p_expires_at:row.expires_at
        }
      );

      setGenerated(result);
      setMsg('A new selection code has been generated.');

      await load();
    }catch(e){
      setMsg(e.message);
    }finally{
      setBusy('');
    }
  };

  const revoke=async(row)=>{
    if(!await confirmCanopy(
      `Revoke the selection code for ${row.full_name}?`
    ))return;

    setBusy(row.id);
    setMsg('');

    try{
      await rpc(
        session,
        'womate_revoke_selected_card_invite',
        {p_id:row.id}
      );

      setMsg('Selection code revoked.');
      await load();
    }catch(e){
      setMsg(e.message);
    }finally{
      setBusy('');
    }
  };

  const deleteRevoked=async row=>{
    if(row.status!=='revoked'||busy)return;
    if(!await confirmCanopy('Permanently delete the revoked selection code ending '+(row.code_hint||'unknown')+' for '+row.email+'? This cannot be undone. Active codes will not be affected.'))return;
    setBusy(row.id);setMsg('');
    try{
      const result=await rpc(session,'womate_admin_delete_revoked_selection_code',{p_id:row.id});
      if(!result?.ok||result.deleted!==1)throw Error('Deletion could not be verified.');
      setMsg('Revoked selection code deleted for '+row.email+'.');
      await load();
    }catch(e){setMsg(e.message)}finally{setBusy('')}
  };

  const copy=async()=>{
    if(!generated?.selection_code)return;

    await navigator.clipboard.writeText(
      generated.selection_code
    );

    setMsg('Selection code copied.');
  };

  return(
    <main className="canopyManager canopyOps co-compactWorkspace co-selectionWorkspace">

      <h1>Selection codes</h1><OperationsTabs items={[[ 'register','Code register'],['create','Create code'],...(is2027Directory?[['showcase','Participant showcase']]:[])]} value={tab} onChange={setTab}/>
      {msg&&(
        <p className="canopyFormMsg" role="status">
          {msg}
        </p>
      )}

      {is2027Directory&&tab==='showcase'&&(
        <section className="canopy2027-directory-admin" style={{background:'#f7fbf6',border:'1px solid #c8dfca',borderRadius:18,padding:'24px',marginBottom:'24px'}}>

          <h2 style={{margin:'10px 0'}}>Publish selected participants</h2>

          <div style={{display:'flex',gap:20,flexWrap:'wrap',margin:'16px 0',fontSize:13}}>
            <span><b>{directoryState?.selected_notified??'—'}</b> selected and notified</span>
            <span><b>{directoryState?.opted_in??'—'}</b> opted in</span>
            <span><b>{directoryState?.accepted_opted_in??'—'}</b> eligible to display</span>
          </div>
          <p><strong>Status: {directoryState?.published?'Published':'Not published'}</strong></p>
          <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
            <button type="button" className="canopyPrimary" disabled={directoryBusy||directoryState?.published===true} onClick={()=>publishDirectory(true)}>Publish approved showcase</button>
            <button type="button" className="canopySecondary" disabled={directoryBusy||!directoryState?.published} onClick={()=>publishDirectory(false)}>Unpublish cohort showcase</button>
            <button type="button" className="canopySecondary" disabled={directoryBusy} onClick={loadDirectoryState}>Refresh status</button>
          </div>

        </section>
      )}

      {generated&&<section className="co-issuedSelection" aria-label="Generated selection code">
        <div><h2>{generated.full_name}</h2><p>{generated.email}</p></div>
        <div className="co-issuedSelectionActions"><code>{generated.selection_code}</code><button type="button" className="canopySecondary" onClick={copy}>Copy code</button></div>
        <p className="co-issuedSelectionNote">Include this code in the learner’s official WOMATE selection email.</p>
      </section>}

      {tab==='create'&&<section className="co-selectionPanel">
        <h2>Generate learner code</h2>
        <form className="co-fields co-selectionForm" onSubmit={create}>
          {cohort?<dl className="co-codeScope co-wide">
            <div><dt>Programme</dt><dd>{form.programme_name}</dd></div>
            <div><dt>Cohort</dt><dd>{form.cohort_label.startsWith(form.programme_name+' · ')?form.cohort_label.slice(form.programme_name.length+3):form.cohort_label}</dd></div>
          </dl>:<>
            <label>Programme<input required value={form.programme_name} onChange={e=>setForm(v=>({...v,programme_name:e.target.value}))}/></label>
            <label>Cohort<input required value={form.cohort_label} onChange={e=>setForm(v=>({...v,cohort_label:e.target.value}))}/></label>
          </>}
          <label>Full name<input required autoComplete="name" value={form.full_name} onChange={e=>setForm(v=>({...v,full_name:e.target.value}))}/></label>
          <label>Email address<input required type="email" autoComplete="email" value={form.email} onChange={e=>setForm(v=>({...v,email:e.target.value}))}/></label>
          <label><span className="co-fieldLabel">Code expiry <span className="co-optional">(optional)</span></span><input type="datetime-local" value={form.expires_at} onChange={e=>setForm(v=>({...v,expires_at:e.target.value}))}/></label>
          <div className="co-selectionSubmit co-wide"><button className="canopyPrimary" disabled={busy==='create'} type="submit">{busy==='create'?'Generating…':'Generate selection code'}</button></div>
        </form>
      </section>}

      {tab==='register'&&<OperationsRecords className="co-teamRecords" key={filter} loading={loading} empty={displayRows.length?'No matching codes':'No learner codes yet'} searchLabel="Search learner codes" rows={displayRows.filter(r=>filter==='all'||r.status===filter)} columns={[{label:'Learner',key:'full_name'},{label:'Email',key:'email'},{label:'Status',key:'status'},{label:'Code hint',key:'code_hint'},{label:'Action',render:row=>row.status==='active'?<div className="co-actions"><button className="co-button" disabled={Boolean(busy)} onClick={()=>regenerate(row)}>Regenerate</button><button className="co-button" disabled={Boolean(busy)} onClick={()=>revoke(row)}>Revoke</button></div>:row.status==='revoked'?<button type="button" className="co-button co-danger co-iconButton" aria-label={'Delete revoked selection code for '+row.email} title="Permanently delete revoked code" disabled={Boolean(busy)} onClick={()=>deleteRevoked(row)}><Trash2 size={16}/></button>:null}]} filters={<select aria-label="Status" value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All statuses</option>{[...new Set(displayRows.map(r=>r.status))].map(x=><option key={x}>{x}</option>)}</select>} toolbar={<div className="co-toolbarActions"><button type="button" className="co-button co-iconButton" title="Refresh codes" aria-label="Refresh codes" onClick={load} disabled={loading}><RefreshCw size={17}/></button></div>}/>}


    </main>
  );
}
