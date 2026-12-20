import React,{useEffect,useRef,useState} from 'react';
import {ArrowRight,ChevronDown,Send} from 'lucide-react';
import {CANOPY_HELP_COPY,CANOPY_HELP_QUICK_TOPICS} from './canopyHelpData';
import {matchCanopyHelpQuestion} from './canopyHelpMatcher';
import {matchCanopy2027HelpQuestion} from './canopyHelp2027';

const welcomeFor=key=>({role:'assistant',title:'Canopy Help',text:key==='she-leads-asia-c1-2027'?'Welcome to She Leads Asia 2027. Ask me about your programme, learning, assignments, live sessions or graduation.':key==='she-leads-climate-c3-2027'?'Welcome to She Leads 2027. Ask about your assigned programme.':key?CANOPY_HELP_COPY.welcome:'Welcome to Canopy. Ask about signing in or finding your assigned programme.'});

export default function AskCanopyWidget({path=window.location.pathname,cohortKey=null}){
  const[open,setOpen]=useState(false);
  const[question,setQuestion]=useState('');
  const[messages,setMessages]=useState(()=>[welcomeFor(cohortKey)]);
  const transcriptRef=useRef(null);
  useEffect(()=>{setMessages([welcomeFor(cohortKey)]);setQuestion('')},[cohortKey]);

  useEffect(()=>{if(open)transcriptRef.current?.scrollTo({top:transcriptRef.current.scrollHeight,behavior:'smooth'})},[messages,open]);

  const contextualTopics=(()=>{
    if(cohortKey==='she-leads-asia-c1-2027'&&!path.includes('/assignments')&&!path.includes('/certificate'))return [
      {label:'Live sessions',question:'When are the Asia live sessions?'},
      {label:'Local time',question:'What are the Asia session time zones?'},
      {label:'Onboarding',question:'When does the Asia programme start?'},
      {label:'Applications',question:'When can I apply for Asia?'},
      {label:'Recordings',question:'Will session recordings be available?'},
      {label:'Assignments',question:'How do weekly assignments work?'},
      {label:'Graduation',question:'When is graduation?'},
      {label:'Support',question:'How do I contact support?'}
    ];
    if(path.includes('/assignments'))return [
      {label:'Practical challenge',question:'What is the practical challenge for this module?'},
      {label:'Drive link',question:'How do I submit my Google Drive link?'},
      {label:'Speaker Challenge',question:'Why is the Speaker Challenge locked?'},
      {label:'Attempts',question:'How many assignment attempts do I have?'},
      {label:'Save Progress',question:'Does Save Progress use an attempt?'}
    ];
    if(path.includes('/certificate'))return [
      {label:'Eligibility',question:'What do I need to complete before I can get my certificate?'},
      {label:'Certificate',question:'Where is my certificate?'},
      {label:'Assignments',question:'How do weekly assignments work?'}
    ];
    if(path.includes('/portfolio'))return [
      {label:'Portfolio',question:'How do I use my She Leads portfolio?'},
      {label:'Drive links',question:'How do I submit my Google Drive link?'},
      {label:'Certificates',question:'How do certificates work?'}
    ];
    if(path.includes('/course/she-leads/'))return [
      {label:'This module',question:'What am I expected to do in Canopy?'},
      {label:'Live session',question:'When is the live session?'},
      {label:'Assignments',question:'How do weekly assignments work?'}
    ];
    if(path.includes('/login')||path==='/canopy')return [
      {label:'Sign in',question:'I am having trouble signing in with email and password'},
      {label:'Selection',question:'Have I been selected and enrolled?'},
      {label:'Selection graphic',question:'Why can’t I generate my selection graphic?'},
      {label:'Next cohort',question:'I was not selected this year. How do I register interest for next year?'}
    ];
    return CANOPY_HELP_QUICK_TOPICS;
  })();

  function go(path){
  if(!path)return;
  if(!String(path).startsWith('/canopy')){window.location.assign(path);return}
  const current=window.location.pathname+window.location.search+window.location.hash;if(current!==path)window.history.pushState({},'',path);window.dispatchEvent(new CustomEvent('womate:navigate',{detail:{path}}));
  window.scrollTo({top:0,behavior:'smooth'});
}

  function ask(raw){
    const text=String(raw||'').trim().slice(0,1000);
    if(!text)return;
    const effectiveKey=cohortKey||(/\basia\b/i.test(text)?'she-leads-asia-c1-2027':null);
    const result=['she-leads-climate-c3-2027','she-leads-asia-c1-2027'].includes(effectiveKey)?matchCanopy2027HelpQuestion(text,effectiveKey):effectiveKey?matchCanopyHelpQuestion(text):{title:'Programme support',answer:'Sign in with your application email to access your assigned programme guide, or contact WOMATE support.',route:'/canopy/help',actionLabel:'Get support'};
    setMessages(current=>[...current.slice(-7),{role:'user',text},{role:'assistant',title:result.title,text:result.answer,route:result.route,actionLabel:result.actionLabel}]);
    setQuestion('');
  }

  return <div className={`askCanopyWidget ${open?'isOpen':''}`}>
    {open&&<section id="ask-canopy-panel" className="askCanopyPanel" aria-label="Ask Canopy help assistant">
      <header className="askCanopyHead">
        <div className="askCanopyAvatar" aria-hidden="true"><img src="/assets/canopy/canopy-help-avatar.webp" alt="" style={{width:'100%',height:'100%',objectFit:'cover',borderRadius:'50%'}}/></div>
        <div><small>WOMATE · CANOPY</small><strong>Ask Canopy</strong><em>{cohortKey==='she-leads-asia-c1-2027'?'Asia 2027 · Verified programme guide':'Verified programme guide'}</em></div>
        <button type="button" className="askCanopyClose" onClick={()=>setOpen(false)} aria-label="Close Ask Canopy"><ChevronDown size={20}/></button>
      </header>

      <div className="askCanopyQuick" aria-label="Quick help topics">
        {contextualTopics.slice(0,8).map(item=><button type="button" key={item.label} onClick={()=>ask(item.question)}>{item.label}</button>)}
      </div>

      <div className="askCanopyTranscript" ref={transcriptRef} aria-live="polite">
        {messages.map((message,index)=><article key={`${message.role}-${index}`} className={`askCanopyBubble is-${message.role}`}>
          <small>{message.role==='assistant'?(message.title||'Canopy Help'):'You'}</small>
          <p>{message.text}</p>
          {message.role==='assistant'&&message.actionLabel&&<button type="button" onClick={()=>go(message.route)}>{message.actionLabel} <ArrowRight size={13}/></button>}
        </article>)}
      </div>

      <form className="askCanopyAsk" onSubmit={e=>{e.preventDefault();ask(question)}}>
        <input maxLength={1000} value={question} onChange={e=>setQuestion(e.target.value)} placeholder={CANOPY_HELP_COPY.placeholder} aria-label="Ask Canopy a question" autoComplete="off"/>
        <button type="submit" disabled={!question.trim()} aria-label="Send question"><Send size={16}/></button>
      </form>
    </section>}

    <button type="button" className="askCanopyLauncher" onClick={()=>setOpen(value=>!value)} aria-expanded={open} aria-controls="ask-canopy-panel" aria-label={open?'Close Ask Canopy':'Open Ask Canopy'}>
      <span className="askCanopyLauncherAvatar" aria-hidden="true"><img src="/assets/canopy/canopy-help-avatar.webp" alt="" style={{width:'100%',height:'100%',objectFit:'cover',borderRadius:'50%'}}/></span>
      {!open&&<span className="askCanopyLauncherText"><small>Need help?</small><b>Ask Canopy</b></span>}
    </button>
  </div>;
}
