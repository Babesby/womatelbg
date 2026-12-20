import React,{useEffect,useMemo,useState} from 'react';
import {Award,Check,Clock,FileCheck2,UsersRound} from 'lucide-react';
import {getCertificates,getCanopyCertificateEligibility,getMyWomateCredentialIds} from './canopyApi';
import {modules} from './canopyData';
import {CANOPY_ASSIGNMENT_SCHEDULE} from './canopySchedule';
import './canopyCertificateCompact.css';

export default function CanopyCertificate({viewer,progress=[],submissions=[]}){
  const [items,setItems]=useState([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState('');
  const [eligibility,setEligibility]=useState(null);
  const [credentials,setCredentials]=useState([]);
  useEffect(()=>{let live=true;setLoading(true);setError('');Promise.all([getCertificates(viewer?.session),getCanopyCertificateEligibility(viewer?.session),getMyWomateCredentialIds(viewer?.session)]).then(([x,e,ids])=>{if(live){setItems(x||[]);setEligibility(e||null);setCredentials(Array.isArray(ids)?ids:[])}}).catch(err=>{if(live)setError(err?.message||'Unable to load certificates.')}).finally(()=>{if(live)setLoading(false)});return()=>{live=false}},[viewer?.session?.access_token]);

  const completion=useMemo(()=>{
    const done=new Set((progress||[]).filter(x=>x.completed).map(x=>x.lesson_id));
    const totalLessons=modules.reduce((sum,m)=>sum+m.lessons.length,0);
    const latestByWeek={};
    (submissions||[]).forEach(s=>{const current=latestByWeek[s.week_key];if(!current||new Date(s.submitted_at)>new Date(current.submitted_at))latestByWeek[s.week_key]=s});
    const submitted=CANOPY_ASSIGNMENT_SCHEDULE.filter(item=>latestByWeek[item.weekKey]).length;
    const finalNote=Boolean(latestByWeek['module-05']);
    return {lessonDone:done.size,totalLessons,submitted,finalNote};
  },[progress,submissions]);

  const releaseOpen=Date.now()>=Date.parse('2026-10-29T00:00:00Z');
  const issued=releaseOpen&&items.length>0;
  return <section className="ccert-page">
    <h1>Certificates</h1>
    <section className="ccert-journey" aria-label="Completion requirements">
      {[
        ['Learning',completion.lessonDone+'/'+completion.totalLessons+' lessons',completion.lessonDone===completion.totalLessons,Clock],
        ['Assignments',completion.submitted+'/5 submitted',false,FileCheck2],
        ['Climate action note',completion.finalNote?'Submitted':'Pending',false,FileCheck2],
        ['Live attendance',eligibility?String(eligibility.attendance_count||0)+'/5 sessions':'Awaiting verification',Number(eligibility?.attendance_count||0)>=5,UsersRound]
      ].map(([label,value,done,Icon])=><article key={label} className={done?'is-done':''}><div>{done?<Check/>:<Icon/>}</div><h2>{label}</h2><strong>{value}</strong></article>)}
    </section>
    {!releaseOpen&&<div className="ccert-empty"><h2>Certificates open on 29 October 2026.</h2></div>}
    {issued&&<div className="ccert-ready"><Award/><div><h2>Your certificate is ready.</h2></div></div>}
    {loading&&<div className="ccert-empty"><p>Loading your certificate records…</p></div>}
    {!loading&&error&&<div className="ccert-empty"><h2>Certificates could not be loaded.</h2><p>{error}</p></div>}
    {releaseOpen&&!loading&&!error&&!items.length&&<div className="ccert-empty"><h2>Certificate not issued</h2><p>Complete programme requirements and await WOMATE approval.</p></div>}
    {releaseOpen&&!loading&&!error&&<div className="ccert-grid">{items.map(c=><article key={c.id}><small>{c.cohort_name||'She Leads · Cohort 2 · 2026'}</small><h2>{c.title||'She Leads Climate Mentorship 2026'}</h2><p>Issued {c.issued_at?new Date(c.issued_at).toLocaleDateString():'by WOMATE'}</p>{credentials.length>0&&<p><strong>Verification ID:</strong> {credentials[0].certificate_id} · {credentials[0].status} · <a href={'/verify?id='+encodeURIComponent(credentials[0].certificate_id)}>Verify on WOMATE →</a></p>}<a href={c.drive_url} target="_blank" rel="noopener noreferrer">View certificate →</a></article>)}</div>}
  </section>
}
