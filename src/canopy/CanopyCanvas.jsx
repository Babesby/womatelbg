import React,{useEffect,useMemo,useRef,useState} from 'react';
import {Sparkles,Download,RefreshCw} from 'lucide-react';
import './canopyCanvasStudio.css';

const causes=[
  'Climate resilience','Climate justice','Clean energy','Biodiversity','Water security',
  'Sustainable cities','Climate & wellbeing','Women in climate leadership'
];
const audiences=[
  'Young people and early-career professionals','Women and girls','Community leaders',
  'Policy and decision-makers','Students and educators','Entrepreneurs and innovators','General public'
];
const actions=[
  'Learn and share one action.','Join a local climate effort.','Share with your community.',
  'Ask leaders to take action.','Cut one source of waste.','Protect and conserve water.',
  'Support women-led solutions.','Start a climate conversation.','Choose cleaner transport.',
  'Take one climate action today.'
];
const tones=['Clear & factual','Hopeful','Urgent but responsible','Community-centred','Professional'];
const formats=['Square post','Portrait post','Story','Landscape'];
const sizes={'Square post':[1200,1200],'Portrait post':[1080,1350],'Story':[1080,1920],'Landscape':[1600,900]};
const typefaces=['Modern sans','Editorial serif','Bold sans'];
const buttonShapes=['Pill','Rectangle'];
const MESSAGE_LIMIT=60;

const palettes=[
  {id:'canopy',label:'Canopy green',css:'#0E4D4A',type:'solid',colors:['#0E4D4A'],text:'#FFFFFF',accent:'#C6FF52'},
  {id:'forest',label:'Forest',css:'#123C2C',type:'solid',colors:['#123C2C'],text:'#FFFFFF',accent:'#C6FF52'},
  {id:'night',label:'Night teal',css:'#082F31',type:'solid',colors:['#082F31'],text:'#FFFFFF',accent:'#C6FF52'},
  {id:'lime',label:'Lime field',css:'#C6FF52',type:'solid',colors:['#C6FF52'],text:'#0E4D4A',accent:'#0E4D4A'},
  {id:'canopyGlow',label:'Canopy glow',css:'linear-gradient(135deg,#082F31 0%,#0E4D4A 55%,#16645F 100%)',type:'gradient',colors:['#082F31','#0E4D4A','#16645F'],text:'#FFFFFF',accent:'#C6FF52'},
  {id:'earth',label:'Earth',css:'linear-gradient(135deg,#173C35 0%,#6B5D38 100%)',type:'gradient',colors:['#173C35','#6B5D38'],text:'#FFFFFF',accent:'#D9F76A'},
  {id:'dawn',label:'Dawn',css:'linear-gradient(135deg,#0E4D4A 0%,#547D61 55%,#C6FF52 120%)',type:'gradient',colors:['#0E4D4A','#547D61','#C6FF52'],text:'#FFFFFF',accent:'#C6FF52'},
  {id:'paper',label:'Light paper',css:'#F4F7F2',type:'solid',colors:['#F4F7F2'],text:'#0E4D4A',accent:'#0E4D4A'},
  {id:'gold',label:'Golden climate',css:'#F5D76B',type:'solid',colors:['#F5D76B'],text:'#092E25',accent:'#0E4D4A'},
  {id:'clay',label:'Terracotta',css:'#9C4230',type:'solid',colors:['#9C4230'],text:'#FFF8F0',accent:'#FDD96D'},
  {id:'ocean',label:'Ocean depth',css:'linear-gradient(145deg,#082F31,#135E72)',type:'gradient',colors:['#082F31','#135E72'],text:'#FFFFFF',accent:'#B9F36A'},
  {id:'linen',label:'Warm linen',css:'#F3E9D7',type:'solid',colors:['#F3E9D7'],text:'#163F35',accent:'#0E4D4A'}
];
const textures=[
  {id:'none',label:'None'},
  {id:'contour',label:'Contour lines'},
  {id:'grid',label:'Fine grid'},
  {id:'dots',label:'Soft dots'},
  {id:'diagonal',label:'Diagonal weave'},
  {id:'grain',label:'Paper grain'}
];
const canvasGraphics=[
  {id:'none',label:'No graphic',src:''},
  {id:'community-climate-dialogue-flood',label:'Community climate dialogue',src:'/assets/canopy/canvas-graphics/community-climate-dialogue-flood.webp'},
  {id:'youth-climate-action',label:'Youth climate action',src:'/assets/canopy/canvas-graphics/youth-climate-action.webp'},
  {id:'coastal-mangrove-planting',label:'Coastal mangrove planting',src:'/assets/canopy/canvas-graphics/coastal-mangrove-planting.webp'},
  {id:'flood-resilience-restoration',label:'Flood resilience restoration',src:'/assets/canopy/canvas-graphics/flood-resilience-restoration.webp'},
  {id:'rainwater-terraces',label:'Rainwater harvesting terraces',src:'/assets/canopy/canvas-graphics/rainwater-terraces.webp'},
  {id:'renewable-energy-landscape',label:'Renewable energy landscape',src:'/assets/canopy/canvas-graphics/renewable-energy-landscape.webp'},
  {id:'clean-energy-baobab',label:'Clean energy & baobab',src:'/assets/canopy/canvas-graphics/clean-energy-baobab.webp'},
  {id:'solar-engineer',label:'Solar engineer',src:'/assets/canopy/canvas-graphics/solar-engineer.webp'},
  {id:'solar-lantern',label:'Solar lantern',src:'/assets/canopy/canvas-graphics/solar-lantern.webp'},
  {id:'climate-planning-table',label:'Climate planning table',src:'/assets/canopy/canvas-graphics/climate-planning-table.webp'},
  {id:'mangrove-restoration-team',label:'Mangrove restoration team',src:'/assets/canopy/canvas-graphics/mangrove-restoration-team.webp'},
  {id:'community-adaptation-learning',label:'Community adaptation learning',src:'/assets/canopy/canvas-graphics/community-adaptation-learning.webp'},
  {id:'watershed-field-research',label:'Watershed field research',src:'/assets/canopy/canvas-graphics/watershed-field-research.webp'},
  {id:'green-neighbourhood-transit',label:'Green neighbourhood transit',src:'/assets/canopy/canvas-graphics/green-neighbourhood-transit.webp'},
  {id:'solar-market-neighbourhood',label:'Solar market neighbourhood',src:'/assets/canopy/canvas-graphics/solar-market-neighbourhood.webp'},
  {id:'green-city-mobility',label:'Green city mobility',src:'/assets/canopy/canvas-graphics/green-city-mobility.webp'},
  {id:'urban-rainwater-harvesting',label:'Urban rainwater harvesting',src:'/assets/canopy/canvas-graphics/urban-rainwater-harvesting.webp'},
  {id:'green-transit-stop',label:'Green transit stop',src:'/assets/canopy/canvas-graphics/green-transit-stop.webp'},
  {id:'water-quality-scientist',label:'Water quality scientist',src:'/assets/canopy/canvas-graphics/water-quality-scientist.webp'},
  {id:'community-water-point',label:'Community water point',src:'/assets/canopy/canvas-graphics/community-water-point.webp'},
  {id:'water-conservation-river',label:'Water conservation',src:'/assets/canopy/canvas-graphics/water-conservation-river.webp'},
  {id:'baobab-biodiversity',label:'Baobab biodiversity',src:'/assets/canopy/canvas-graphics/baobab-biodiversity.webp'},
  {id:'savanna-biodiversity',label:'Savanna biodiversity',src:'/assets/canopy/canvas-graphics/savanna-biodiversity.webp'},
  {id:'mangrove-biodiversity',label:'Mangrove biodiversity',src:'/assets/canopy/canvas-graphics/mangrove-biodiversity.webp'},
  {id:'biodiversity-field-research',label:'Biodiversity field research',src:'/assets/canopy/canvas-graphics/biodiversity-field-research.webp'},
  {id:'community-climate-circle',label:'Community climate circle',src:'/assets/canopy/canvas-graphics/community-climate-circle.webp'},
  {id:'inclusive-climate-planning',label:'Inclusive climate planning',src:'/assets/canopy/canvas-graphics/inclusive-climate-planning.webp'},
  {id:'coastal-mangrove-resilience',label:'Coastal mangrove resilience',src:'/assets/canopy/canvas-graphics/coastal-mangrove-resilience.webp'},
  {id:'climate-planning',label:'Climate planning',src:'/assets/canopy/canvas-graphics/climate-planning.webp'},
  {id:'community-climate-planning',label:'Community planning',src:'/assets/canopy/canvas-graphics/community-climate-planning.webp'},
  {id:'community-water',label:'Community water',src:'/assets/canopy/canvas-graphics/community-water.webp'},
  {id:'field-research',label:'Field research',src:'/assets/canopy/canvas-graphics/field-research.webp'},
  {id:'green-market-mobility',label:'Green market mobility',src:'/assets/canopy/canvas-graphics/green-market-mobility.webp'},
  {id:'green-neighbourhood',label:'Green neighbourhood',src:'/assets/canopy/canvas-graphics/green-neighbourhood.webp'},
  {id:'green-transit',label:'Green transit',src:'/assets/canopy/canvas-graphics/green-transit.webp'},
  {id:'mangrove-restoration',label:'Mangrove restoration',src:'/assets/canopy/canvas-graphics/mangrove-restoration.webp'},
  {id:'rainwater-harvesting',label:'Rainwater harvesting',src:'/assets/canopy/canvas-graphics/rainwater-harvesting.webp'},
  {id:'solar-neighbourhood',label:'Solar neighbourhood',src:'/assets/canopy/canvas-graphics/solar-neighbourhood.webp'},
  {id:'water-quality',label:'Water quality',src:'/assets/canopy/canvas-graphics/water-quality.webp'}
];
const graphicLayouts=['Smart fit','Watermark','Right scene','Bottom scene','Hero scene'];
const templates=[
 {id:'editorial',label:'Editorial',palette:'forest',texture:'contour',graphic:'community-climate-circle',graphicLayout:'Bottom scene',typeface:'Editorial serif'},
 {id:'split',label:'Split scene',palette:'paper',texture:'none',graphic:'solar-engineer',graphicLayout:'Right scene',typeface:'Bold sans'},
 {id:'spotlight',label:'Spotlight',palette:'ocean',texture:'grid',graphic:'coastal-mangrove-planting',graphicLayout:'Hero scene',typeface:'Modern sans'},
 {id:'statement',label:'Statement',palette:'gold',texture:'dots',graphic:'youth-climate-action',graphicLayout:'Watermark',typeface:'Bold sans'},
 {id:'framed',label:'Field notes',palette:'linen',texture:'grain',graphic:'watershed-field-research',graphicLayout:'Bottom scene',typeface:'Editorial serif'},
 {id:'coastal',label:'Coastal futures',palette:'canopyGlow',texture:'contour',graphic:'coastal-mangrove-resilience',graphicLayout:'Hero scene',typeface:'Editorial serif'},
 {id:'energy',label:'Energy transition',palette:'lime',texture:'grid',graphic:'renewable-energy-landscape',graphicLayout:'Right scene',typeface:'Bold sans'},
 {id:'water',label:'Water stories',palette:'ocean',texture:'none',graphic:'rainwater-terraces',graphicLayout:'Bottom scene',typeface:'Editorial serif'},
 {id:'justice',label:'Climate justice',palette:'clay',texture:'grain',graphic:'inclusive-climate-planning',graphicLayout:'Watermark',typeface:'Bold sans'},
 {id:'cities',label:'Future cities',palette:'night',texture:'grid',graphic:'green-city-mobility',graphicLayout:'Right scene',typeface:'Modern sans'},
 {id:'nature',label:'Nature journal',palette:'linen',texture:'none',graphic:'mangrove-biodiversity',graphicLayout:'Hero scene',typeface:'Editorial serif'},
 {id:'voices',label:'Community voices',palette:'dawn',texture:'dots',graphic:'community-adaptation-learning',graphicLayout:'Bottom scene',typeface:'Bold sans'}
];

function loadCanvasGraphic(src){
  return new Promise((resolve,reject)=>{
    const img=new Image();
    img.onload=()=>resolve(img);
    img.onerror=()=>reject(new Error('Graphic could not load.'));
    img.src=src;
  });
}
function drawGraphicContain(ctx,img,x,y,w,h,alpha=1){
  const scale=Math.min(w/img.width,h/img.height);
  const dw=img.width*scale,dh=img.height*scale;
  ctx.save();ctx.globalAlpha=alpha;ctx.drawImage(img,x+(w-dw)/2,y+(h-dh)/2,dw,dh);ctx.restore();
}
function drawResponsiveGraphic(ctx,img,w,h,format,layout){
  if(layout==='Watermark') return drawGraphicContain(ctx,img,w*.09,h*.17,w*.82,h*.63,.17);
  if(layout==='Right scene') return drawGraphicContain(ctx,img,w*.51,h*.28,w*.47,h*.44,.82);
  if(layout==='Bottom scene') return drawGraphicContain(ctx,img,w*.08,h*.52,w*.84,h*.32,.88);
  if(layout==='Hero scene') return drawGraphicContain(ctx,img,w*.31,h*.31,w*.66,h*.43,.82);
  // Smart fit is intentionally format-aware so transparent artwork never looks stretched.
  if(format==='Portrait post') return drawGraphicContain(ctx,img,w*.15,h*.46,w*.70,h*.27,.88);
  return drawGraphicContain(ctx,img,w*.52,h*.40,w*.45,h*.34,.86);
}

const toneTemplates={
  'Clear & factual':()=>`Know the facts. Choose climate action that makes an impact.`,
  'Hopeful':()=>`Small climate actions can build a stronger future together.`,
  'Urgent but responsible':()=>`The climate needs action now. Choose a step that counts.`,
  'Community-centred':()=>`Climate action is stronger when communities act together.`,
  'Professional':()=>`Lead with evidence. Turn climate knowledge into action.`
};

function wrap(ctx,text,x,y,maxWidth,lineHeight,maxLines=8){
  const words=String(text||'').split(/\s+/).filter(Boolean);let line='',lines=0;
  for(let n=0;n<words.length;n++){
    const test=line+words[n]+' ';
    if(ctx.measureText(test).width>maxWidth&&line){ctx.fillText(line.trim(),x,y);line=words[n]+' ';y+=lineHeight;lines++;if(lines>=maxLines)return}
    else line=test;
  }
  if(line&&lines<maxLines)ctx.fillText(line.trim(),x,y);
}
function roundRectPath(ctx,x,y,w,h,r){
  const rr=Math.min(r,w/2,h/2);ctx.beginPath();ctx.moveTo(x+rr,y);ctx.arcTo(x+w,y,x+w,y+h,rr);ctx.arcTo(x+w,y+h,x,y+h,rr);ctx.arcTo(x,y+h,x,y,rr);ctx.arcTo(x,y,x+w,y,rr);ctx.closePath();
}
function fillBackground(ctx,w,h,palette){
  if(palette.type==='gradient'){
    const g=ctx.createLinearGradient(0,0,w,h);palette.colors.forEach((c,i)=>g.addColorStop(i/Math.max(1,palette.colors.length-1),c));ctx.fillStyle=g;
  }else ctx.fillStyle=palette.colors[0];
  ctx.fillRect(0,0,w,h);
}
function drawTexture(ctx,w,h,type,color){
  if(type==='none')return;ctx.save();ctx.globalAlpha=.12;ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=Math.max(1,w*.0012);
  if(type==='grid')for(let x=0;x<w;x+=w/18){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke()} 
  if(type==='grid')for(let y=0;y<h;y+=h/18){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke()}
  if(type==='dots')for(let y=h*.06;y<h;y+=h/16)for(let x=w*.05;x<w;x+=w/14){ctx.beginPath();ctx.arc(x,y,Math.max(1.5,w*.0018),0,Math.PI*2);ctx.fill()}
  if(type==='diagonal')for(let x=-h;x<w+h;x+=w/12){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x-h,h);ctx.stroke()}
  if(type==='contour')for(let i=0;i<8;i++){ctx.beginPath();ctx.ellipse(w*.72,h*.34,w*(.13+i*.035),h*(.09+i*.03),-.35,0,Math.PI*2);ctx.stroke()}
  if(type==='grain')for(let i=0;i<1100;i++){ctx.globalAlpha=.035+((i%7)/300);ctx.fillRect((i*83)%w,(i*47)%h,1.2,1.2)}
  ctx.restore();
}
function loadImage(src){return new Promise(resolve=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>resolve(null);img.src=src})}

export default function CanopyCanvas({viewer,cohortKey,tester=false}){
  const initial={template:'editorial',typeface:'Editorial serif',cause:causes[0],audience:audiences[0],actionTarget:actions[0],tone:tones[0],format:formats[0],palette:'forest',texture:'contour',buttonShape:'Pill',graphic:'community-climate-circle',graphicLayout:'Bottom scene',message:''};
  const draftKey=cohortKey&&viewer?.user?.id&&!tester?'womate:canvas:'+viewer.user.id+':'+cohortKey:null;
  const[form,setRawForm]=useState(()=>{if(!draftKey)return initial;try{const saved=JSON.parse(localStorage.getItem(draftKey)||sessionStorage.getItem(draftKey)||'null');if(!saved)return initial;return Object.fromEntries(Object.entries(initial).map(([k,v])=>[k,typeof saved[k]==='string'?saved[k]:v]))}catch{return initial}});
  useEffect(()=>{if(draftKey)try{localStorage.setItem(draftKey,JSON.stringify(form))}catch{}},[draftKey,form]);const[note,setNote]=useState('');const [exporting,setExporting]=useState(false);const lastSuggested=useRef('');
  const [history,setHistory]=useState({past:[],future:[]});
  const current=useRef(form);current.current=form;
  const setForm=next=>{const prev=current.current;const value=typeof next==='function'?next(prev):next;if(JSON.stringify(prev)===JSON.stringify(value))return;current.current=value;setHistory(h=>({past:[...h.past.slice(-49),prev],future:[]}));setRawForm(value)};
  const undo=()=>{if(!history.past.length)return;const prev=history.past.at(-1);setHistory({past:history.past.slice(0,-1),future:[current.current,...history.future]});current.current=prev;setRawForm(prev)};
  const redo=()=>{if(!history.future.length)return;const next=history.future[0];setHistory({past:[...history.past,current.current],future:history.future.slice(1)});current.current=next;setRawForm(next)};
  const [zoom,setZoom]=useState(100);
  const [exportType,setExportType]=useState('png');
  const [projects,setProjects]=useState(()=>{try{return draftKey?JSON.parse(localStorage.getItem(draftKey+':projects')||'[]'):[]}catch{return[]}});
  const [projectName,setProjectName]=useState('');
  const saveProjects=items=>{try{if(draftKey)localStorage.setItem(draftKey+':projects',JSON.stringify(items));setProjects(items)}catch{setNote('Storage is full. Remove an older project.')}};
  const saveProject=()=>{if(!projectName.trim())return;saveProjects([{id:crypto.randomUUID(),name:projectName.trim(),form:{...form}},...projects].slice(0,30));setProjectName('');};
  const palette=palettes.find(x=>x.id===form.palette)||palettes[0];
  const selectedGraphic=canvasGraphics.find(x=>x.id===form.graphic)||canvasGraphics[0];
  const dims=useMemo(()=>sizes[form.format]||sizes['Square post'],[form.format]);
  const suggestion=useMemo(()=>(toneTemplates[form.tone]||toneTemplates[tones[0]])(),[form.tone]);
  const update=(k,v)=>setForm(f=>({...f,[k]:v}));
  const choose=(k,v)=>setForm(f=>{const next={...f,[k]:v};const nextSuggestion=(toneTemplates[next.tone]||toneTemplates[tones[0]])();if(!f.message||f.message===lastSuggested.current){next.message=nextSuggestion;lastSuggested.current=nextSuggestion}return next});
  const useSuggestion=()=>{lastSuggested.current=suggestion;update('message',suggestion)};

  const template=templates.find(t=>t.id===form.template)||templates[0];
  const previewRef=useRef(null),renderSequence=useRef(0);const [graphicQuery,setGraphicQuery]=useState('');
  const applyTemplate=t=>setForm(f=>({...f,template:t.id,palette:t.palette,texture:t.texture,graphic:t.graphic,graphicLayout:t.graphicLayout,typeface:t.typeface}));
  const renderCampaign=async()=>{
    const [w,h]=dims,c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d');const u=Math.min(w,h),pad=u*.075;
    fillBackground(ctx,w,h,palette);drawTexture(ctx,w,h,form.texture,palette.text);
    const art=selectedGraphic?.src?await loadImage(selectedGraphic.src):null;
    const layout=form.graphicLayout==='Smart fit'?(template.id==='split'?'Right scene':template.id==='spotlight'?'Hero scene':template.id==='statement'?'Watermark':'Bottom scene'):form.graphicLayout;
    const right=layout==='Right scene',hero=layout==='Hero scene',bottom=layout==='Bottom scene',watermark=layout==='Watermark',split=right&&!!art;
    // Accent graphic geometry supports, rather than competes with, the message.
    ctx.save();ctx.fillStyle=palette.accent;
    if(template.id==='editorial'){ctx.fillRect(pad,pad,u*.1,u*.007);ctx.globalAlpha=.12;ctx.beginPath();ctx.arc(w*.87,h*.74,u*.31,0,Math.PI*2);ctx.fill()}
    if(template.id==='split'){ctx.globalAlpha=.13;ctx.fillRect(w*.56,0,w*.44,h)}
    if(template.id==='spotlight'){ctx.globalAlpha=.12;ctx.beginPath();ctx.arc(w*.63,h*.48,u*.39,0,Math.PI*2);ctx.fill();ctx.strokeStyle=palette.accent;ctx.lineWidth=u*.006;ctx.stroke()}
    if(template.id==='statement'){ctx.globalAlpha=.16;ctx.beginPath();ctx.arc(w*.82,h*.2,u*.24,0,Math.PI*2);ctx.fill()}
    if(template.id==='framed'){ctx.globalAlpha=.65;ctx.strokeStyle=palette.accent;ctx.lineWidth=u*.003;ctx.strokeRect(u*.036,u*.036,w-u*.072,h-u*.072)}
    ctx.restore();
    if(art){if(watermark)drawGraphicContain(ctx,art,w*.1,h*.17,w*.8,h*.63,.16);else if(split)drawGraphicContain(ctx,art,w*.49,h*.17,w*.50,h*.63,1);else if(hero)drawGraphicContain(ctx,art,pad,h*.34,w-pad*2,h*.45,.98);else if(bottom)drawGraphicContain(ctx,art,pad,h*.37,w-pad*2,h*.41,1);else drawResponsiveGraphic(ctx,art,w,h,form.format,layout)}
    const serif=form.typeface==='Editorial serif',bold=form.typeface==='Bold sans',family=serif?'Georgia, serif':'Arial, sans-serif',msg=(form.message||suggestion).slice(0,MESSAGE_LIMIT);
    const textW=split?w*.43-pad*.35:w-pad*2,bodyFont=Math.min(u*.072,textW*.14);
    ctx.textBaseline='top';ctx.textAlign='left';
    ctx.fillStyle=palette.accent;ctx.font='700 '+Math.round(u*.023)+'px Arial';wrap(ctx,form.cause.toUpperCase(),pad,h*.09,textW,u*.032,2);
    ctx.fillStyle=palette.text;
    const maxMsgHeight=split?h*.39:h*.24;
    let fs=Math.round(bodyFont);const words=msg.split(/\s+/);let lines=[];
    function lineFit(){ctx.font=(bold?'900 ':'700 ')+fs+'px '+family;let line='';const res=[];for(const word of words){const next=line?line+' '+word:word;if(line&&ctx.measureText(next).width>textW){res.push(line);line=word}else line=next}if(line)res.push(line);return res}
    do{lines=lineFit();if(lines.length*fs*1.12<=maxMsgHeight&&lines.every(line=>ctx.measureText(line).width<=textW))break;fs-=2}while(fs>u*.028);
    lines=lineFit();lines.forEach((line,i)=>ctx.fillText(line,pad,h*.16+i*fs*1.12,textW));
    const footerY=split?h*.65:h*.82;
    ctx.fillStyle=palette.text;ctx.globalAlpha=.86;ctx.font='500 '+Math.round(u*.024)+'px Arial';wrap(ctx,'For '+form.audience,pad,footerY,textW,u*.032,2);ctx.globalAlpha=1;
    const btnText=form.actionTarget;let btnFont=Math.round(u*.022);ctx.font='700 '+btnFont+'px Arial';const maxBtnW=split?textW:w-pad*2;
    while(ctx.measureText(btnText).width+u*.06>maxBtnW&&btnFont>u*.013){btnFont--;ctx.font='700 '+btnFont+'px Arial'}
    const btnW=Math.min(maxBtnW,ctx.measureText(btnText).width+u*.06),btnH=u*.055,btnY=Math.min(h*.89,footerY+u*.079);
    ctx.fillStyle=palette.accent;roundRectPath(ctx,pad,btnY,btnW,btnH,form.buttonShape==='Pill'?btnH/2:u*.008);ctx.fill();ctx.fillStyle=['lime','paper','gold','linen'].includes(palette.id)?'#FFFFFF':'#0E4D4A';ctx.textBaseline='middle';ctx.fillText(btnText,pad+u*.03,btnY+btnH/2,btnW-u*.06);
    const logo=await loadImage('/assets/canopy/auth/canopy-logo-white.png');ctx.globalAlpha=.83;
    const logoW=Math.min(w*.15,u*.15);if(logo&&palette.text==='#FFFFFF'){const lh=logoW*logo.naturalHeight/logo.naturalWidth;ctx.drawImage(logo,w-pad-logoW,h-u*.034-lh,logoW,lh)}else{ctx.fillStyle=palette.text;ctx.font='700 '+Math.round(u*.014)+'px Arial';ctx.textAlign='right';ctx.textBaseline='bottom';ctx.fillText('CANOPY · WOMATE',w-pad,h-u*.035,u*.25)}ctx.globalAlpha=1;
    return c;
  };
  useEffect(()=>{const seq=++renderSequence.current;renderCampaign().then(c=>{if(seq!==renderSequence.current||!previewRef.current)return;const dest=previewRef.current;dest.width=c.width;dest.height=c.height;dest.getContext('2d').drawImage(c,0,0)}).catch(()=>{if(seq===renderSequence.current)setNote('Preview could not be rendered.')});return()=>{renderSequence.current++}},[form,dims,suggestion,palette,selectedGraphic]);
  const makeBlob=async()=>{const c=await renderCampaign();return new Promise(resolve=>c.toBlob(resolve,exportType==='jpeg'?'image/jpeg':'image/png',.94))};
  async function download(){
    if(exporting)return;setExporting(true);setNote('Preparing your graphic…');try{const blob=await makeBlob();if(!blob)throw new Error('The graphic could not be prepared.');const href=URL.createObjectURL(blob),a=document.createElement('a');a.href=href;a.download=`canopycanvas-${form.cause.toLowerCase().replace(/[^a-z0-9]+/g,'-')}.${exportType==='jpeg'?'jpg':'png'}`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),1200);setNote('Graphic downloaded. Share its Drive link in your assignment.')}catch(e){setNote(e?.message||'Unable to download the graphic. Try again.')}finally{setExporting(false)}
  }

  return <section className="cc-page"><div className="cc-head"><h1>Canvas</h1><button type="button" className="cc-download cc-topDownload" disabled={exporting} onClick={download}><Download size={16}/>{exporting?"Preparing…":"Download "+exportType.toUpperCase()}</button></div>
    <div className="cc-studioToolbar"><div className="cc-studioSettings"><label>Export format<select value={exportType} onChange={e=>setExportType(e.target.value)}><option value="png">PNG · high quality</option><option value="jpeg">JPEG · smaller file</option></select></label><label>Preview zoom<select value={zoom} onChange={e=>setZoom(Number(e.target.value))}>{[50,75,100,125,150].map(n=><option key={n} value={n}>{n}%</option>)}</select></label></div><div className="cc-canvas-actions"><button className="cc-reset" disabled={!history.past.length} onClick={undo}>Undo</button><button className="cc-reset" disabled={!history.future.length} onClick={redo}>Redo</button><span>{draftKey?'Draft saved on this device':'Session preview'}</span></div><details className="cc-projectMenu"><summary>My projects</summary><div className="cc-options-body"><label>Project name<input value={projectName} maxLength={80} onChange={e=>setProjectName(e.target.value)}/></label><button className="cc-reset" disabled={!projectName.trim()} onClick={saveProject}>Save a copy</button>{projects.map(p=><div className="cc-canvas-actions" key={p.id}><button className="cc-reset" onClick={()=>setForm({...p.form})}>{p.name}</button><button className="cc-reset" aria-label={'Delete '+p.name} onClick={()=>saveProjects(projects.filter(x=>x.id!==p.id))}>Remove</button></div>)}</div></details></div><div className="cc-grid cc-grid-upgraded"><div className="cc-form">
      <div className="cc-templatePicker"><h2>Design</h2><div className="cc-templateGrid">{templates.map(t=>{const p=palettes.find(x=>x.id===t.palette),g=canvasGraphics.find(x=>x.id===t.graphic);return <button key={t.id} type="button" aria-pressed={form.template===t.id} onClick={()=>applyTemplate(t)}><span className={'cc-templateThumb cc-template-'+t.id} style={{background:p.css,color:p.text,'--template-accent':p.accent}}><i/> <img src={g.src} alt="" loading="lazy"/><strong>Aa</strong></span><b>{t.label}</b></button>})}</div></div><div className="cc-core-fields">
        <label>Cause<select value={form.cause} onChange={e=>choose('cause',e.target.value)}>{causes.map(x=><option key={x}>{x}</option>)}</select></label>
        <div className="cc-two"><label>Audience<select value={form.audience} onChange={e=>choose('audience',e.target.value)}>{audiences.map(x=><option key={x}>{x}</option>)}</select></label><label>Action<select value={form.actionTarget} onChange={e=>choose('actionTarget',e.target.value)}>{actions.map(x=><option key={x}>{x}</option>)}</select></label></div>
        <label>Message<textarea rows="4" value={form.message} maxLength={MESSAGE_LIMIT} onChange={e=>update('message',e.target.value.slice(0,MESSAGE_LIMIT))} placeholder={suggestion}/><div className="cc-message-meta"><span className="cc-message-helper"><Sparkles size={14}/> {suggestion}</span><b>{form.message.length}/{MESSAGE_LIMIT}</b></div><button type="button" className="cc-use-suggestion" onClick={useSuggestion}>Use suggestion</button></label>
        <div className="cc-two"><label>Tone<select value={form.tone} onChange={e=>choose('tone',e.target.value)}>{tones.map(x=><option key={x}>{x}</option>)}</select></label><label>Format<select value={form.format} onChange={e=>update('format',e.target.value)}>{formats.map(x=><option key={x}>{x}</option>)}</select></label></div>
      </div>
      <details className="cc-options"><summary>Visual style</summary><div className="cc-options-body">
        <label>Typeface<select value={form.typeface} onChange={e=>update('typeface',e.target.value)}>{typefaces.map(x=><option key={x}>{x}</option>)}</select></label><label>Button shape<select value={form.buttonShape} onChange={e=>update('buttonShape',e.target.value)}>{buttonShapes.map(x=><option key={x}>{x}</option>)}</select></label>
        <div className="cc-choice-block"><span>Background</span><div className="cc-palette-grid">{palettes.map(p=><button type="button" key={p.id} className={form.palette===p.id?'active':''} onClick={()=>update('palette',p.id)}><i style={{background:p.css}}/><b>{p.label}</b></button>)}</div></div>
        <div className="cc-choice-block"><span>Texture</span><div className="cc-texture-grid">{textures.map(t=><button type="button" key={t.id} className={form.texture===t.id?'active':''} onClick={()=>update('texture',t.id)}><i className={`cc-texture-swatch texture-${t.id}`}/><b>{t.label}</b></button>)}</div></div>
      </div></details>
      <details className="cc-options cc-graphic-choice"><summary>Campaign graphic </summary><div className="cc-options-body">
        <input className="cc-artSearch" type="search" aria-label="Search campaign graphics" placeholder="Search artwork" value={graphicQuery} onChange={e=>setGraphicQuery(e.target.value)}/><div className="cc-graphic-grid">{canvasGraphics.filter(g=>g.label.toLowerCase().includes(graphicQuery.toLowerCase())).map(g=><button type="button" key={g.id} className={form.graphic===g.id?'active':''} onClick={()=>update('graphic',g.id)} aria-pressed={form.graphic===g.id}>{g.src?<img src={g.src} alt="" loading="lazy"/>:<i className="cc-no-graphic">Aa</i>}<b>{g.label}</b></button>)}</div>
        {form.graphic!=='none'&&<label className="cc-graphic-layout">Placement<select value={form.graphicLayout} onChange={e=>update('graphicLayout',e.target.value)}>{graphicLayouts.map(x=><option key={x}>{x}</option>)}</select></label>}
      </div></details>
      <div className="cc-canvas-actions"><button type="button" className="cc-reset" onClick={()=>{setForm({...initial});setNote('');lastSuggested.current=''}}><RefreshCw size={15}/> Reset design</button>{note&&<p className="cc-note" role="status">{note}</p>}</div>
    </div>
      <div className="cc-livePreview"><div className="cc-previewToolbar"><span>Preview</span><span>{dims[0]} × {dims[1]} px</span></div><div className="cc-artboard" style={{overflow:"auto"}}><canvas ref={previewRef} width={dims[0]} height={dims[1]} role="img" aria-label="Campaign graphic preview" style={{aspectRatio:dims[0]+' / '+dims[1],width:zoom+'%',maxWidth:'none'}}/></div></div>
    </div>
  </section>
}
