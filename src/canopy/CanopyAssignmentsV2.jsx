import React,{useEffect,useState} from 'react';
import {CANOPY_ASSIGNMENT_SCHEDULE,formatCanopyDate,openAssignments,speakerChallengeOpen} from './canopySchedule';
import {getWeeklyAssignmentSubmissions,submitWeeklyAssignment,submitTesterWeeklyAssignment,submitAccommodatedOptionalEvidence,getPuzzleProgress,savePuzzleCompletion,getWeeklyAssignmentDrafts,saveWeeklyAssignmentDraft,getCanopyAssignmentServerClock} from './canopyApi';
import {canopyModules2026} from './canopyCurriculum2026';
import {climateDebateAssignment,isClimateDebateSocialUrl} from './canopyClimateDebate';
import {playCanopyCorrectSound,playCanopyErrorSound} from './canopyFeedbackAudio';

function scramble(word){
  return word.split('').map((c,i)=>({c,k:(i*17+word.charCodeAt(i))%97})).sort((a,b)=>a.k-b.k).map(x=>x.c).join('');
}

const RESULT_CELEBRATION_GIFS=[
  'https://giphy.com/embed/FBzeCJhUUVh3TedptK',
  'https://giphy.com/embed/7UyhJrObrFS5RrnASI',
  'https://giphy.com/embed/8OJFaKKr8wKJqIFtvS',
  'https://giphy.com/embed/ATe6Re9HBxmxUSK14k',
  'https://giphy.com/embed/YopgE1KtD38aDmwzV1'
];

function resultCelebrationGif(moduleId){
  const numeric=Number(String(moduleId||'').replace(/\\D/g,''))||1;
  return RESULT_CELEBRATION_GIFS[(numeric-1)%RESULT_CELEBRATION_GIFS.length];
}

function isSpeakerSocialUrl(value){
  try{
    const url=new URL(String(value||'').trim());
    if(!['http:','https:'].includes(url.protocol))return false;
    const host=url.hostname.toLowerCase().replace(/^www\./,'');
    return host==='lnkd.in'||host==='t.co'||host==='linkedin.com'||host.endsWith('.linkedin.com')||host==='twitter.com'||host.endsWith('.twitter.com')||host==='x.com'||host.endsWith('.x.com');
  }catch{return false}
}

function isPracticalFileUrl(value){
  try{
    const url=new URL(String(value||'').trim());
    if(url.protocol!=='https:')return false;
    const host=url.hostname.toLowerCase().replace(/^www\./,'');
    return host==='drive.google.com'
      ||host==='docs.google.com'
      ||host==='onedrive.live.com'
      ||host==='1drv.ms'
      ||host.endsWith('.sharepoint.com');
  }catch{return false}
}

function isSpeakerDriveUrl(value){
  try{
    const url=new URL(String(value||'').trim());
    if(url.protocol!=='https:'||url.hostname.toLowerCase()!=='drive.google.com'||url.username||url.password)return false;
    const path=url.pathname;
    return /^\/file\/d\/[A-Za-z0-9_-]+(?:\/(?:view|preview|edit))?\/?$/.test(path)
      || /^\/drive\/(?:u\/\d+\/)?folders\/[A-Za-z0-9_-]+\/?$/.test(path)
      || (path==='/open'&&/^[A-Za-z0-9_-]+$/.test(url.searchParams.get('id')||''));
  }catch{return false}
}

function revisionParts(submission){
  const feedback=String(submission?.manual_feedback||submission?.final_feedback||'');
  const selected=feedback.match(/\[CANOPY_REVISION:([a-z,]+)\]/i)?.[1]?.toLowerCase()||'all';
  if(selected==='all')return ['paragraph','practical','speaker'];
  const parts=selected.split(',').map(x=>x.trim()).filter(x=>['paragraph','practical','speaker'].includes(x));
  return parts.length?parts:['paragraph','practical','speaker'];
}

function cleanReviewFeedback(value){
  return String(value||'').replace(/^\[CANOPY_REVISION:([a-z,]+)\]\s*/i,'').trim();
}

const LEADERSHIP_GRACE={start:new Date('2026-10-26T06:00:00Z'),end:new Date('2026-10-26T18:00:00Z'),label:'12-hour'};
const FINAL_GRACE_WINDOWS={
  '01':{start:new Date('2026-10-12T12:00:00Z'),end:new Date('2026-10-14T12:00:00Z'),label:'48-hour'},
  '02':{start:new Date('2026-10-12T12:00:00Z'),end:new Date('2026-10-14T12:00:00Z'),label:'48-hour'},
  '03':{start:new Date('2026-10-12T12:00:00Z'),end:new Date('2026-10-13T12:00:00Z'),label:'24-hour'}
};

function finalGraceWindow(item){
  return LEADERSHIP_GRACE;
}

function isFinalGraceWindow(item,now){
  const grace=finalGraceWindow(item);
  if(!grace)return false;
  const t=now instanceof Date?now:new Date(now);
  return t>=grace.start&&t<=grace.end;
}

function revisionDraftValue(draft,field,fallback=''){
  return Object.prototype.hasOwnProperty.call(draft||{},field)
    ?String(draft?.[field]??'')
    :String(fallback??'');
}

function firstSubmissionDue(item,viewer){
  const normal=new Date(item?.dueAt);
  if(item?.weekKey!=='module-02')return normal;
  const learner=String(viewer?.profile?.full_name||viewer?.user?.user_metadata?.full_name||'').trim().toLowerCase();
  if(learner==='lusanda majikijela')return new Date('2026-10-05T23:59:59Z');
  if(learner==='cecilia serwaa nkansah')return new Date('2026-10-07T23:59:59Z');
  return normal;
}

const PUZZLES={
  'module-01':{
    type:'unscramble',
    title:'Unscramble',
    intro:'Unscramble the four climate words. This is optional and not graded.'
  },
  'module-02':{
    type:'match',
    title:'Match the words',
    intro:'Match each Gender & Climate Justice term to the correct meaning. This is optional and not graded.',
    pairs:[
      ['JUSTICE','Fair treatment that recognises different needs, histories and burdens.'],
      ['EQUITY','Providing support according to need so people can reach fair outcomes.'],
      ['GENDER','Socially shaped roles, expectations and power relations linked to identity.'],
      ['INCLUSION','Ensuring affected people can participate meaningfully in decisions and solutions.']
    ]
  },
  'module-03':{
    type:'anagram',
    title:'Anagram challenge',
    intro:'Solve each Climate Advocacy & Digital Innovation anagram using the clue. This is optional and not graded.',
    clues:[
      ['ADVOCACY','Public action intended to influence decisions or behaviour.'],
      ['EVIDENCE','Reliable information used to support a claim or recommendation.'],
      ['DIGITAL','Using online tools, platforms or technology.'],
      ['MOBILISE','Bring people together around a shared action or cause.']
    ]
  },
  'module-04':{
    type:'crossword',
    title:'Mini crossword',
    intro:'Use the clues to complete this Climate Governance & Policy mini crossword. This is optional and not graded.',
    clues:[
      ['POLICY','A formal course of action adopted by a government or institution.'],
      ['NDC','A country climate commitment submitted under the Paris Agreement.'],
      ['UNFCCC','The UN framework convention that anchors global climate negotiations.'],
      ['GOVERNANCE','The systems, institutions and rules through which decisions are made and implemented.']
    ]
  },
  'module-05':{
    type:'jigsaw',
    title:'Leadership pathway jigsaw',
    intro:'Put the four leadership pathway pieces in the most useful order. This is optional and not graded.',
    pieces:['Identify your strengths','Build evidence of your work','Connect with people and opportunities','Take a focused 90-day action']
  }
};

function PracticalExample({assignment}){
  const[index,setIndex]=useState(0);
  if(!assignment)return null;
  if(assignment.exampleEmbed)return <div className="ca-practical-example ca-practical-video"><div className="ca-practical-frame"><iframe loading="lazy" src={assignment.exampleEmbed} title={assignment.exampleLabel||'Practical example'} allowFullScreen allow="fullscreen"/></div><small>{assignment.exampleLabel||'Example'}</small></div>;
  const images=assignment.exampleImages||[];
  if(!images.length)return null;
  const active=Math.min(index,images.length-1);
  return <div className="ca-practical-example ca-practical-slider-wrap"><div className="ca-practical-example-head"><small>{assignment.exampleLabel||'Example'}</small>{images.length>1&&<span>{active+1}/{images.length}</span>}</div><div className="ca-practical-slider"><figure><img src={images[active]} loading="lazy" alt={`Practical example ${active+1}`}/></figure>{images.length>1&&<><button type="button" className="ca-slide-prev" aria-label="Previous example" onClick={()=>setIndex(i=>(i-1+images.length)%images.length)}>‹</button><button type="button" className="ca-slide-next" aria-label="Next example" onClick={()=>setIndex(i=>(i+1)%images.length)}>›</button></>}</div>{images.length>1&&<div className="ca-slide-dots" aria-label="Example slides">{images.map((_,i)=><button type="button" key={i} className={i===active?'active':''} onClick={()=>setIndex(i)} aria-label={`Show example ${i+1}`}/>)}</div>}</div>;
}

function ModuleOneCanvasGuide(){
  return <div className="ca-canvas-guide">
    <div className="ca-canvas-guide-head"><small>CANOPYCANVAS GUIDE</small><span>Module 01</span></div>
    <div className="ca-canvas-guide-frame">
      <iframe
        loading="lazy"
        src="https://www.youtube-nocookie.com/embed/DxpkYuSxxic?rel=0"
        title="How to complete and submit the Module 01 CanopyCanvas practical"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  </div>;
}

function PuzzleShell({completed,title,intro,children}){
  return <details className="ca-puzzle">
    <summary>{title} {completed?'· Complete':''}</summary>
    <p>{intro}</p>
    {children}
  </details>
}

function WeeklyPuzzle({viewer,item,completed,onComplete}){
  const config=PUZZLES[item.weekKey]||PUZZLES['module-01'];
  const[answers,setAnswers]=useState({});
  const[order,setOrder]=useState(()=>config.pieces?[...config.pieces].reverse():[]);
  const[msg,setMsg]=useState('');
  const[busy,setBusy]=useState(false);

  async function saveIfCorrect(isCorrect,wrongMessage='Keep going — check each answer and try again.'){
    if(!isCorrect){setMsg(wrongMessage);playCanopyErrorSound();return}
    setBusy(true);setMsg('');
    try{await savePuzzleCompletion(viewer.session,item.weekKey);playCanopyCorrectSound();setMsg('Puzzle complete. This optional activity does not affect your score.');await onComplete?.()}
    catch(e){playCanopyErrorSound();setMsg(e?.message||'The puzzle result could not be saved. Try again.')}
    finally{setBusy(false)}
  }

  if(config.type==='unscramble'){
    const done=item.puzzleTerms.every(w=>(answers[w]||'').trim().toUpperCase()===w);
    return <PuzzleShell completed={completed} title="Optional puzzle · Unscramble" intro={config.intro}>
      <div className="ca-puzzle-grid">{item.puzzleTerms.map(w=><label key={w}><span>{scramble(w)}</span><input disabled={completed||busy} value={answers[w]||''} onChange={e=>setAnswers(a=>({...a,[w]:e.target.value}))}/></label>)}</div>
      {!completed&&<button type="button" disabled={busy} onClick={()=>saveIfCorrect(done,'Keep going — each scrambled word belongs to Module 01.')}>{busy?'Saving…':'Check puzzle'}</button>}{msg&&<p>{msg}</p>}
    </PuzzleShell>
  }

  if(config.type==='match'){
    const options=config.pairs.map(([word])=>word);
    const done=config.pairs.every(([word])=>answers[word]===word);
    return <PuzzleShell completed={completed} title="Optional puzzle · Match the words" intro={config.intro}>
      <div className="ca-match-grid">{config.pairs.map(([word,meaning],i)=><div className="ca-match-row" key={word}><b>{String(i+1).padStart(2,'0')}</b><p>{meaning}</p><select disabled={completed||busy} value={answers[word]||''} onChange={e=>setAnswers(a=>({...a,[word]:e.target.value}))}><option value="">Choose term</option>{options.map(opt=><option key={opt} value={opt}>{opt}</option>)}</select></div>)}</div>
      {!completed&&<button type="button" disabled={busy} onClick={()=>saveIfCorrect(done,'Not quite yet — match every definition to the correct Module 02 term.')}>{busy?'Saving…':'Check matches'}</button>}{msg&&<p>{msg}</p>}
    </PuzzleShell>
  }

  if(config.type==='crossword'){
    const done=config.clues.every(([word])=>(answers[word]||'').trim().toUpperCase()===word);
    return <PuzzleShell completed={completed} title="Optional puzzle · Mini crossword" intro={config.intro}>
      <div className="ca-crossword">{config.clues.map(([word,clue],i)=><label key={word}><b>{i+1}.</b><span>{clue} <small>({word.length})</small></span><input disabled={completed||busy} maxLength={word.length} value={answers[word]||''} onChange={e=>setAnswers(a=>({...a,[word]:e.target.value}))} /></label>)}</div>
      {!completed&&<button type="button" disabled={busy} onClick={()=>saveIfCorrect(done,'Some crossword answers are still incorrect. Use the Module 03 clues and try again.')}>{busy?'Saving…':'Check crossword'}</button>}{msg&&<p>{msg}</p>}
    </PuzzleShell>
  }

  if(config.type==='anagram'){
    const done=config.clues.every(([word])=>(answers[word]||'').trim().toUpperCase()===word);
    return <PuzzleShell completed={completed} title="Optional puzzle · Anagram challenge" intro={config.intro}>
      <div className="ca-anagram-grid">{config.clues.map(([word,clue])=><label key={word}><span>{scramble(word)}</span><small>{clue}</small><input disabled={completed||busy} value={answers[word]||''} onChange={e=>setAnswers(a=>({...a,[word]:e.target.value}))}/></label>)}</div>
      {!completed&&<button type="button" disabled={busy} onClick={()=>saveIfCorrect(done,'A few anagrams are still out of place. Use the Module 04 clues and try again.')}>{busy?'Saving…':'Check anagrams'}</button>}{msg&&<p>{msg}</p>}
    </PuzzleShell>
  }

  const target=config.pieces;
  const move=(index,delta)=>setOrder(current=>{const next=[...current];const to=index+delta;if(to<0||to>=next.length)return current;[next[index],next[to]]=[next[to],next[index]];return next});
  const done=order.every((piece,i)=>piece===target[i]);
  return <PuzzleShell completed={completed} title="Optional puzzle · Leadership pathway jigsaw" intro={config.intro}>
    <div className="ca-jigsaw">{order.map((piece,i)=><div className="ca-jigsaw-piece" key={piece}><b>{String(i+1).padStart(2,'0')}</b><span>{piece}</span>{!completed&&<div><button type="button" className="ca-jigsaw-move" disabled={busy||i===0} onClick={()=>move(i,-1)} aria-label={`Move ${piece} up`}>↑</button><button type="button" className="ca-jigsaw-move" disabled={busy||i===order.length-1} onClick={()=>move(i,1)} aria-label={`Move ${piece} down`}>↓</button></div>}</div>)}</div>
    {!completed&&<button type="button" disabled={busy} onClick={()=>saveIfCorrect(done,'The pathway is not in the strongest order yet. Think: strengths → evidence → connections → action.')}>{busy?'Saving…':'Check jigsaw'}</button>}{msg&&<p>{msg}</p>}
  </PuzzleShell>
}

export default function CanopyAssignmentsV2({viewer}){
  const[subs,setSubs]=useState([]);
  const[submissionsLoaded,setSubmissionsLoaded]=useState(false);
  const[submissionsError,setSubmissionsError]=useState(false);
  const[puzzles,setPuzzles]=useState([]);
  const[drafts,setDrafts]=useState({});
  const[busy,setBusy]=useState('');
  const[draftBusy,setDraftBusy]=useState('');
  const[draftNotes,setDraftNotes]=useState({});
  const[message,setMessage]=useState('');
  const[now,setNow]=useState(()=>new Date());
 const[serverClockOffset,setServerClockOffset]=useState(null);
 useEffect(()=>{
  let active=true;
  const syncClock=async()=>{
   try{
    const started=Date.now();
    const response=await getCanopyAssignmentServerClock(viewer.session);
    const finished=Date.now();
    const serverTime=Date.parse(response);
    if(active&&Number.isFinite(serverTime)){
     const offset=serverTime-Math.round((started+finished)/2);
     setServerClockOffset(offset);
     setNow(new Date(finished+offset));
    }
   }catch(error){console.warn('Could not synchronize assignment time:',error?.message||error)}
  };
  syncClock();
  const timer=window.setInterval(syncClock,60000);
  return()=>{active=false;window.clearInterval(timer)};
 },[viewer?.session?.access_token]);
  const tester=String(viewer?.user?.email||'').trim().toLowerCase()==='p.viewmultimedia@gmail.com';
  const available=(tester?CANOPY_ASSIGNMENT_SCHEDULE:openAssignments(now)).filter(item=>{
    if(tester)return true;
    if(item.moduleId==='04'&&now<new Date('2026-10-12T00:00:00Z'))return false;
    if(item.moduleId==='05'&&now<new Date('2026-10-19T00:00:00Z'))return false;
    return true;
  });
  const moduleContent=moduleId=>canopyModules2026.find(module=>module.id===moduleId);

  async function load(){
    const results=await Promise.allSettled([
      getWeeklyAssignmentSubmissions(viewer.session),
      getPuzzleProgress(viewer.session)
    ]);
    if(results[0].status==='fulfilled'){setSubs(Array.isArray(results[0].value)?results[0].value:[]);setSubmissionsLoaded(true);setSubmissionsError(false)}else{setSubmissionsError(true)}
    setPuzzles(results[1].status==='fulfilled'?(results[1].value||[]):[]);
    if(results[0].status==='rejected'){
      console.error('Canopy assignment submissions failed to load:',results[0].reason);
      setMessage('Could not verify your assignments. Your saved results are NOT lost. Please try Refresh submissions.');
    }
    if(results[1].status==='rejected')console.warn('Optional puzzle progress could not be loaded:',results[1].reason);
  }
  /* WOMATE_PROGRESSIVE_DRAFT_LOADER */
  async function loadDrafts(){
    try{
      const rows=await getWeeklyAssignmentDrafts(viewer.session);
      const saved={};

      (rows||[]).forEach(row=>{
        saved[row.week_key]={
          paragraph_response:row.paragraph_response||'',
          canvas_link:row.canvas_link||'',
          linkedin_link:row.linkedin_link||''
        };
      });

      setDrafts(current=>{
        const merged={...saved};

        Object.entries(current||{}).forEach(([weekKey,value])=>{
          const hasLocal=[
            'paragraph_response',
            'canvas_link',
            'linkedin_link'
          ].some(field=>String(value?.[field]||'').trim());

          if(hasLocal){
            merged[weekKey]={
              ...(merged[weekKey]||{}),
              ...value
            };
          }
        });

        return merged;
      });
    }catch(error){
      console.warn(
        'Canopy saved assignment progress could not be loaded:',
        error?.message||error
      );
    }
  }

  useEffect(()=>{
    load();
    loadDrafts();
  },[viewer?.session?.access_token]);
  useEffect(()=>{const timer=window.setInterval(()=>setNow(new Date(Date.now()+(serverClockOffset||0))),15000);return()=>window.clearInterval(timer)},[serverClockOffset]);

  const moduleSubmissions=weekKey=>subs.filter(x=>x.week_key===weekKey);
  const latest=weekKey=>moduleSubmissions(weekKey).sort((a,b)=>
    (Number(b.attempt_no||1)-Number(a.attempt_no||1))
    ||(new Date(b.submitted_at||0)-new Date(a.submitted_at||0))
    ||String(b.id||'').localeCompare(String(a.id||''))
  )[0];
  const releasedManualCompletion=weekKey=>moduleSubmissions(weekKey)
    .filter(s=>
      s?.review_source==='manual'
      &&s?.assessment_status==='completed'
      &&s?.final_score!=null
      &&(!s?.release_at||now>=new Date(s.release_at))
    )
    .sort((a,b)=>
      (new Date(b.reviewed_at||b.submitted_at||0)-new Date(a.reviewed_at||a.submitted_at||0))
      ||(Number(b.attempt_no||1)-Number(a.attempt_no||1))
      ||String(b.id||'').localeCompare(String(a.id||''))
    )[0];
  const attempts=weekKey=>moduleSubmissions(weekKey).length;
  const scoreVisible=s=>!!s&&(tester||(s.review_source==='manual'&&s.assessment_status==='completed'&&s.final_score!=null&&(!s.release_at||now>=new Date(s.release_at))));
  const finalScore=s=>tester?(s?.final_score??s?.auto_score):s?.final_score;
  const finalFeedback=s=>cleanReviewFeedback(s?.final_feedback||s?.manual_feedback||s?.feedback_hint||'');
  const reviewLabel=s=>s?.review_source==='manual'?'WOMATE review':'Automated formative baseline';

  function assignmentPartState(item,d,speakerOpen){
    const paragraphWords=(d?.paragraph_response||'')
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .length;

    const paragraphReady=paragraphWords>=80;

    const canvasReady=isPracticalFileUrl(d?.canvas_link);

    const linkedinReady=!!speakerOpen && (item?.weekKey==='module-03'?isClimateDebateSocialUrl(d?.linkedin_link):item?.weekKey==='module-05'?isSpeakerDriveUrl(d?.linkedin_link):isSpeakerSocialUrl(d?.linkedin_link));

    const completed=[
      paragraphReady,
      canvasReady,
      linkedinReady
    ].filter(Boolean).length;

    return {
      paragraphWords,
      paragraphReady,
      canvasReady,
      linkedinReady,
      completed,
      remaining:3-completed,
      percent:Math.round((completed/3)*100),
      allReady:paragraphReady&&canvasReady&&linkedinReady
    };
  }

  async function saveProgress(item){
    const d=drafts[item.weekKey]||{};

    const hasWork=[
      d.paragraph_response,
      d.canvas_link,
      d.linkedin_link
    ].some(value=>String(value||'').trim());

    if(!hasWork){
      setDraftNotes(current=>({
        ...current,
        [item.weekKey]:'Start one of the assignment parts before saving.'
      }));
      return;
    }

    setDraftBusy(item.weekKey);

    setDraftNotes(current=>({
      ...current,
      [item.weekKey]:''
    }));

    try{
      await saveWeeklyAssignmentDraft(
        viewer.session,
        item.weekKey,
        {
          paragraph_response:d.paragraph_response||'',
          canvas_link:d.canvas_link||'',
          linkedin_link:d.linkedin_link||''
        }
      );

      const speakerOpen=tester||speakerChallengeOpen(item,now);
      const state=assignmentPartState(item,d,speakerOpen);

      setDraftNotes(current=>({
        ...current,
        [item.weekKey]:
          'Progress saved · '+state.completed+
          ' of 3 required parts ready.'
      }));
    }catch(error){
      setDraftNotes(current=>({
        ...current,
        [item.weekKey]:
          error?.message||
          'Progress could not be saved. Please try again.'
      }));
    }finally{
      setDraftBusy('');
    }
  }

  async function send(item){
    const currentSubmission=latest(item.weekKey);
    const currentZeroScore=!!currentSubmission&&currentSubmission.review_source==='manual'&&currentSubmission.final_score===0;
    const currentManualRevision=!!currentSubmission
      &&currentSubmission.review_source==='manual'
      &&currentSubmission.assessment_status==='revision_required';
    const requiredParts=currentManualRevision
      ?revisionParts(currentSubmission)
      :['paragraph','practical','speaker'];

    const graceWindowOpen=isFinalGraceWindow(item,now);
    const finalRevisionGrace=graceWindowOpen;
    if(!tester&&!currentSubmission&&now>firstSubmissionDue(item,viewer)&&!graceWindowOpen){
      setMessage('Submission closed. The normal deadline has passed and the final grace window is not open.');
      return;
    }
    if(!tester&&currentManualRevision&&now>new Date(item.resubmitUntil)&&!finalRevisionGrace){
      setMessage('Revision window closed. The authorised revision period has passed.');
      return;
    }

    const d=drafts[item.weekKey]||{};
    const paragraph=requiredParts.includes('paragraph')
      ?revisionDraftValue(d,'paragraph_response',currentManualRevision?currentSubmission?.paragraph_response:'').trim()
      :String(currentSubmission?.paragraph_response||'').trim();
    const canvas=requiredParts.includes('practical')
      ?revisionDraftValue(d,'canvas_link',currentManualRevision?currentSubmission?.canvas_link:'').trim()
      :String(currentSubmission?.canvas_link||'').trim();
    const linkedin=requiredParts.includes('speaker')
      ?revisionDraftValue(d,'linkedin_link',currentManualRevision?currentSubmission?.linkedin_link:'').trim()
      :String(currentSubmission?.linkedin_link||'').trim();

    if(requiredParts.includes('paragraph')&&paragraph.split(/\s+/).filter(Boolean).length<80){
      setMessage('Your paragraph needs at least 80 words.');
      return;
    }
    if(requiredParts.includes('practical')&&!isPracticalFileUrl(canvas)){
      setMessage('Add a viewable Google Drive, Google Docs, OneDrive or SharePoint link for the practical task.');
      return;
    }
    const speakerOpen=tester||speakerChallengeOpen(item,now);
    if(requiredParts.includes('speaker')&&!speakerOpen){
      setMessage('The speaker challenge is not open yet.');
      return;
    }
    if(requiredParts.includes('speaker')){const speakerLinkOk=item.weekKey==='module-03'?isClimateDebateSocialUrl(linkedin):item.weekKey==='module-05'?isSpeakerDriveUrl(linkedin):isSpeakerSocialUrl(linkedin);if(!speakerLinkOk){setMessage(item.weekKey==='module-03'?'Paste the public link to your Climate Debate post on LinkedIn, X/Twitter, Instagram, Facebook, Threads, TikTok, YouTube or Bluesky.':item.weekKey==='module-05'?'Only one viewable Google Drive link containing screenshots of your four-part response posted in the WOMATE General WhatsApp group is accepted. LinkedIn, X/Twitter and other social post links are not accepted.':'Paste a valid LinkedIn or X/Twitter speaker-post link.');return;}}

    setBusy(item.weekKey);setMessage('');
    try{
      await (tester?submitTesterWeeklyAssignment:submitWeeklyAssignment)(
        viewer.session,
        item.weekKey,
        {paragraph_response:paragraph,canvas_link:canvas,linkedin_link:linkedin}
      );

      try{
        await saveWeeklyAssignmentDraft(
          viewer.session,
          item.weekKey,
          {paragraph_response:'',canvas_link:'',linkedin_link:''}
        );
      }catch{}

      setDrafts(x=>({...x,[item.weekKey]:{}}));
      setDraftNotes(x=>({...x,[item.weekKey]:''}));
      await load();
      setMessage(currentManualRevision?'Revision submitted successfully.':'Assignment submitted successfully.');
    }catch(e){
      setMessage(e?.message||'Submission failed. Try again.');
    }finally{
      setBusy('');
    }
  }

  async function sendOptionalEvidence(item){
    const d=drafts[item.weekKey]||{},canvas=String(d.canvas_link||'').trim(),linkedin=String(d.linkedin_link||'').trim();
    if(!canvas&&!linkedin){setMessage('Add the optional Voice-Off link or your public speaker/social link first.');return}
    if(canvas&&!isPracticalFileUrl(canvas)){setMessage('Use a viewable Google Drive, Google Docs, OneDrive or SharePoint link for the optional Voice-Off.');return}
    if(linkedin&&!isClimateDebateSocialUrl(linkedin)){setMessage('Use a public LinkedIn, X/Twitter, Instagram, Facebook, Threads, TikTok, YouTube or Bluesky link.');return}
    setBusy('optional-'+item.weekKey);setMessage('');
    try{
      await submitAccommodatedOptionalEvidence(viewer.session,item.weekKey,{canvas_link:canvas,linkedin_link:linkedin});
      try{await saveWeeklyAssignmentDraft(viewer.session,item.weekKey,{paragraph_response:'',canvas_link:'',linkedin_link:''})}catch{}
      setDrafts(x=>({...x,[item.weekKey]:{}}));await load();
      setMessage('Optional Module 03 evidence saved. Your existing 100/100 WOMATE completion remains unchanged.');
    }catch(e){setMessage(e?.message||'Optional evidence could not be saved.')}finally{setBusy('')}
  }

  return <section className="ca-page">
    <div className="ca-head"><span className="ca-kicker">ASSIGNMENTS</span><h1>Weekly work.</h1><p>Save Parts 01–02 as you work. Part 03 opens after Thursday’s live session.</p><p><strong>FINAL LEADERSHIP GRACE:</strong> Monday 26 October, 06:00–18:00 GMT only. All five modules: missing submissions, requested revisions, or manual zero scores. One opportunity per affected module. NO EXTENSIONS.</p></div>
    {!available.length&&<div className="ca-empty"><h2>Your first assignment is not open yet.</h2><p>Module 01 opens Monday, 21 September 2026.</p></div>}
    {submissionsError&&<div className="ca-feedback ca-revision" role="alert"><strong>We could not confirm your submission records. This does not mean your assignment is missing or scored zero.</strong><button type="button" onClick={load}>Refresh submissions</button></div>}
    {!submissionsLoaded&&<div className="ca-feedback" role="status"><strong>Checking saved assignments with WOMATE…</strong><button type="button" onClick={load}>Retry check</button></div>}
    <div className="ca-stack">
      {available.map(item=>{
        const latestSub=latest(item.weekKey);
        const completedTruth=releasedManualCompletion(item.weekKey);
        const sub=completedTruth||latestSub;
        const count=attempts(item.weekKey),baseDraft=drafts[item.weekKey]||{};
        const manualCompleted=!!completedTruth;
        const manualRevision=!!sub&&sub.review_source==='manual'&&sub.assessment_status==='revision_required';
        const requestedParts=manualRevision?revisionParts(sub):['paragraph','practical','speaker'];
        const onlyRevision=manualRevision&&requestedParts.length<3;
        const grace=finalGraceWindow(item);
        const graceWindowOpen=isFinalGraceWindow(item,now);
        const finalRevisionGrace=graceWindowOpen;
        const individualDue=firstSubmissionDue(item,viewer);
        const firstSubmissionOpen=tester||now<=individualDue||graceWindowOpen;
        const revisionWindowOpen=tester||now<=new Date(item.resubmitUntil)||finalRevisionGrace;
        const zeroScore=!!latestSub&&latestSub.review_source==='manual'&&latestSub.final_score===0&&!(completedTruth&&Number(completedTruth.final_score)>0);
        const finalGraceEligible=!tester&&(!latestSub||manualRevision||zeroScore)&&!moduleSubmissions(item.weekKey).some(x=>new Date(x.submitted_at)>=LEADERSHIP_GRACE.start&&new Date(x.submitted_at)<LEADERSHIP_GRACE.end)&&!moduleSubmissions(item.weekKey).some(x=>x.review_source==='manual'&&x.assessment_status==='completed'&&Number(x.final_score)>0);
        const mayResubmit=tester||(manualRevision&&count<3&&revisionWindowOpen)||(finalGraceEligible&&graceWindowOpen&&count<4);
        const canSubmitForm=tester||(!sub?firstSubmissionOpen:mayResubmit);
        const graceEligible=finalGraceEligible;
        const normalWindowClosed=!sub?now>individualDue:(manualRevision&&now>new Date(item.resubmitUntil));
        const graceUpcoming=graceEligible&&now<grace.start;
        const graceActive=graceEligible&&graceWindowOpen;
        const graceStillAvailable=graceEligible&&now<=grace.end;
        const puzzleDone=puzzles.some(p=>p.week_key===item.weekKey&&p.completed);
        const speakerOpen=tester||speakerChallengeOpen(item,now);
        const d=manualRevision?{
          paragraph_response:requestedParts.includes('paragraph')?revisionDraftValue(baseDraft,'paragraph_response',sub.paragraph_response):'',
          canvas_link:requestedParts.includes('practical')?revisionDraftValue(baseDraft,'canvas_link',sub.canvas_link):'',
          linkedin_link:requestedParts.includes('speaker')?revisionDraftValue(baseDraft,'linkedin_link',sub.linkedin_link):''
        }:baseDraft;
        const parts=assignmentPartState(item,d,speakerOpen);
        const requiredReady=(!requestedParts.includes('paragraph')||parts.paragraphReady)
          &&(!requestedParts.includes('practical')||parts.canvasReady)
          &&(!requestedParts.includes('speaker')||parts.linkedinReady);
        const revisionRemaining=requestedParts.filter(part=>
          part==='paragraph'?!parts.paragraphReady:
          part==='practical'?!parts.canvasReady:
          !parts.linkedinReady
        ).length;
        const visible=scoreVisible(sub),score=finalScore(sub),status=(sub?.assessment_status||sub?.status||'submitted').replaceAll('_',' ');
        const scoreReleased=visible&&score!=null;
        // Once WOMATE has manually completed and released a result, that record
        // is the learner-facing truth. Never leave the submission form expanded
        // because of an older/stale/later attempt row.
        const archived=!!completedTruth&&scoreReleased&&!(graceWindowOpen&&zeroScore&&graceEligible);
        const remark=finalFeedback(sub)||sub?.score_band||status;
        const curriculum=moduleContent(item.moduleId);
        const paragraphPrompt=curriculum?.assignment?.paragraphPrompt||'Respond to the weekly learning task with reflection, analysis and a concrete application to climate action.';
        const practicalTitle=curriculum?.assignment?.practicalTitle||'Practical challenge';
        const practicalBrief=curriculum?.assignment?.practicalBrief||curriculum?.assignment?.canvasBrief||'Create the practical work for this module and submit a viewable Google Drive or OneDrive link.';
        const practicalInstructions=curriculum?.assignment?.practicalInstructions||'Upload the completed work to Google Drive, OneDrive or SharePoint, make the file viewable by link, and attach that link below.';
        const practicalHref=curriculum?.assignment?.practicalHref||'';
        const practicalActionLabel=curriculum?.assignment?.practicalActionLabel||'';
        const practicalLinkLabel=curriculum?.assignment?.practicalLinkLabel||'Practical task Google Drive / OneDrive link';
        const climateDebate=item.weekKey==='module-03'?climateDebateAssignment(viewer?.user?.id||viewer?.profile?.user_id):null;
        const missedFirstSubmission=submissionsLoaded&&!sub&&!firstSubmissionOpen&&!graceStillAvailable;
        if(missedFirstSubmission)return <article className="ca-card ca-result-card ca-missed-result-card" key={item.weekKey}>
          <div className="ca-result-title"><small>MODULE {item.moduleId}</small><h2>{item.title}</h2><span className="ca-result-ready">Submission window closed</span></div>
          <div className="ca-result-score"><span>FINAL SCORE</span><strong>0/100</strong></div>
          <div className="ca-missed-result-note"><strong>No submission received</strong><p>The first-submission deadline for this module has passed. Keep going - submit your next module assignment on time so WOMATE can review and count your work.</p></div>
        </article>;        if(archived){const optionalEvidenceOpen=!!sub?.optional_evidence_until&&now<=new Date(sub.optional_evidence_until);return <article className="ca-card ca-archive-row ca-result-card" key={item.weekKey}>
          <div className="ca-archive-title ca-result-title"><small>MODULE {item.moduleId}</small><h2>{item.title}</h2><span className="ca-result-ready">Your result is ready</span></div>
          <div className="ca-archive-score ca-result-score"><span>FINAL SCORE</span><strong>{score}/100</strong></div>
          <div className="ca-archive-remark ca-result-remark"><span>REMARKS</span><p>{remark}</p></div>
          {sub?.practical_waived&&<div className="ca-feedback ca-complete-locked"><span>WOMATE accommodation</span><strong>The practical task is waived for this module. Your completed result is protected.</strong></div>}
          {optionalEvidenceOpen&&<div className="ca-feedback ca-revision"><span>OPTIONAL EVIDENCE GRACE PERIOD</span><strong>Your 100/100 completion is already secured. You do not need to submit the Climate Voice-Off practical. If you still want to add the Voice-Off or your public speaker/social post, you may do so through {new Date(sub.optional_evidence_until).toLocaleString('en-GB',{timeZone:'UTC',day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})} GMT. The practical link will remain hidden from your Impact Profile; a public speaker/social link may appear there.</strong><label>Optional Climate Voice-Off link<input value={baseDraft.canvas_link||''} onChange={e=>setDrafts(x=>({...x,[item.weekKey]:{...(x[item.weekKey]||{}),canvas_link:e.target.value}}))} placeholder="Google Drive / OneDrive link"/></label><label>Optional public speaker/social link<input value={baseDraft.linkedin_link||''} onChange={e=>setDrafts(x=>({...x,[item.weekKey]:{...(x[item.weekKey]||{}),linkedin_link:e.target.value}}))} placeholder="LinkedIn, X/Twitter or other accepted public post"/></label><button type="button" className="canopyPrimary" disabled={busy==='optional-'+item.weekKey} onClick={()=>sendOptionalEvidence(item)}>{busy==='optional-'+item.weekKey?'Saving…':'Save optional evidence'}</button></div>}
          <div className="ca-archive-celebration ca-result-gif" aria-label="Celebration">
            <iframe loading="lazy" src={resultCelebrationGif(item.moduleId)} title={`Celebrating your Module ${item.moduleId} result`} allow="fullscreen"/>
          </div>
        </article>}
        return <article className="ca-card" key={item.weekKey}>
          <div className="ca-card-head"><div><small>MODULE {item.moduleId}</small><h2>{item.title}</h2></div><div className="ca-dates"><span>Due {formatCanopyDate(individualDue)}</span>{count>0&&<strong>Attempt {count} of 3</strong>}</div></div>
          {graceUpcoming&&<div className="ca-feedback ca-revision"><span>{grace.label} FINAL grace window</span><strong>Leadership has approved one final half-day opportunity for missing, zero-scored, or revision-requested Module {item.moduleId} work. It opens {formatCanopyDate(grace.start)} and closes {formatCanopyDate(grace.end)}. There will be no further grace period after this window.</strong></div>}
          {graceActive&&<div className="ca-feedback ca-revision"><span>{grace.label} FINAL grace window open</span><strong>Your final Module {item.moduleId} grace access is active now and closes {formatCanopyDate(grace.end)}. Submit before the deadline. There will be no further grace period after this window.</strong></div>}
          <div className="ca-threefold">
            <div><b>01</b><h3>Paragraph response</h3><p>{paragraphPrompt}</p></div>
            <div className="ca-practical-brief"><b>02</b><small className="ca-challenge-tag">PRACTICAL</small><h3>{practicalTitle}</h3><p>{practicalBrief}</p>{item.moduleId==='01'&&<ModuleOneCanvasGuide/>}{practicalInstructions&&<details className="ca-instructions"><summary>How to submit</summary><p>{practicalInstructions}</p></details>}{practicalHref&&<a className="ca-canvas-open-link" href={practicalHref}>{practicalActionLabel||'Open tool'}</a>}<PracticalExample assignment={curriculum?.assignment}/></div>
            <div className={item.weekKey==='module-03'?'ca-debate-summary':''}><b>03</b><h3>{item.weekKey==='module-03'?'The Climate Debate':'Speaker challenge'}</h3>{speakerOpen?item.weekKey==='module-03'?<><span className={'ca-debate-position is-'+climateDebate.position.toLowerCase()}>{climateDebate.position}</span><p className="ca-debate-motion">“{climateDebate.motion.motion}”</p><p>{climateDebate.caseText}</p><small>Your motion and position are assigned to your account and will stay the same.</small></>:<><p>{item.speakerPrompt}</p><p>{item.weekKey==='module-05'?'Post all four parts in the WOMATE General WhatsApp group, screenshot your message, and submit one viewable Google Drive link. Public posting is optional.':'Submit your LinkedIn or X/Twitter post link.'}</p></>:<p>Opens after Thursday’s live session.</p>}</div>
          </div>
          {sub&&<div className="ca-status">
            <div><span>Latest submission</span><strong>{new Date(sub.submitted_at).toLocaleString()}</strong></div>
            <div><span>Status</span><strong>{status}</strong></div>
            <div><span>Final score</span><strong>{visible?`${score}/100 · ${sub.score_band||''}`:'Awaiting WOMATE review'}</strong>{visible&&<small>{reviewLabel(sub)}</small>}</div>
            {visible&&finalFeedback(sub)&&<div className="ca-feedback"><span>Feedback</span><strong>{finalFeedback(sub)}</strong></div>}
            {manualCompleted&&<div className="ca-feedback ca-complete-locked"><span>Completed</span><strong>WOMATE has completed the manual review. This assignment is closed and no further resubmission is required.</strong></div>}
            {manualRevision&&<><div className="ca-feedback ca-revision"><span>Revision required</span><strong>WOMATE requests a {requestedParts.length===3?'revision':requestedParts.map(p=>p==='paragraph'?'paragraph':p==='practical'?'practical link':'speaker link').join(' and ')+' revision'}. Only the requested task{requestedParts.length===1?'':'s'} need to be updated.</strong></div>{finalFeedback(sub)&&<div className="ca-feedback"><span>Reviewer feedback</span><strong>{finalFeedback(sub)}</strong></div>}</>}
            {sub&&!manualCompleted&&!manualRevision&&<div className="ca-feedback ca-awaiting-review"><span>Submitted</span><strong>Your assignment is safely received and awaiting WOMATE manual review. No final score is released until the review is completed.</strong></div>}
          </div>}
          {canSubmitForm&&<div className="ca-form">

            {onlyRevision&&<p className="ca-revision-focus">Revise only your {requestedParts.map(p=>p==='paragraph'?'paragraph response':p==='practical'?'practical evidence link':'speaker post link').join(' and ')}. Your unrequested work will be carried forward unchanged.</p>}

            {!onlyRevision&&<div className="ca-assignment-progress">
              <div className="ca-assignment-progress-head">
                <strong>{parts.completed} of 3 required parts ready</strong>
                <span>{parts.remaining} remaining</span>
              </div>

              <div
                className="ca-assignment-progress-track"
                aria-label={parts.completed+' of 3 assignment parts ready'}
              >
                <span style={{width:parts.percent+'%'}}/>
              </div>

              <div className="ca-assignment-progress-parts">
                <span className={parts.paragraphReady?'ready':''}>
                  {parts.paragraphReady?'✓':'01'} Paragraph
                </span>

                <span className={parts.canvasReady?'ready':''}>
                  {parts.canvasReady?'✓':'02'} Practical task
                </span>

                <span className={
                  parts.linkedinReady
                    ?'ready'
                    :speakerOpen
                      ?''
                      :'locked'
                }>
                  {parts.linkedinReady
                    ?'✓'
                    :speakerOpen
                      ?'03'
                      :'LOCKED'} Speaker challenge
                </span>
              </div>

              {!speakerOpen&&
                <p className="ca-assignment-progress-note">
                  Part 03 opens after Thursday’s live session.
                  Save Parts 01 and 02 now and return later.
                </p>
              }
            </div>}

            {requestedParts.includes('paragraph')&&<label>
              Paragraph answer

              <textarea
                rows="8"
                value={d.paragraph_response||''}
                onChange={e=>setDrafts(x=>({
                  ...x,
                  [item.weekKey]:{
                    ...d,
                    paragraph_response:e.target.value
                  }
                }))}
                placeholder="Write your response here…"
              />

              <small className={
                parts.paragraphReady
                  ?'ca-part-ready'
                  :'ca-part-pending'
              }>
                {parts.paragraphWords} words ·
                {parts.paragraphReady
                  ?' Ready'
                  :' Minimum 80 words'}
              </small>
            </label>}

            {requestedParts.includes('practical')&&<label>
              {practicalLinkLabel}

              <input
                inputMode="url"
                value={d.canvas_link||''}
                onChange={e=>setDrafts(x=>({
                  ...x,
                  [item.weekKey]:{
                    ...d,
                    canvas_link:e.target.value
                  }
                }))}
                placeholder="Google Drive, OneDrive or SharePoint link"
              />
            </label>}

            {speakerOpen&&requestedParts.includes('speaker')&&item.weekKey==='module-03'&&<section className="ca-climate-debate" aria-label="The Climate Debate speaker assignment"><header><div><small>SPEAKER ASSIGNMENT · MODULE 03</small><h3>The Climate Debate</h3><p>Create one digital advocacy graphic defending the position WOMATE assigned to you. Publish it on your chosen social platform and invite people into the conversation.</p></div><span className={'ca-debate-position is-'+climateDebate.position.toLowerCase()}>{climateDebate.position}</span></header><div className="ca-debate-assignment"><small>YOUR MOTION</small><strong>“{climateDebate.motion.motion}”</strong><p>{climateDebate.caseText}</p></div><div className="ca-debate-requirements"><h4>Your graphic must communicate</h4><div><span>01</span><p>Your position — <b>{climateDebate.position}</b></p></div><div><span>02</span><p>Your strongest argument</p></div><div><span>03</span><p>At least <b>2 credible pieces of evidence</b></p></div><div><span>04</span><p>One African or community-specific perspective</p></div><div><span>05</span><p>A clear takeaway or call to action</p></div></div><details className="ca-debate-framework"><summary>The 5-part Climate Argument</summary><ol><li><b>CLAIM</b><span>What is your position?</span></li><li><b>EVIDENCE</b><span>What credible evidence supports it?</span></li><li><b>CONTEXT</b><span>Why does this matter, particularly in an African/community context?</span></li><li><b>COUNTERARGUMENT</b><span>What would someone on the other side say?</span></li><li><b>ACTION</b><span>After reading your argument, what should your audience think, discuss or do?</span></li></ol></details><div className="ca-debate-social"><h4>Make the graphic visual — not a mini essay</h4><p>Lead with one compelling argument. Put the fuller evidence and context in your caption. Invite responses or discussion.</p><p><b>Tag:</b> WOMATE + the speaker · <b>Hashtag:</b> #WOMATEClimateDebate</p></div><label className="ca-debate-link">Published Climate Debate post link<input inputMode="url" value={d.linkedin_link||''} onChange={e=>setDrafts(x=>({...x,[item.weekKey]:{...d,linkedin_link:e.target.value}}))} placeholder="Paste the public link to your post"/><small>Accepted: LinkedIn, X/Twitter, Instagram, Facebook, Threads, TikTok, YouTube or Bluesky.</small></label></section>}
            {speakerOpen&&item.weekKey==='module-05'&&<section className="ca-climate-debate" aria-label="Module 05 speaker assignment by Yvonne Otieno">
              <header><div><small>SPEAKER ASSIGNMENT · MODULE 05 · YVONNE OTIENO</small><h3>Community Climate Leadership Challenge</h3><p>Explore a real climate problem you can see in your community. Prepare a concise, one-page response covering all four parts below. Do not offer solutions before listening to affected people.</p></div></header>
              <div className="ca-debate-requirements"><h4>Your four-part challenge</h4>
                <div><span>01</span><p><b>Observe:</b> Choose one climate-related problem you have personally noticed in your community. Explain what is happening, where and who is affected.</p></div>
                <div><span>02</span><p><b>Listen:</b> Speak with at least three people affected by the problem. Summarise what each person says without offering solutions yet. Protect their privacy; do not share names or identifying details without permission.</p></div>
                <div><span>03</span><p><b>Map influence:</b> Identify who contributes to the problem, who benefits, who regulates it and who could help address it. Be specific and fair.</p></div>
                <div><span>04</span><p><b>Take action:</b> Choose one realistic action you can take in the next 30 days and identify one person you will invite to help you.</p></div>
              </div>
              <div className="ca-debate-social"><h4>How to participate and submit</h4>
                <p><b>1. WhatsApp:</b> Type your four-part response directly in the WOMATE She Leads General WhatsApp group so fellow learners can benefit from your experience.</p>
                <p><b>2. Screenshots:</b> Capture clear screenshot(s) showing your own answers as posted in the group.</p>
                <p><b>3. Google Drive:</b> Upload the screenshot(s) to Google Drive, share the file or folder as “Anyone with the link → Viewer”, and copy one accessible Drive link.</p>
                <p><b>4. Canopy:</b> Paste that Google Drive link under Speaker Assignment below.</p>
                <p><b>Mandatory:</b> Only a Google Drive link containing screenshots of your answers posted in the WOMATE General WhatsApp group will be accepted. A direct WhatsApp message, plain text, LinkedIn link or other social-media URL does not replace this evidence.</p>
                <p>Sharing your reflections publicly is optional. You may tag WOMATE and <a href="https://www.linkedin.com/in/yvonneotieno/" target="_blank" rel="noopener noreferrer">speaker Yvonne Otieno</a> if you choose; it is not required for grading.</p>
              </div>
              {requestedParts.includes('speaker')&&<label className="ca-debate-link">Speaker Assignment · Google Drive screenshots link<input inputMode="url" value={d.linkedin_link||''} onChange={e=>setDrafts(x=>({...x,[item.weekKey]:{...d,linkedin_link:e.target.value}}))} placeholder="https://drive.google.com/file/d/… or https://drive.google.com/drive/folders/…"/><small>One shareable Google Drive file or folder link only. Ensure your screenshots show the answers posted in WhatsApp.</small></label>}
            </section>}
            {speakerOpen&&requestedParts.includes('speaker')&&item.weekKey!=='module-03'&&item.weekKey!=='module-05'&&<label>Speaker-task post link (LinkedIn or X/Twitter)<input inputMode="url" value={d.linkedin_link||''} onChange={e=>setDrafts(x=>({...x,[item.weekKey]:{...d,linkedin_link:e.target.value}}))} placeholder="https://linkedin.com/… or https://lnkd.in/…"/></label>}

            <div className="ca-assignment-form-actions">

              <button
                type="button"
                className="ca-save-progress"
                disabled={draftBusy===item.weekKey}
                onClick={()=>saveProgress(item)}
              >
                {draftBusy===item.weekKey
                  ?'Saving…'
                  :'Save progress'}
              </button>

              <button
                type="button"
                disabled={
                  busy===item.weekKey||
                  (requestedParts.includes('speaker')&&!speakerOpen)||
                  !requiredReady
                }
                onClick={()=>send(item)}
              >
                {busy===item.weekKey
                  ?'Submitting…'
                  :requestedParts.includes('speaker')&&!speakerOpen
                    ?'Final submit opens Thursday'
                    :!requiredReady
                      ?'Complete '+(onlyRevision?revisionRemaining:parts.remaining)+
                        ' remaining part'+
                        ((onlyRevision?revisionRemaining:parts.remaining)===1?'':'s')
                      :sub
                        ?'Submit revision'
                        :'Submit final assignment'}
              </button>

            </div>

            {draftNotes[item.weekKey]&&
              <small className="ca-draft-note">
                {draftNotes[item.weekKey]}
              </small>
            }

            {manualRevision&&!tester&&
              <small>
                You only need to revise {requestedParts.map(p=>p==='paragraph'?'the paragraph':p==='practical'?'the practical evidence link':'the speaker link').join(' and ')}. Your other submitted work is retained automatically. {Math.max(0,3-count)} additional submission attempt{3-count===1?'':'s'} available.
              </small>
            }

            {sub&&tester&&
              <small>
                Tester mode has no date or attempt lock.
              </small>
            }

          </div>}
          {!sub&&!firstSubmissionOpen&&graceUpcoming&&<p className="ca-locked">Normal submission window closed. Final grace opens 26 October, 06:00–18:00 GMT.</p>}
          {!sub&&!firstSubmissionOpen&&!graceUpcoming&&<p className="ca-locked">Submission closed. The Sunday deadline has passed.</p>}
          {sub&&manualRevision&&!revisionWindowOpen&&graceUpcoming&&<p className="ca-locked">Normal revision window closed. Final grace opens 26 October, 06:00–18:00 GMT.</p>}
          {sub&&manualRevision&&!revisionWindowOpen&&!graceUpcoming&&<p className="ca-locked">Revision window closed. The Wednesday deadline has passed.</p>}
          {sub&&!manualRevision&&!mayResubmit&&<p className="ca-locked">{manualCompleted?'Completed and closed.':'Submitted. Resubmission opens only when WOMATE requests a revision.'}</p>}
          <WeeklyPuzzle viewer={viewer} item={item} completed={puzzleDone} onComplete={load}/>
        </article>
      })}
    </div>
    {message&&<div className="ca-toast" role="status">{message}</div>}
  </section>
}
