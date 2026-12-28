import React,{useState} from 'react';
import './NativeIntakeForms.css';
const API=(import.meta.env.VITE_CANOPY_SUPABASE_URL||'').replace(/\/$/,'');
const KEY=import.meta.env.VITE_CANOPY_SUPABASE_ANON_KEY||'';
export async function submitNativeIntake(kind,data){if(!API||!KEY)throw Error('Application service is temporarily unavailable.');const r=await fetch(API+'/rest/v1/rpc/womate_submit_public_intake',{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+KEY,'Content-Type':'application/json'},body:JSON.stringify({p_kind:kind,p_payload:data,p_website:data.website||''})});const json=await r.json().catch(()=>null);if(!r.ok)throw Error(json?.message||'Submission failed. Please try again.');return json}
export function getIntakeReceipt(kind){try{return JSON.parse(localStorage.getItem('womate_intake_receipt_'+kind)||'null')}catch{return null}}
export function saveIntakeReceipt(kind,reference){try{localStorage.setItem('womate_intake_receipt_'+kind,JSON.stringify({reference,date:new Date().toISOString()}))}catch{}}
export function IntakeReceipt({title,message,reference}){return <div className="nativeReceipt" role="status"><span className="nativeReceiptIcon" aria-hidden="true">✓</span><h3>{title}</h3><p>{message}</p>{reference&&<p className="nativeReceiptRef">Reference <strong>{reference}</strong></p>}</div>}
function Field({label,name,required=true,children,help}){return <label className="nativeIntakeField"><span>{label}{required?' *':''}</span>{children}{help&&<small>{help}</small>}</label>}
function Text({name,required=true,type='text',placeholder='',maxLength=4000}){return <input name={name} required={required} type={type} placeholder={placeholder} maxLength={maxLength}/>}
function Area({name,required=true,rows=4,maxLength=8000}){return <textarea name={name} required={required} rows={rows} maxLength={maxLength}/>}
function Select({name,options,required=true}){return <select name={name} required={required} defaultValue=""><option value="">Select an option</option>{options.map(x=><option key={x}>{x}</option>)}</select>}
const roles=['Graphic Designer','Web developer','Community engagement coordinator','Social media manager','Video Editor','Other'];
export function VolunteerApplication({onClose}){
 const[busy,setBusy]=useState(false),[error,setError]=useState(''),[reference,setReference]=useState(()=>getIntakeReceipt('womateer')?.reference||'');
 const send=async e=>{e.preventDefault();const form=e.currentTarget;const data=Object.fromEntries(new FormData(form));setBusy(true);setError('');try{const id=await submitNativeIntake('womateer',data);saveIntakeReceipt('womateer',id);setReference(id);form.reset()}catch(err){setError(err.message)}finally{setBusy(false)}};
 return <div className="nativeIntake"><header><button type="button" className="nativeIntakeDismiss" onClick={onClose} aria-label="Close application">×</button><h2>WOMATE Volunteer Recruitment Form</h2><p><strong>Apply to become a WOMATEER and turn your skills into meaningful impact.</strong></p><p>At WOMATE, we believe real change happens when purpose-driven people apply their expertise to causes that matter. As a WOMATEER, you will contribute your time, talent, and insight to initiatives that empower women, strengthen communities, and drive sustainable social and climate change.</p><p>Join a collaborative, values-led team where your work creates visibility, access, and opportunity. Together, we are building solutions that extend beyond intention into lasting impact.</p></header>
 {reference?<IntakeReceipt title="Application received" message="Thank you for volunteering with WOMATE. Your application is safely recorded." reference={reference}/>:<form onSubmit={send}>
 <Field label="Full name" name="full_name"><Text name="full_name" maxLength={180}/></Field>
 <Field label="Country" name="country"><Text name="country" maxLength={100}/></Field>
 <Field label="Email address"><Text name="email" type="email" maxLength={254}/></Field>
 <Field label="Phone number"><Text name="phone" type="tel" maxLength={40}/></Field>
 <Field label="Level of education"><Select name="education" options={['Primary','Secondary','Tertiary']}/></Field>
 <Field label="Which role are you applying for?"><Select name="role" options={roles}/></Field>
 <Field label="If other, specify" required={false}><Text name="other_role" required={false}/></Field>
 <Field label="Briefly describe your experience in the selected skill"><Area name="experience"/></Field>
 <Field label="Are you comfortable working remotely?"><Select name="remote" options={['Yes, I am comfortable working remotely.','No, I prefer in-person opportunities.','Flexible, either is fine.']}/></Field>
 <Field label="Do you have a working laptop?"><Select name="laptop" options={['Yes','No']}/></Field>
 <Field label="General availability to volunteer per week (1 = very limited, 5 = highly available)"><Select name="availability" options={['1','2','3','4','5']}/></Field>
 <Field label="How many months are you willing to volunteer?"><Select name="months" options={['3 months','6 months']}/></Field>
 <Field label="How many hours per week are you willing to volunteer?"><Select name="hours" options={['3-5 hours per week','5-10 hours per week','10-20 hours per week','Flexible / event-based']}/></Field>
 <Field label="Anything else we should know?"><Area name="additional_information"/></Field>
 <input className="nativeIntakeTrap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
 {error&&<p role="alert" className="nativeIntakeError">{error}</p>}<button className="nativeIntakeSubmit" disabled={busy}>{busy?'Submitting…':'Submit volunteer application'}</button>
 </form>}</div>
}
const steps=['Nominee details','Story & evidence','Declarations'];
export function HonoursNomination({onClose}){
 const[step,setStep]=useState(0),[data,setData]=useState({nomination_type:'another woman'}),[busy,setBusy]=useState(false),[error,setError]=useState(''),[reference,setReference]=useState(()=>getIntakeReceipt('honours')?.reference||'');
 const next=e=>{e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;setData(x=>({...x,...Object.fromEntries(new FormData(form))}));setError('');setStep(v=>Math.min(2,v+1))};
 const send=async e=>{e.preventDefault();const merged={...data,...Object.fromEntries(new FormData(e.currentTarget))};setBusy(true);setError('');try{const id=await submitNativeIntake('honours',merged);saveIntakeReceipt('honours',id);setReference(id)}catch(err){setError(err.message)}finally{setBusy(false)}};
 const F=({label,name,required=true,children,help})=><Field label={label} name={name} required={required} help={help}>{children}</Field>;
 const field=(name,type='text',required=true)=> <input name={name} type={type} required={required} defaultValue={data[name]||''}/>;
 const area=(name,required=true,rows=4)=> <textarea name={name} required={required} rows={rows} defaultValue={data[name]||''}/>;
 return <div className="nativeIntake"><header><button type="button" className="nativeIntakeDismiss" onClick={onClose} aria-label="Close nomination">×</button><h2>WOMATE Climate Honours 2026 Nomination Form</h2><p><strong>Driving inclusive climate action with technology.</strong></p><p>Amplify the Untold. Nominate an African woman or submit your own climate leadership story for consideration in the 2026 WOMATE Climate Honours. Nominations are reviewed for clarity, credibility, impact and relevance to women-led climate action. Submission does not guarantee selection.</p></header>
 {reference?<IntakeReceipt title="Nomination received" message="Your WOMATE Climate Honours nomination has been recorded." reference={reference}/>:<>
 <div className="nativeIntakeSteps" aria-label="Form progress">{steps.map((x,i)=><span key={x} aria-current={step===i?'step':undefined}>{i+1}. {x}</span>)}</div>
 <form key={step} onSubmit={step===2?send:next}>
 {step===0&&<>
 <F label="Who are you nominating?"><Select name="nomination_type" options={['Myself','Another woman']}/></F>
 <F label="Nominee full name">{field('nominee_name')}</F>
 <F label="Nominee email">{field('nominee_email','email')}</F>
 <F label="Phone or WhatsApp" required={false}>{field('phone','tel',false)}</F>
 <F label="Country of residence">{field('nominee_country')}</F>
 <F label="Nationality / country of origin">{field('nationality')}</F>
 <F label="City or region" required={false}>{field('city_region','text',false)}</F>
 <F label="Professional profile, LinkedIn, or website" required={false}>{area('profile_links',false,2)}</F>
 <F label="Current title or role">{field('title')}</F>
 <F label="Organisation or independent"><Select name="organisation_type" options={['Organisation','Independent']}/></F>
 <F label="Organisation / affiliation">{field('organisation')}</F>
 <F label="Climate areas">{area('climate_areas')}</F>
 <F label="Climate leadership experience">{area('leadership_experience')}</F>
 </>}
 {step===1&&<>
 <F label="Professional biography (150–250 words)">{area('biography',true,6)}</F>
 <F label="Why should this nominee be recognised? (500–750 words)">{area('recognition_reason',true,9)}</F>
 <F label="Initiative or project name">{field('project_name')}</F>
 <F label="Climate challenge and response">{area('challenge_response')}</F>
 <F label="Measurable impact and evidence (people reached, geographic scope, outcomes, dates)">{area('impact_evidence')}</F>
 <F label="Leadership, gender inclusion, and climate justice">{area('gender_justice')}</F>
 <F label="Technology, digital tools or innovation" required={false}>{area('innovation',false)}</F>
 <F label="Evidence, media, or publication links" required={false}>{area('evidence_links',false)}</F>
 <F label="Awards and recognitions" required={false}>{area('awards',false)}</F>
 <F label="Professional reference 1">{area('reference_one')}</F>
 <F label="Professional reference 2">{area('reference_two')}</F>
 <F label="Supporting PDF, DOC or DOCX link (Google Drive, OneDrive or Dropbox)">{field("supporting_document_url","url")}</F><F label="Headshot image link (Google Drive, OneDrive or Dropbox)">{field("headshot_url","url")}</F><p className="nativeIntakeNote">Share viewable links only. No direct file uploads. Please verify that WOMATE can open both files.</p>
 </>}
 {step===2&&<>
 {data.nomination_type!=='Myself'&&<><F label="Nominator full name">{field('nominator_name')}</F><F label="Nominator email">{field('nominator_email','email')}</F><F label="Relationship to nominee">{field('nominator_relationship')}</F></>}
 <F label="Nomination declaration"><label className="nativeIntakeCheck"><input type="checkbox" name="declaration" value="true" required/> I confirm this nomination is accurate to the best of my knowledge.</label></F>
 <F label="Data privacy acknowledgement"><label className="nativeIntakeCheck"><input type="checkbox" name="privacy" value="true" required/> I understand WOMATE will process these details for nomination review and may contact the nominee to verify information.</label></F>
 <F label="If selected, may WOMATE edit the story for clarity and request approval before publication?"><Select name="publication_consent" options={['Yes','No']}/></F>
 <F label="May WOMATE send future honours and programme updates?" required={false}><Select name="updates" options={['Yes','No']} required={false}/></F>
 <F label="Optional comments or accessibility support" required={false}>{area('accessibility',false)}</F>
 <input className="nativeIntakeTrap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
 </>}
 {error&&<p role="alert" className="nativeIntakeError">{error}</p>}
 <div className="nativeIntakeActions">{step>0&&<button type="button" onClick={()=>setStep(x=>x-1)}>Back</button>}<button className="nativeIntakeSubmit" disabled={busy}>{busy?'Submitting…':step===2?'Submit nomination':'Next'}</button></div>
 </form></>}
 </div>
}