import React from 'react';
// Original, lightweight editorial vector characters for WOMATE recruitment.
// These depict fictional professionals, not appointed staff or institutional endorsements.
function Person({x=0,y=0,scale=1,skin='#d29a76',hair='#182c28',jacket='#e6e9d8',shirt='#fff8e7',variant='speaker'}){
 return <g transform={'translate('+x+' '+y+') scale('+scale+')'}>
  <path d="M92 121C75 104 73 74 84 48c11-25 34-39 62-39 38 0 61 24 61 61 0 22-5 48-17 68l-36 7z" fill={hair}/>
  <path d="M124 111h40v52l-40 7z" fill={skin}/><path d="M124 127c13 11 25 14 40 4v15c-13 10-28 9-40 1z" fill="#ae735a" opacity=".52"/>
  <path d="M40 316l7-80c4-43 22-64 61-76l20-10 18 26 19-26 20 9c38 13 54 39 61 79l12 78z" fill={jacket}/>
  <path d="M116 154l29 21 24-21 22 162H94z" fill={shirt}/>
  <path d="M111 155l-25 35 19 24-13 16 24 86H40l7-80c4-43 22-64 61-76zM171 154l24 36-18 25 12 16-21 85h90l-12-78c-7-40-23-66-61-79z" fill={jacket} stroke="#073b32" strokeOpacity=".22" strokeWidth="1.5"/>
  <path d="M103 65c2-29 17-44 42-45 33 0 47 20 47 52v31c-5 26-23 42-45 42-23 0-42-17-47-43z" fill={skin}/>
  <path d="M91 80c-3-39 17-61 47-66 28-5 55 12 61 36 4 15 1 32-6 44l-5-27c-25-3-44-13-57-30-8 19-20 30-31 34l-2 23z" fill={hair}/>
  <path d="M99 81c-11-6-14 3-10 15 2 7 6 10 12 9m91-25c9-3 11 7 8 15-2 6-5 9-10 10" fill={skin}/>
  <path d="M111 86q8-5 16 0m29 0q8-5 16 0" fill="none" stroke="#573d33" strokeWidth="2" strokeLinecap="round"/>
  <path d="M114 94q6-3 10 0m35 0q6-3 10 0" fill="none" stroke="#24302b" strokeWidth="2.1" strokeLinecap="round"/>
  <path d="M141 94l-3 13 6 1" fill="none" stroke="#a56851" strokeWidth="1.5" strokeLinecap="round"/>
  <path d="M134 118q11 6 23-1" fill="none" stroke="#8e4c42" strokeWidth="2.2" strokeLinecap="round"/>
  <circle cx="97" cy="111" r="3" fill="#d4fc22"/><circle cx="192" cy="111" r="3" fill="#d4fc22"/>
  {variant==='host'&&<g fill="none" stroke="#133b34" strokeWidth="7" strokeLinecap="round"><path d="M93 89V72a52 52 0 0 1 104 0v17"/><path d="M92 85v20m105-20v20m0 1q-3 18-21 18h-7"/><path d="M86 89v12m117-12v12" stroke="#d4fc22" strokeWidth="5"/></g>}
  <path d="M77 238l-6 78m141-77 11 77" stroke="#073b32" strokeOpacity=".24" strokeWidth="2" fill="none"/>
 </g>
}
export default function AsiaRecruitmentCharacter({role}){
 const partner=role==='partners',host=role==='hosts';
 return <svg viewBox="0 0 560 440" role="img" aria-label={partner?'Illustrated Asian institutional representatives':host?'Illustrated Asian programme host with a headset':role==='coordinators'?'Illustrated Asian learning coordinator':'Illustrated Asian climate speaker at a microphone'} xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="atr-orbit" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#0d6252"/><stop offset="1" stopColor="#0b4439"/></linearGradient><clipPath id="atr-art-clip"><path d="M0 0h560v440H0z"/></clipPath></defs>
  <g clipPath="url(#atr-art-clip)">
  <circle cx="300" cy="234" r="183" fill="url(#atr-orbit)"/><circle cx="300" cy="234" r="183" fill="none" stroke="#92bb8d" strokeOpacity=".4"/>
  <circle cx="300" cy="234" r="207" fill="none" stroke="#c6ff52" strokeOpacity=".23" strokeDasharray="3 9"/>
  <path d="M33 337C104 292 130 232 159 137M480 360c-38-41-49-91-30-150" fill="none" stroke="#7ea590" strokeWidth="1.3" strokeOpacity=".7"/>
  <path d="M106 256c-42-13-54-43-55-73 34 8 55 33 55 73zm19-38c27-12 41-35 42-64-29 6-45 27-42 64zm331 69c34-20 52-45 49-71-35 14-50 37-49 71zm-8 31c-27-13-43-36-44-62 28 9 44 31 44 62z" fill="#83ad83" opacity=".6"/>
  <circle cx="116" cy="92" r="6" fill="#d4fc22"/><circle cx="466" cy="113" r="4" fill="#d4fc22"/><path d="M421 52v20m-10-10h20M62 145v16m-8-8h16" stroke="#d4fc22" strokeWidth="2" strokeLinecap="round"/>
  {partner?<><path d="M155 168l145-83 145 83v11H155zM172 185h256v10H172zM187 203h18v125h-18zm52 0h18v125h-18zm86 0h18v125h-18zm52 0h18v125h-18zM164 331h272v13H164z" fill="#d7e8d0" opacity=".24"/><Person x={70} y={128} scale={.99} skin="#d39a71" jacket="#c8d6bf" shirt="#f8f1df"/><Person x={258} y={116} scale={1.03} skin="#b97e5b" jacket="#9bbaa5" shirt="#fff3d8" hair="#172a27"/><path d="M44 412h478v28H44z" fill="#0b5044"/></>:<><Person x={119} y={55} scale={1.23} variant={host?'host':'speaker'} skin={host?'#ba815f':'#d2a07e'} jacket={host?'#a6c2ac':'#e2e8d9'} shirt={host?'#fff5de':'#f8f1e0'}/>{host?<><path d="M105 361h337v79H105z" fill="#0b5044"/><rect x="179" y="338" width="172" height="76" rx="8" fill="#174e43" stroke="#b3d2bc" strokeWidth="1.5"/><path d="M246 370h37m-18-8v16" stroke="#d4fc22" strokeWidth="2"/><path d="M160 415h211l15 7H146z" fill="#d7e4d3"/></>:role==='coordinators'?<><path d="M103 373h355v67H103z" fill="#0b5044"/><path d="M200 351l83 17 75-20v60l-75 21-83-19z" fill="#fff3dc"/><path d="M283 368v61m-66-62 49 12m-49 0 49 12m33-13 44-12m-44 24 44-12" stroke="#6b8c76" fill="none" strokeWidth="2"/></>:<><path d="M126 322l284 10-28 108H154z" fill="#0b5044" stroke="#a6c2ac" strokeWidth="1.2"/><path d="M117 318l300 10v14l-300-10z" fill="#c6d9c6"/><path d="M267 331v-48q0-24 22-30l40-13" fill="none" stroke="#15372f" strokeWidth="7" strokeLinecap="round"/><rect x="321" y="231" width="31" height="14" rx="7" fill="#d4fc22" transform="rotate(-13 321 231)"/><path d="M170 378h81v4h-81zm0 12h49v3h-49z" fill="#d4fc22" opacity=".7"/></>}</>}
  </g></svg>
}
