// Asia 2027 uses discrete grace windows, not a continuous deadline extension.
export const ASIA_COHORT='she-leads-asia-c1-2027';
export function assignmentWindowState(cohortKey,schedule,moduleId,now=Date.now()){
 const due=Date.parse(schedule?.assignment_due_dates?.[moduleId]||'');
 const legacyEnd=Date.parse(schedule?.assignment_grace_dates?.[moduleId]||'');
 if(cohortKey!==ASIA_COHORT){
  const final=Number.isFinite(legacyEnd)?legacyEnd:due;
  return {open:Number.isFinite(final)&&now<=final,grace:Number.isFinite(due)&&now>due&&now<=final,expired:Number.isFinite(final)&&now>final,end:final,next:null};
 }
 const windows=(Array.isArray(schedule?.assignment_grace_windows)?schedule.assignment_grace_windows:[]).filter(w=>Array.isArray(w.modules)&&w.modules.includes(moduleId)&&Number.isFinite(Date.parse(w.starts_at))&&Number.isFinite(Date.parse(w.ends_at))).map(w=>({start:Date.parse(w.starts_at),end:Date.parse(w.ends_at)})).sort((a,b)=>a.start-b.start);
 const active=windows.find(w=>now>=w.start&&now<w.end),next=windows.find(w=>now<w.start);
 const final=windows.length?windows[windows.length-1].end:due;
 const regular=Number.isFinite(due)&&now<=due;
 return {open:regular||Boolean(active),grace:!regular&&Boolean(active),expired:Number.isFinite(final)&&(windows.length?now>=final:now>final),end:active?.end??final,next:next||null};
}
