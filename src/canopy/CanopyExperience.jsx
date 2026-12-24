import React,{useEffect,useMemo,useRef,useState} from 'react';
import {ArrowRight,BadgeCheck,Brain,BriefcaseBusiness,Check,ExternalLink,Play,Printer,RotateCcw,Sparkles,Star,Trophy,Users,Zap} from 'lucide-react';
import {modules} from './canopyData';
import {PracticeComplete} from './CanopyLessonFocus';
import {CANOPY_ASSIGNMENT_SCHEDULE,formatCanopyDate,getLiveSessionAt} from './canopySchedule';
import { getFeaturedSpotlights,getCanopySpecialRecognitions,reactToCanopySpotlight,submitCanopySpotlightProfessionalImage,getMyCanopyMissionHub,getMyCanopyMissionCompletion } from './canopyApi';
import {playCanopyCorrectSound,playCanopyErrorSound,primeCanopyFeedbackAudio} from './canopyFeedbackAudio';

export const CANOPY_JOURNEY_STAGES=[
  {moduleId:'01',label:'Understand'},
  {moduleId:'02',label:'Empathise'},
  {moduleId:'03',label:'Influence'},
  {moduleId:'04',label:'Advocate'},
  {moduleId:'05',label:'Lead'}
];

const REFLECTION_PROMPTS={
  '02.1':'Whose experience is easy to miss when we describe this climate issue?',
  '03.4':'Write the one sentence you would want a decision-maker to remember.',
  '04.4':'Which result would prove your campaign worked beyond views and likes?',
  '05.1':'What kind of climate leader do you want people to experience you as?'
};

const LESSON_ACTIVITIES={
  '02.2':{type:'truth-myth',eyebrow:'MYTH BUSTER',title:'Climate justice, fast.',intro:'10 seconds per card. Swipe or tap Truth / Myth.',items:[
    ['All women experience climate impacts in the same way.',false,'Age, income, disability, location and livelihood can change both risk and capacity.'],
    ['Access to finance can change a person’s ability to adapt.',true,'Finance can affect whether someone can invest in safer livelihoods, tools or recovery.'],
    ['Migration is an equally available adaptation option for everyone.',false,'Money, care responsibilities, health, culture and safety can all shape whether someone can move.'],
    ['Care responsibilities can shape climate vulnerability.',true,'Extra care work can affect time, mobility, income and recovery after a shock.']
  ]},
  '02.3':{type:'word-search',eyebrow:'BRAIN TEASER',title:'Climate justice word search.',words:['EQUITY','VOICE','POWER','AGENCY','JUSTICE','GENDER'],grid:[
    'ZPFVRGOPOWER','QGXYREDNEGEN','UMDMNGAIZSJA','GFMJUSTICETU','SDBEGOIAYTKJ','MECYCNEGACCG',
    'SCUHATLLYTOE','SIPSEMFTUEJH','TOHXGFIXURGV','MVPTCUNBDDBQ','IHXWQMINTPJQ','FXCEEHPRUTTC'
  ],placements:{JUSTICE:[3,3,3,9],EQUITY:[6,8,11,3],AGENCY:[5,3,5,8],GENDER:[1,4,1,9],VOICE:[5,1,9,1],POWER:[0,7,0,11]}},
  '02.4':{type:'choice',eyebrow:'QUICK DECISION',title:'Who gets a real seat at the table?',rounds:[
    {q:'A district is planning flood adaptation. Which option is most meaningful?',options:['Invite women after the plan is finished.','Include affected women early, listen to priorities and show how input changed the plan.','Ask one woman to speak for every community.'],answer:1,explanation:'Participation is meaningful when people can influence the decision, not simply attend.'}
  ]},
  '03.1':{type:'choice',eyebrow:'POLICY CHECK',title:'Who can move the rule?',rounds:[
    {q:'A market needs enforceable waste-separation rules. Who is most likely to have formal authority?',options:['A random social-media account','The relevant local authority or regulator','A visiting influencer'],answer:1,explanation:'Good advocacy identifies the institution with the mandate to act.'}
  ]},
  '03.2':{type:'word-search',eyebrow:'BRAIN TEASER',title:'Policy word search.',words:['POLICY','BUDGET','DATA','GOVERN','RULES','NDC'],grid:[
    'OCGFAARMLPFK','LDUGOTBCROEZ','YNUXGAUWDLBG','NDESBDOBDIPW','QESJVUXPPCSX','CUWLZDDZTYEI',
    'DAFQLUCGKDLF','UWTNWIFBECUG','LVDGRIPCFTRA','IYNREVOGDSPT','GMLDXQFBHMTB','GGYPUMBYWWNO'
  ],placements:{POLICY:[0,9,5,9],BUDGET:[3,4,8,9],GOVERN:[9,2,9,7],RULES:[4,10,8,10],DATA:[0,5,3,5],NDC:[0,1,2,1]}},
  '03.3':{type:'truth-myth',eyebrow:'POLICY MYTH BUSTER',title:'Ambition is not implementation.',intro:'10 seconds per card.',items:[
    ['A strong policy on paper guarantees strong delivery.',false,'Delivery still depends on budget, capacity, coordination, timelines and accountability.'],
    ['Evidence can strengthen a policy ask.',true,'Specific evidence helps decision-makers understand scale, urgency and practical options.'],
    ['Young people can only influence policy after they hold public office.',false,'Consultations, research, coalitions, public comment and organised advocacy can all create entry points.'],
    ['Clear responsibility makes implementation easier to track.',true,'Named institutions, timelines and measurable actions make accountability more practical.']
  ]},
  '04.1':{type:'choice',eyebrow:'ADVOCACY SPRINT',title:'Choose the strongest call to action.',rounds:[
    {q:'Which ending gives an audience the clearest next step?',options:['Climate change is serious.','Someone should do something.','This Saturday, join the community drain clean-up and bring one reusable sack.'],answer:2,explanation:'A specific action, time and behaviour is easier to act on than a vague appeal.'}
  ]},
  '04.2':{type:'truth-myth',eyebrow:'TRUTH / MYTH',title:'Credible climate communication.',intro:'10 seconds per card.',items:[
    ['A personal flood story can replace broader evidence about climate trends.',false,'Lived experience adds meaning, but it should not be presented as comprehensive scientific proof.'],
    ['A strong climate message can be emotional and evidence-based at the same time.',true,'Human stories and reliable evidence can strengthen each other when their roles are clear.'],
    ['More views always means a campaign created real-world change.',false,'Reach matters, but action, participation, policy response or behaviour change are stronger outcome measures.'],
    ['A clear audience makes an advocacy message easier to design.',true,'Knowing who must think, feel or act differently sharpens the message and call to action.']
  ]},
  '04.3':{type:'choice',eyebrow:'ETHICS CHECK',title:'Tell the story without exploiting it.',rounds:[
    {q:'You filmed a person affected by flooding. What should happen before publishing?',options:['Post immediately because the issue is important.','Get informed permission and avoid exposing details that could harm or embarrass them.','Add dramatic music so the clip performs better.'],answer:1,explanation:'Advocacy should protect dignity, consent and safety.'}
  ]},
  '05.2':{type:'word-search',eyebrow:'BRAIN TEASER',title:'Career word search.',words:['NETWORK','SKILL','PORTFOLIO','ACTION','CAREER','LEAD'],grid:[
    'FWKTJPTFYXLN','NZKULOYSVQBX','UDXAHRPCZISC','SDAGGTGTCCVY','ASNEQFLVLAEN','KACELOOLBYAS',
    'RYGZRLNOITCA','OHVDKILCZKXP','WJAYVOAZAPSJ','TTKKQEXKDKMP','EYOIGCQGEIDF','NNQEEREERACZ'
  ],placements:{PORTFOLIO:[0,5,8,5],NETWORK:[5,0,11,0],ACTION:[6,6,6,11],CAREER:[11,5,11,10],SKILL:[4,6,8,10],LEAD:[2,1,5,4]}},
  '05.3':{type:'choice',eyebrow:'NETWORKING',title:'Which follow-up builds a real relationship?',rounds:[
    {q:'You meet a climate professional after a session. What is the strongest follow-up?',options:['Send “Hi” every week.','Send one specific note about what you learned, connect it to your interest, and ask for one reasonable next step.','Immediately ask them to find you a job.'],answer:1,explanation:'Specific, respectful follow-up makes it easier for someone to remember you and respond.'}
  ]},
  '05.4':{type:'truth-myth',pair:true,eyebrow:'FINAL QUICKFIRE',title:'Solo or with a colleague.',intro:'10 seconds per card. Build a combo.',items:[
    ['Leadership requires having the biggest title in the room.',false,'Leadership can be demonstrated through initiative, trust, delivery and influence.'],
    ['A portfolio can show evidence of what you can actually do.',true,'Practical work gives employers and fellowships something concrete to assess.'],
    ['Networking works best when every interaction starts with asking for a favour.',false,'Strong networks grow through relevance, reciprocity and thoughtful follow-up.'],
    ['A 30-day action can be more useful than a vague one-year ambition.',true,'A near-term action creates evidence, momentum and learning.'],
    ['Climate leadership can happen in communities, schools, policy, research, business and technology.',true,'There is no single climate-career pathway.']
  ]}
};

const NOTES_KEY='womate_canopy_reflection_notes_v1';
const PLAY_KEY='womate_canopy_learning_play_v1';
const GAME_SECONDS=10;

export function getCanopyReflectionNotes(){
  try{return JSON.parse(localStorage.getItem(NOTES_KEY)||'{}')||{}}catch{return {}}
}
function persistCanopyReflectionNotes(notes){
  try{localStorage.setItem(NOTES_KEY,JSON.stringify(notes))}catch{}
}
function getPlayProgress(){
  try{return JSON.parse(localStorage.getItem(PLAY_KEY)||'{}')||{}}catch{return {}}
}
function persistPlayProgress(progress){
  try{localStorage.setItem(PLAY_KEY,JSON.stringify(progress))}catch{}
}

export function CanopyJourneyMap({progress=[],compact=false}){
  const done=new Set((progress||[]).filter(x=>x.completed).map(x=>x.lesson_id));
  return <section className={`cx-journey ${compact?'is-compact':''}`} aria-label="She Leads progress">
    {!compact&&<div className="cx-journey-head"><h2>Progress</h2></div>}
    <div className="cx-journey-track">
      {CANOPY_JOURNEY_STAGES.map((stage,index)=>{
        const module=modules.find(m=>m.id===stage.moduleId);
        const count=module?.lessons.filter(l=>done.has(l.id)).length||0;
        const total=module?.lessons.length||1;
        const complete=count===total;
        const active=!complete&&count>0;
        return <div className={`cx-journey-stop ${complete?'is-complete':active?'is-active':''}`} key={stage.moduleId}>
          <div className="cx-journey-node">{complete?<Check size={15}/>:String(index+1).padStart(2,'0')}</div>
          <strong>{stage.label}</strong>
        </div>;
      })}
    </div>
  </section>;
}

function useCountdown(target){
  const[now,setNow]=useState(()=>Date.now());
  useEffect(()=>{const t=window.setInterval(()=>setNow(Date.now()),1000);return()=>window.clearInterval(t)},[]);
  const targetTime=target?new Date(target).getTime():now;
  const distance=Math.max(0,targetTime-now);
  return {
    ended:distance<=0,
    days:Math.floor(distance/86400000),
    hours:Math.floor((distance%86400000)/3600000),
    minutes:Math.floor((distance%3600000)/60000),
    seconds:Math.floor((distance%60000)/1000)
  };
}

export function CanopyLiveCountdown({item}){
  const liveAt=getLiveSessionAt(item);
  const countdown=useCountdown(liveAt);
  if(!item)return null;
  const speakerAt=new Date(item.speakerOpensAt);
  const now=new Date();
  const liveEnded=now>=speakerAt;
  const actionLabel=liveEnded?'Watch session / replay':countdown.ended?'Join live on YouTube':'Open YouTube session';
  return <section className={`cx-live ${item.livePoster?'has-poster':''} ${liveEnded?'is-complete':countdown.ended?'is-live':''}`}>
    {item.livePoster&&<img className="cx-live-poster" src={item.livePoster} alt={`Module ${item.moduleId} live session flyer`} loading="lazy"/>}
    <div className="cx-live-body">
      <div className="cx-live-pulse" aria-hidden="true"><span/></div>
      <div className="cx-live-copy"><small>{liveEnded?'SESSION COMPLETE':countdown.ended?'LIVE SESSION · NOW':'NEXT LIVE SESSION'}</small><h3>Module {item.moduleId} · {item.title}</h3><p>Thu · 4 PM GMT{item.liveSpeaker?` · ${item.liveSpeaker}`:''}</p>{item.liveSpeakerRole&&<span className="cx-live-speaker-role">{item.liveSpeakerRole}</span>}</div>
      {!liveEnded&&!countdown.ended&&<div className="cx-countdown" aria-label={`${countdown.days} days ${countdown.hours} hours ${countdown.minutes} minutes until live session`}>
        {[['DAYS',countdown.days],['HRS',countdown.hours],['MIN',countdown.minutes],['SEC',countdown.seconds]].map(([label,value])=><div key={label}><strong>{String(value).padStart(2,'0')}</strong><span>{label}</span></div>)}
      </div>}
      {item.liveUrl?<a className="cx-link" href={item.liveUrl} target="_blank" rel="noreferrer">{actionLabel} <ExternalLink size={14}/></a>:<button type="button" className="cx-link" onClick={()=>{window.history.pushState({},'','/canopy/notifications');window.dispatchEvent(new CustomEvent('womate:navigate',{detail:{path:'/canopy/notifications'}}))}}>Session details <ArrowRight size={14}/></button>}
    </div>
  </section>;
}

function currentAssignment(now=new Date()){
  const started=CANOPY_ASSIGNMENT_SCHEDULE.filter(x=>now>=new Date(x.weekStartsAt));
  const current=started.find(x=>now<=new Date(x.dueAt));
  if(current)return current;
  return CANOPY_ASSIGNMENT_SCHEDULE.find(x=>now<new Date(x.weekStartsAt))||started.at(-1)||null;
}

export function CanopyThisWeek({progress=[],submissions=[],next}){
  const item=currentAssignment();
  if(!item)return null;
  const completed=new Set((progress||[]).filter(x=>x.completed).map(x=>x.lesson_id));
  const currentModule=modules.find(m=>String(m.id)===String(item.moduleId));
  const currentLesson=currentModule?.lessons?.find(l=>!completed.has(l.id))||currentModule?.lessons?.[0]||null;
  const submission=(submissions||[]).filter(s=>s.week_key===item.weekKey).sort((a,b)=>new Date(b.submitted_at)-new Date(a.submitted_at))[0];
  const now=new Date();
  const speakerOpen=now>=new Date(item.speakerOpensAt);
  const duePassed=now>new Date(item.dueAt);
  const goTo=path=>{window.history.pushState({},'',path);window.dispatchEvent(new CustomEvent('womate:navigate',{detail:{path:path}}));window.scrollTo({top:0,behavior:'smooth'})};
  return <section className="cx-week">
    <header><span>THIS WEEK</span><strong>Module {item.moduleId}</strong></header>
    <div className="cx-week-list">
      <div className="cx-week-row"><small>LEARN</small><strong>{currentLesson?currentLesson.title:'Module complete'}</strong><button className="cx-text-action" onClick={()=>goTo(currentLesson?`/canopy/course/she-leads/${item.moduleId}/${currentLesson.id}`:'/canopy/course/she-leads')}>{currentLesson?'Continue':'Open course'} <ArrowRight size={14}/></button></div>
      <div className="cx-week-row"><small>ASSIGNMENT</small><strong>{submission?'Submitted':duePassed?'Closed':`Due ${formatCanopyDate(item.dueAt)}`}</strong><button className="cx-text-action" onClick={()=>goTo('/canopy/assignments')}>Open <ArrowRight size={14}/></button></div>
      <div className="cx-week-row"><small>SPEAKER</small><strong>{speakerOpen?'Challenge open':'Opens Thu - 6 PM GMT'}</strong><button className="cx-text-action" onClick={()=>goTo('/canopy/assignments')}>View <ArrowRight size={14}/></button></div>
    </div>
    <CanopyLiveCountdown item={item}/>
  </section>;
}

function savePlayResult(lessonId,result){
  const all=getPlayProgress();
  const next={...all,[lessonId]:{...result,lessonId,completedAt:new Date().toISOString()}};
  persistPlayProgress(next);
  return next[lessonId];
}

function ActivityComplete({saved,onReplay,pairMode=false}){
 const title=saved?.type==='word-search'?'Word search completed':saved?.type==='truth-myth'?'Myth Busters completed':'Practice completed';
 const detail=pairMode&&saved?.pairScores?('Player 1: '+saved.pairScores[0]+' · Player 2: '+saved.pairScores[1]):((saved?.score||0)+'/'+(saved?.total||0)+(saved?.type==='word-search'?' words found':' correct')+(saved?.points?' · '+saved.points+' pts':''));
 return <PracticeComplete title={title} message="Well done. You can replay this activity anytime." detail={detail} onReplay={onReplay} celebrate={Date.now()-Date.parse(saved?.completedAt)<2000}/>;
}

function TruthMythGame({lessonId,activity}){
  const stored=getPlayProgress()[lessonId];
  const[complete,setComplete]=useState(stored||null);
  const[playing,setPlaying]=useState(false);
  const[index,setIndex]=useState(0);
  const[time,setTime]=useState(GAME_SECONDS);
  const[score,setScore]=useState(0);
  const[points,setPoints]=useState(0);
  const[streak,setStreak]=useState(0);
  const[bestCombo,setBestCombo]=useState(0);
  const[feedback,setFeedback]=useState(null);
  const[choice,setChoice]=useState(null);
  const answeredRef=useRef(false);
  const[pairMode,setPairMode]=useState(false);
  const[pairScores,setPairScores]=useState([0,0]);
  const dragStart=useRef(null);
  const items=activity.items||[];
  const current=items[index];
  function reset(){answeredRef.current=false;setChoice(null);setComplete(null);setPlaying(false);setIndex(0);setTime(GAME_SECONDS);setScore(0);setPoints(0);setStreak(0);setBestCombo(0);setFeedback(null);setPairScores([0,0])}
  function finish(nextScore,nextPoints,nextBest,nextPair){setPlaying(false);setComplete(savePlayResult(lessonId,{type:'truth-myth',score:nextScore,points:nextPoints,total:items.length,bestCombo:nextBest,pairMode,pairScores:nextPair}))}
  function answer(choice){
    if(!playing||feedback||!current||answeredRef.current)return;
    answeredRef.current=true;setChoice(choice);
    const correct=choice===current[1];
    const nextStreak=correct?streak+1:0;
    const nextBest=Math.max(bestCombo,nextStreak);
    const correctPoint=correct?1:0;
    const nextScore=score+correctPoint;
    const earned=correct?Math.max(1,nextStreak):0;
    const nextPoints=points+earned;
    const player=index%2;
    const nextPair=[...pairScores];if(pairMode&&correct)nextPair[player]+=1;
    setScore(nextScore);setPoints(nextPoints);setStreak(nextStreak);setBestCombo(nextBest);setPairScores(nextPair);setFeedback(correct?'correct':'wrong');
    try{navigator.vibrate?.(correct?25:[35,30,35])}catch{}
    if(correct)playCanopyCorrectSound();else playCanopyErrorSound();
    }
  function nextCard(){if(!feedback||!answeredRef.current)return;answeredRef.current=false;setFeedback(null);setChoice(null);if(index>=items.length-1)finish(score,points,bestCombo,pairScores);else{setIndex(i=>i+1);setTime(GAME_SECONDS)}
  }
  useEffect(()=>{if(!playing||feedback||complete)return;const t=window.setTimeout(()=>{if(time<=1)answer(null);else setTime(v=>v-1)},1000);return()=>window.clearTimeout(t)},[playing,feedback,complete,time,index]);
  if(complete)return <ActivityComplete saved={complete} pairMode={complete.pairMode} onReplay={reset}/>;
  if(!playing)return <div className="cx-game-start"><div><Brain size={20}/><small>{activity.eyebrow||'QUICK GAME'}</small><h3>{activity.title}</h3><p>{activity.intro||'A quick, ungraded challenge to test your instinct.'}</p></div>{activity.pair&&<label className="cx-pair-toggle"><input type="checkbox" checked={pairMode} onChange={e=>setPairMode(e.target.checked)}/><span><Users size={15}/> Play with a colleague</span></label>}<button type="button" onClick={()=>{primeCanopyFeedbackAudio();setPlaying(true);setTime(GAME_SECONDS)}}><Play size={15}/> Start challenge</button></div>;
  const activePlayer=pairMode?(index%2)+1:null;
  return <div className={`cx-game cx-truthmyth ${feedback?`is-${feedback}`:''}`}>
    <div className="cx-game-top"><span>{activity.eyebrow||'MYTH BUSTER'}</span><div><b>{activePlayer?`PLAYER ${activePlayer}`:`COMBO ×${Math.max(1,streak)}`}</b><em>{time}s</em></div></div>
    <div className="cx-timer"><span style={{width:`${(time/GAME_SECONDS)*100}%`}}/></div>
    <div className="cx-game-card cx-myth-context" onPointerDown={e=>{dragStart.current=e.clientX}} onPointerCancel={()=>{dragStart.current=null}} onPointerUp={e=>{if(dragStart.current==null)return;const delta=e.clientX-dragStart.current;dragStart.current=null;if(delta>55)answer(true);else if(delta<-55)answer(false)}}>
      <small>Card {index+1} of {items.length}</small>
      <div className="cx-myth-topic">{activity.topic||activity.title}</div>
      {activity.question&&<><span className="cx-myth-label">QUESTION</span><h3 className="cx-myth-question">{activity.question}</h3></>}
      <span className="cx-myth-label">{activity.question?'PROPOSED ANSWER':'STATEMENT'}</span><p className="cx-myth-statement">{current?.[0]}</p>
      {!feedback&&<p className="cx-myth-prompt">{activity.question?'Is this a correct answer to the question?':'Is this statement true or a myth?'}</p>}
      {feedback&&<div className={'cx-myth-result '+(current?.[1]?'is-truth':'is-myth')} role="status"><strong>{choice===null?'Time is up':feedback==='correct'?'Correct!':'Not quite.'} · {current?.[1]?'TRUTH':'MYTH'}</strong><p>{choice===null?'No answer selected.':'You chose '+(choice?'Truth.':'Myth.')} {current?.[2]}</p></div>}
    </div>
    {feedback?<div className="cx-myth-next"><button type="button" className="canopySecondary" onClick={nextCard}>{index>=items.length-1?'See results':'Next statement'} <ArrowRight size={16}/></button></div>:<div className="cx-swipe-actions"><button type="button" className="is-myth" onClick={()=>answer(false)}>← Myth</button><button type="button" className="is-truth" onClick={()=>answer(true)}>Truth →</button></div>}
    <p className="cx-swipe-hint">{feedback?'Review the explanation before continuing.':'Swipe the card or tap a side. Not graded.'}</p>
  </div>;
}

function WordSearchGame({lessonId,activity}){
  const stored=getPlayProgress()[lessonId];
  const[complete,setComplete]=useState(stored||null);
  const[found,setFound]=useState(()=>new Set());
  const[startCell,setStartCell]=useState(null);
  const[feedback,setFeedback]=useState('');
  const words=activity.words||[];
  const placements=activity.placements||{};
  const grid=activity.grid||[];
  const isSameSegment=(a,b)=>a&&b&&a[0]===b[0]&&a[1]===b[1]&&a[2]===b[2]&&a[3]===b[3];
  const reverse=seg=>[seg[2],seg[3],seg[0],seg[1]];
  const cellOnSegment=(seg,r,c)=>{
    if(!seg)return false;
    const[r1,c1,r2,c2]=seg,dr=Math.sign(r2-r1),dc=Math.sign(c2-c1),steps=Math.max(Math.abs(r2-r1),Math.abs(c2-c1));
    for(let i=0;i<=steps;i++)if(r1+(dr*i)===r&&c1+(dc*i)===c)return true;
    return false;
  };
  function reset(){setComplete(null);setFound(new Set());setStartCell(null);setFeedback('')}
  function tap(r,c){
    if(complete)return;
    if(!startCell){primeCanopyFeedbackAudio();setStartCell([r,c]);setFeedback('');return}
    const selection=[startCell[0],startCell[1],r,c];
    const word=words.find(w=>!found.has(w)&&(isSameSegment(placements[w],selection)||isSameSegment(reverse(placements[w]),selection)));
    setStartCell(null);
    if(!word){setFeedback('Try another line.');try{navigator.vibrate?.([25,20,25])}catch{};playCanopyErrorSound();window.setTimeout(()=>setFeedback(''),700);return}
    const next=new Set(found);next.add(word);setFound(next);setFeedback(`${word} found`);try{navigator.vibrate?.(20)}catch{};playCanopyCorrectSound()
    if(next.size===words.length)setComplete(savePlayResult(lessonId,{type:'word-search',score:next.size,total:words.length}));
    else window.setTimeout(()=>setFeedback(''),650);
  }
  if(complete)return <ActivityComplete saved={complete} onReplay={reset}/>;
  return <div className="cx-game cx-wordsearch">
    <div className="cx-game-top"><span>{activity.eyebrow||'BRAIN TEASER'}</span><b>{found.size}/{words.length}</b></div>
    <h3>{activity.title}</h3>
    <p className="cx-game-intro">Tap the first and last letter of each word.</p>
    <div className="cx-wordsearch-layout">
      <div className="cx-wordsearch-words">{words.map(word=><span key={word} className={found.has(word)?'is-found':''}>{found.has(word)?'✓ ':''}{word}</span>)}</div>
      <div className={`cx-wordsearch-grid ${feedback==='Try another line.'?'is-wrong':''}`} style={{'--cols':grid[0]?.length||12}}>
        {grid.flatMap((row,r)=>row.split('').map((letter,c)=>{
          const selected=startCell?.[0]===r&&startCell?.[1]===c;
          const inFound=words.some(word=>found.has(word)&&cellOnSegment(placements[word],r,c));
          return <button type="button" key={`${r}-${c}`} className={`${selected?'is-start ':''}${inFound?'is-found':''}`} onClick={()=>tap(r,c)} aria-label={`row ${r+1} column ${c+1} ${letter}`}>{letter}</button>;
        }))}
      </div>
    </div>
    {feedback&&<p className="cx-wordsearch-feedback">{feedback}</p>}
  </div>;
}

function ChoiceGame({lessonId,activity}){
  const stored=getPlayProgress()[lessonId];
  const[complete,setComplete]=useState(stored||null);const[index,setIndex]=useState(0);const[score,setScore]=useState(0);const[feedback,setFeedback]=useState(null);
  const round=activity.rounds?.[index];
  function reset(){setComplete(null);setIndex(0);setScore(0);setFeedback(null)}
  function choose(choiceIndex){if(feedback)return;const correct=choiceIndex===round.answer;const next=score+(correct?1:0);setScore(next);setFeedback({correct,text:round.explanation});try{navigator.vibrate?.(correct?20:[30,25,30])}catch{};if(correct)playCanopyCorrectSound();else playCanopyErrorSound();window.setTimeout(()=>{if(index>=activity.rounds.length-1)setComplete(savePlayResult(lessonId,{type:'choice',score:next,total:activity.rounds.length}));else{setIndex(i=>i+1);setFeedback(null)}},900)}
  if(complete)return <ActivityComplete saved={complete} onReplay={reset}/>;
  return <div className={`cx-game cx-choice ${feedback?(feedback.correct?'is-correct':'is-wrong'):''}`}><div className="cx-game-top"><span>{activity.eyebrow}</span><Zap size={16}/></div><h3>{activity.title}</h3><p className="cx-choice-question">{round?.q}</p><div className="cx-choice-grid">{round?.options.map((option,i)=><button type="button" key={option} onClick={()=>choose(i)}>{option}</button>)}</div>{feedback&&<p className="cx-game-feedback">{feedback.text}</p>}</div>;
}

function ReflectionCard({moduleId,lessonId,prompt}){
  const[notes,setNotes]=useState(()=>getCanopyReflectionNotes());
  const existing=notes[lessonId]?.text||'';
  const[value,setValue]=useState(existing);
  const[editing,setEditing]=useState(!existing);
  function save(){const text=value.trim();if(!text)return;const next={...notes,[lessonId]:{lessonId,moduleId,text,savedAt:new Date().toISOString()}};setNotes(next);persistCanopyReflectionNotes(next);setEditing(false)}
  if(existing&&!editing)return <aside className="cx-reflect is-saved"><div className="cx-reflect-icon"><Check size={17}/></div><div className="cx-reflect-main"><small>PAUSE & APPLY · SAVED</small><h3>{prompt}</h3><blockquote>{existing}</blockquote><div><button type="button" onClick={()=>setEditing(true)}>Edit note</button><span>Saved on this device</span></div></div></aside>;
  return <aside className="cx-reflect"><div className="cx-reflect-icon"><Sparkles size={17}/></div><div className="cx-reflect-main"><small>PAUSE & APPLY · PRIVATE NOTE</small><h3>{prompt}</h3><p>Private · not graded.</p><textarea rows="3" value={value} onChange={e=>setValue(e.target.value)} placeholder="Write one honest thought…" maxLength={360}/><div><button type="button" onClick={save} disabled={!value.trim()}>Save reflection</button><span>{value.length}/360</span></div></div></aside>;
}

export function CanopyLessonActivity({moduleId,lessonId,activityOverride=null}){
  if(activityOverride){
    if(activityOverride.type==='truth-myth')return <TruthMythGame lessonId={lessonId} activity={activityOverride}/>;
    if(activityOverride.type==='word-search')return <WordSearchGame lessonId={lessonId} activity={activityOverride}/>;
    return <ChoiceGame lessonId={lessonId} activity={activityOverride}/>;
  }
  if(!['02','03','04','05'].includes(String(moduleId)))return null;
  const prompt=REFLECTION_PROMPTS[lessonId];
  if(prompt)return <ReflectionCard moduleId={moduleId} lessonId={lessonId} prompt={prompt}/>;
  const activity=LESSON_ACTIVITIES[lessonId];
  if(!activity)return null;
  if(activity.type==='truth-myth')return <TruthMythGame lessonId={lessonId} activity={activity}/>;
  if(activity.type==='word-search')return <WordSearchGame lessonId={lessonId} activity={activity}/>;
  return <ChoiceGame lessonId={lessonId} activity={activity}/>;
}

export function CanopyReflectionTimeline(){
  const[notes]=useState(()=>getCanopyReflectionNotes());
  const rows=Object.values(notes).filter(x=>x?.text).sort((a,b)=>String(a.lessonId).localeCompare(String(b.lessonId)));
  if(!rows.length)return null;
  return <section className="cx-reflection-timeline"><header><div><span>REFLECTIONS</span><h2>Saved notes</h2></div></header><div>{rows.map(note=><article key={note.lessonId}><span>{note.lessonId}</span><div><small>MODULE {note.moduleId}</small><p>{note.text}</p></div></article>)}</div></section>;
}

export function CanopyModuleComplete({module,onClose}){
  const stage=CANOPY_JOURNEY_STAGES.find(x=>x.moduleId===module.id);
  return <div className="cx-complete-backdrop" role="dialog" aria-modal="true" aria-label={`Module ${module.id} completed`}>
    <section className="cx-complete"><div className="cx-complete-mark"><Check/></div><small>MODULE {module.id} COMPLETE</small><h2>{stage?.verb||'KEEP GOING'}.</h2><p><b>{module.title}</b> complete. Finish the weekly assignment when ready.</p><div><button className="canopyPrimary" onClick={()=>{onClose?.();window.history.pushState({},'','/canopy/assignments');window.dispatchEvent(new CustomEvent('womate:navigate',{detail:{path:'/canopy/assignments'}}))}}>Go to assignment <ArrowRight size={15}/></button><button className="canopySecondary" onClick={onClose}>Stay here</button></div></section>
  </div>;
}

export function CanopySpotlight({session}){
  const[items,setItems]=useState([]);
  const[expanded,setExpanded]=useState(null);
  const[reacting,setReacting]=useState('');
  const[photoDrafts,setPhotoDrafts]=useState({});
  const[photoConsent,setPhotoConsent]=useState({});
  const[photoBusy,setPhotoBusy]=useState('');
  const[photoMessage,setPhotoMessage]=useState({});
  const[slideIndex,setSlideIndex]=useState({});
  useEffect(()=>{let live=true;Promise.all([getFeaturedSpotlights(session,5),getCanopySpecialRecognitions(session)]).then(([featured,special])=>{if(live){const rows=[...(special||[]),...(featured||[])];setItems(rows);setPhotoDrafts(Object.fromEntries(rows.filter(i=>i.is_me&&!i.is_special).map(i=>[i.id,i.professional_image_drive_url||''])));setPhotoConsent(Object.fromEntries(rows.filter(i=>i.is_me&&!i.is_special).map(i=>[i.id,Boolean(i.professional_image_drive_url)])))}}).catch(()=>{});return()=>{live=false}},[session?.access_token]);
  useEffect(()=>{if(!expanded)return;const close=e=>{if(e.key==='Escape')setExpanded(null)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[expanded]);
  async function react(item,reaction){
    if(reacting)return;
    const key=`${item.id}:${reaction}`;setReacting(key);
    try{
      const next=item.my_reaction===reaction?null:reaction;
      const result=await reactToCanopySpotlight(session,item.id,next);
      setItems(rows=>rows.map(row=>row.id===item.id?{...row,my_reaction:result?.my_reaction||null,reaction_counts:result?.reaction_counts||row.reaction_counts}:row));
    }catch{}finally{setReacting('')}
  }
  async function submitProfessionalImage(item){
    const url=String(photoDrafts[item.id]||'').trim();
    if(!/^https:\/\/drive\.google\.com\//i.test(url)){setPhotoMessage(x=>({...x,[item.id]:'Paste a Google Drive share link for your professional image.'}));return}
    if(!photoConsent[item.id]){setPhotoMessage(x=>({...x,[item.id]:'Please confirm WOMATE may use this image for your Spotlight celebration.'}));return}
    setPhotoBusy(item.id);setPhotoMessage(x=>({...x,[item.id]:''}));
    try{
      const result=await submitCanopySpotlightProfessionalImage(session,item.id,url,true);
      setItems(rows=>rows.map(row=>row.id===item.id?{...row,professional_image_drive_url:result?.professional_image_drive_url||url,professional_image_submitted_at:result?.submitted_at||new Date().toISOString()}:row));
      setPhotoMessage(x=>({...x,[item.id]:'Professional image received. Thank you.'}));
    }catch(e){setPhotoMessage(x=>({...x,[item.id]:e?.message||'Could not save the image link. Try again.'}))}
    finally{setPhotoBusy('')}
  }
  if(!items.length)return null;
  return <section className="cx-spotlight" id="spotlight">
    <header><div><span>CANOPY SPOTLIGHT</span><h2>Featured this week.</h2></div></header>
    <div className="cx-spotlight-modules">
      {Object.entries(items.reduce((groups,item)=>{
        const key=String(item.module_id||item.week_key||'').replace('module-','').replace(/[^0-9]/g,'').slice(-2)||'FEATURED';
        (groups[key] ||= []).push(item);
        return groups;
      },{})).sort(([a],[b])=>a.localeCompare(b,undefined,{numeric:true})).map(([moduleNo,moduleItems])=><section className="cx-spotlight-module is-desktop-module-rail" key={moduleNo}>
        <div className="cx-spotlight-module-head"><small>{moduleNo==='FEATURED'?'FEATURED':`MODULE ${moduleNo}`}</small><span>{moduleItems.length} spotlight{moduleItems.length===1?'':'s'}{moduleItems.length>4?' · swipe for more':''}</span></div>
        <div className="cx-spotlight-slider">
          {moduleItems.length>1&&<button type="button" className="cx-spotlight-nav cx-spotlight-prev" aria-label={`Previous ${moduleNo==='FEATURED'?'featured':`Module ${moduleNo}`} Spotlight`} onClick={e=>{const track=e.currentTarget.parentElement?.querySelector('.cx-spotlight-row');track?.scrollBy({left:-track.clientWidth,behavior:'smooth'})}}></button>}
          <div className="cx-spotlight-row" aria-label={`${moduleNo==='FEATURED'?'Featured':`Module ${moduleNo}`} Spotlights`} onScroll={e=>{
          const track=e.currentTarget;
          const cards=Array.from(track.children);
          if(!cards.length)return;
          let active=0,best=Infinity;
          cards.forEach((card,index)=>{const distance=Math.abs(card.offsetLeft-track.scrollLeft);if(distance<best){best=distance;active=index}});
          setSlideIndex(current=>current[moduleNo]===active?current:{...current,[moduleNo]:active});
        }}>
          {moduleItems.map(item=>{
        const itemModuleNo=String(item.module_id||item.week_key||'').replace('module-','').replace(/[^0-9]/g,'').slice(-2)||'';
        const practicalLabel=itemModuleNo==='01'?'Open CanopyCanvas':'Open practical work';
        const response=String(item.paragraph_response||'').trim();
        const long=response.length>180;
        const preview=long?`${response.slice(0,180).trimEnd()}`:response;
        const counts=item.reaction_counts||{};
        const reactions=[['love','/assets/canopy/reactions/heart.webp','Love'],['clap','/assets/canopy/reactions/clap.webp','Clap'],['insightful','/assets/canopy/reactions/insightful.webp','Insightful']];
        const submittedPhoto=String(item.professional_image_drive_url||'').trim();
        return <article key={item.id} className={`${item.is_me?'is-own-spotlight ':''}${item.is_special?'is-special-recognition':''}`.trim()}>
          <div className="cx-spotlight-topline"><div className="cx-spotlight-star"><Star size={16}/></div><small>{item.is_special?(item.special_label||'SPECIAL RECOGNITION'):(itemModuleNo?`MODULE ${itemModuleNo}`:'FEATURED')}</small></div>
          <h3>{item.learner_name||'She Leads fellow'}</h3>
          {item.is_special&&<div className="cx-special-recognition-copy"><strong>{item.special_title||'WOMATE Special Recognition'}</strong><p>{item.special_body||'WOMATE recognises this outstanding applied climate leadership work.'}</p>{item.is_me&&item.celebration_youtube_embed_url&&<div className="cx-special-recognition-song"><span>YOUR CELEBRATION SONG</span><iframe src={item.celebration_youtube_embed_url} title={`${item.learner_name||'Learner'} celebration song`} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/></div>}</div>}
          {item.is_me&&!item.is_special&&<div className="cx-spotlight-congrats">
            <small>TOP 5 OUTSTANDING LEARNER</small>
            <h4>Congratulations{item.learner_name?`, ${String(item.learner_name).trim().split(/\s+/)[0]}`:''}.</h4>
            <p>You’re one of WOMATE’s Top 5 Outstanding Learners for Module {itemModuleNo||''}. We’d love to celebrate you on WOMATE’s official channels.</p>
            <label>Professional image · Google Drive
              <input inputMode="url" value={photoDrafts[item.id]??submittedPhoto} onChange={e=>setPhotoDrafts(x=>({...x,[item.id]:e.target.value}))} placeholder="https://drive.google.com/…"/>
              <span>Set sharing to <b>Anyone with the link → Viewer</b>.</span>
            </label>
            <label className="cx-spotlight-consent"><input type="checkbox" checked={Boolean(photoConsent[item.id])} onChange={e=>setPhotoConsent(x=>({...x,[item.id]:e.target.checked}))}/><span>I’m happy for WOMATE to use this image to celebrate my Spotlight recognition on its official channels.</span></label>
            <div className="cx-spotlight-photo-actions"><button type="button" className="canopyPrimary" disabled={photoBusy===item.id} onClick={()=>submitProfessionalImage(item)}>{photoBusy===item.id?'Saving…':submittedPhoto?'Update image link':'Share professional image'}</button>{submittedPhoto&&<a href={submittedPhoto} target="_blank" rel="noreferrer">View submitted image <ExternalLink size={12}/></a>}</div>
            {photoMessage[item.id]&&<p className="cx-spotlight-photo-message">{photoMessage[item.id]}</p>}
          </div>}
          {response&&<div className="cx-spotlight-response"><span>LEARNER RESPONSE</span><p>{preview}{long&&<button type="button" className="cx-spotlight-more" onClick={()=>{setExpanded(item);requestAnimationFrame(()=>{const panel=document.querySelector('.cx-spotlight-modal>section');const body=panel?.querySelector('p');if(panel)panel.scrollTop=0;if(body)body.scrollTop=0})}} aria-label={`Read ${item.learner_name||'learner'} full response`}>…</button>}</p></div>}
          <div className="cx-spotlight-actions">
            {item.canvas_link&&<a href={item.canvas_link} target="_blank" rel="noreferrer">{practicalLabel} <ExternalLink size={13}/></a>}
            {item.week_key!=='module-05'&&item.linkedin_link&&<a href={item.linkedin_link} target="_blank" rel="noreferrer">LinkedIn post <ExternalLink size={13}/></a>}
          </div>
          {!item.is_special&&<div className="cx-spotlight-reactions" aria-label="React to this Spotlight">
            {reactions.map(([key,icon,label])=><button type="button" key={key} className={item.my_reaction===key?'is-active':''} disabled={Boolean(reacting)} onClick={()=>react(item,key)} aria-pressed={item.my_reaction===key}><img src={icon} alt="" aria-hidden="true"/><b>{label}</b><em>{Number(counts[key])||0}</em></button>)}
          </div>}
        </article>;
          })}
          </div>
          {moduleItems.length>1&&<button type="button" className="cx-spotlight-nav cx-spotlight-next" aria-label={`Next ${moduleNo==='FEATURED'?'featured':`Module ${moduleNo}`} Spotlight`} onClick={e=>{const track=e.currentTarget.parentElement?.querySelector('.cx-spotlight-row');track?.scrollBy({left:track.clientWidth,behavior:'smooth'})}}></button>}
        </div>
        {moduleItems.length>1&&<div className="cx-spotlight-dots" aria-label={`Slide ${(slideIndex[moduleNo]||0)+1} of ${moduleItems.length}`}>{moduleItems.map((item,index)=><i key={item.id} className={(slideIndex[moduleNo]||0)===index?'active':''}/>)}</div>}
      </section>)}
    </div>
    {expanded&&<div className="cx-spotlight-modal" role="dialog" aria-modal="true" aria-label={`${expanded.learner_name||'Learner'} response`} onMouseDown={e=>{if(e.target===e.currentTarget)setExpanded(null)}}><section><button type="button" className="cx-spotlight-modal-close" onClick={()=>setExpanded(null)} aria-label="Close full response">×</button><small>LEARNER RESPONSE</small><h3>{expanded.learner_name||'She Leads fellow'}</h3><p>{expanded.paragraph_response}</p></section></div>}
  </section>;
}

function latestByWeek(submissions=[]){
  const map={};
  [...submissions].sort((a,b)=>new Date(a.submitted_at)-new Date(b.submitted_at)).forEach(s=>{map[s.week_key]=s});
  return map;
}

export function CanopyPortfolioPage({viewer,submissions=[]}){
  const latest=useMemo(()=>latestByWeek(submissions),[submissions]);
  const profile=viewer?.profile||{};
  const name=profile.full_name||viewer?.user?.user_metadata?.full_name||'She Leads Fellow';
  const firstName=(name||'Fellow').trim().split(/\s+/)[0]||'Fellow';
  const country=profile.country||viewer?.user?.user_metadata?.country||'';
  const submitted=CANOPY_ASSIGNMENT_SCHEDULE.filter(item=>latest[item.weekKey]);
  const [missionPortfolio,setMissionPortfolio]=useState(null);
  const [missionCompletion,setMissionCompletion]=useState(null);
  useEffect(()=>{
    let active=true;
    Promise.all([getMyCanopyMissionHub(),getMyCanopyMissionCompletion()]).then(([hub,completion])=>{
      if(!active)return;
      if(completion?.status==='completed'||completion?.final_team_completed===true){setMissionCompletion(completion);setMissionPortfolio(hub)}
    }).catch(()=>{});
    return()=>{active=false};
  },[]);
  const missionGroup=missionPortfolio?.group||null;
  const missionMembers=Array.isArray(missionPortfolio?.members)?missionPortfolio.members:[];
  const myMissionMember=missionMembers.find(member=>member.user_id===viewer?.user?.id)||missionPortfolio?.member||null;
  const verified=submitted.filter(item=>{const sub=latest[item.weekKey];return sub?.review_source==='manual'&&sub?.assessment_status==='completed'});
  const practicalCount=submitted.filter(item=>{const sub=latest[item.weekKey];return Boolean(sub?.canvas_link)&&!sub?.impact_hide_practical}).length;
  const publicActionCount=submitted.filter(item=>item.weekKey!=='module-05'&&Boolean(latest[item.weekKey]?.linkedin_link)).length;
  const portfolioEvidenceCopy={
    '01':`${firstName} created a CanopyCanvas awareness graphic for a defined local audience, communicating a climate issue responsibly and calling for one realistic action.`,
    '02':`${firstName} created an AI voice picture story connecting gender, lived experience and climate justice for a public audience.`,
    '03':`${firstName} translated a climate governance idea into one clear policy rule and presented it as a practical public-facing action.`,
    '04':`${firstName} produced a locally grounded climate advocacy piece and shared a public speaker-challenge action on LinkedIn or X/Twitter.`,
    '05':`${firstName} created a climate leadership vision board connecting the issue they care about with the leader, skills and impact they want to build.`
  };
  const moduleImpact={
    '01':'Observe & communicate',
    '02':'Centre people & justice',
    '03':'Influence systems',
    '04':'Advocate publicly',
    '05':'Lead & multiply'
  };
  const shortEvidence={
    '01':'CanopyCanvas campaign',
    '02':'AI voice picture story',
    '03':'Climate Voice-Off',
    '04':'One-rule climate policy visual',
    '05':'Climate leadership vision board'
  };
  const externalHref=value=>{
    const raw=String(value||'').trim();
    if(!raw)return '';
    return /^https?:\/\//i.test(raw)?raw:`https://${raw}`;
  };
  function print(){window.print()}
  return <main className="cx-portfolio cx-impact-profile cx-impact-professional cx-impact-premium">
    <header className="cx-impact-dochead">
      <div className="cx-impact-brandblock">
        <img className="cx-impact-logo" src="/assets/img/logo.svg" alt="WOMATE"/>
        <div className="cx-impact-docmeta"><span>CANOPY IMPACT PROFILE</span><small>She Leads Climate Mentorship · Cohort 2 · 2026</small></div>
      </div>
      <button className="canopyPrimary cx-print" onClick={print}><Printer size={16}/> Export PDF</button>
    </header>

    <section className="cx-impact-identity">
      <div>
        <span className="cx-impact-overline">LEARNER IMPACT RECORD</span>
        <h1>{name}</h1>
        <p>{country||'Country not provided'} · She Leads Climate Mentorship · Cohort 2 · 2026</p>
      </div>
      <aside>
        <dl>
          <div><dt>Evidence</dt><dd>{submitted.length}</dd></div>
          <div><dt>Verified</dt><dd>{verified.length}</dd></div>
          <div><dt>Practical builds</dt><dd>{practicalCount}</dd></div>
          <div><dt>Public actions</dt><dd>{publicActionCount}</dd></div>
        </dl>
      </aside>
    </section>

    <section className="cx-impact-transcript" aria-label="Canopy Impact Record">
      <header>
        <div><span>IMPACT RECORD</span><h2>Verified work, skills & public action</h2></div>
        <p>Each entry reflects work completed through Canopy and links to participant-owned evidence where available.</p>
      </header>

      <div className="cx-impact-transcript-body cx-impact-record-list">
        {CANOPY_ASSIGNMENT_SCHEDULE.map(item=>{
          const sub=latest[item.weekKey];
          const module=modules.find(m=>m.id===item.moduleId);
          const practical=module?.assignment||{};
          const isVerified=sub?.review_source==='manual'&&sub?.assessment_status==='completed';
          const practicalUrl=externalHref(sub?.canvas_link);
          const publicUrl=externalHref(sub?.linkedin_link);
          return <article className={sub?'is-ready':'is-pending'} key={item.weekKey}>
            <div className="cx-impact-record-index">
              <strong>{item.moduleId}</strong>
              <span>{module?.title||''}</span>
            </div>

            <div className="cx-impact-record-main">
              <div className="cx-impact-record-titleline">
                <h3>{shortEvidence[item.moduleId]||practical?.practicalTitle||module?.title}</h3>
              </div>

              <p className="cx-impact-record-description">
                {sub
                  ? portfolioEvidenceCopy[item.moduleId]
                  : (practical?.portfolioSummary||practical?.practicalBrief||module?.summary)}
              </p>

            </div>

            <div className="cx-impact-record-skill">
              <span>{moduleImpact[item.moduleId]||'Climate action'}</span>
            </div>

            <div className="cx-impact-record-state">
              {isVerified?<span className="cx-impact-verified"><BadgeCheck size={13}/> WOMATE verified</span>:sub?<span className="cx-impact-submitted">Submitted</span>:<span className="cx-impact-pending">Pending</span>}
              <div className="cx-impact-linkcell">
                {practicalUrl&&!sub?.impact_hide_practical&&<a href={practicalUrl} target="_blank" rel="noreferrer">Practical evidence <ExternalLink size={12}/></a>}
                {item.weekKey!=='module-05'&&publicUrl&&<a href={publicUrl} target="_blank" rel="noreferrer">Public action <ExternalLink size={12}/></a>}
                {!sub&&<span className="cx-impact-noevidence">Evidence after submission</span>}
              </div>
            </div>
          </article>
        })}
      </div>
    </section>

    {missionCompletion&&<section className="cx-impact-achievement" aria-label="WOMATE Mission Completed recognition">
      <div className="cx-impact-achievement-mark"><BadgeCheck/></div>
      <div>
        <span>ADDITIONAL VERIFIED EXPERIENCE</span>
        <h2>{missionGroup?.name||'Cross-country climate mission'}</h2>
        <p>{`${firstName} completed a WOMATE-reviewed contribution to the cross-country climate mission${myMissionMember?.mission_no?`, leading Mission ${myMissionMember.mission_no}`:''}.`}</p>
        {missionGroup?.evidence_folder_url&&<a className="cx-impact-achievement-link" href={externalHref(missionGroup.evidence_folder_url)} target="_blank" rel="noreferrer">View mission evidence <ExternalLink size={14}/></a>}
      </div>
    </section>}

    <footer className="cx-impact-docfooter">
      <img src="/assets/img/logo.svg" alt="WOMATE"/>
      <span>Verified through WOMATE Canopy</span>
    </footer>
  </main>;
}
