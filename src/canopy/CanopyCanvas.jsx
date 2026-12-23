import React,{useEffect,useMemo,useRef,useState} from 'react';
import {Sparkles,Download,RefreshCw,ImageOff} from 'lucide-react';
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
const fontStyles={
  'Modern sans':{family:'Arial, sans-serif',weight:'600'},
  'Editorial serif':{family:'Georgia, serif',weight:'700'},
  'Bold sans':{family:'Arial, sans-serif',weight:'900'},
  'Classic book':{family:'Palatino Linotype, Book Antiqua, Palatino, Georgia, serif',weight:'400'},
  'Fashion italic':{family:'Georgia, serif',weight:'400',style:'italic'},
  'Architectural':{family:'Arial Narrow, Liberation Sans Narrow, Arial, sans-serif',weight:'700'},
  'Humanist':{family:'Trebuchet MS, Arial, sans-serif',weight:'700'},
  'Mono editorial':{family:'Courier New, monospace',weight:'700'}
};
const typefaces=Object.keys(fontStyles);
const buttonShapes=['Pill','Rectangle'];
const MESSAGE_LIMIT=60;
const characters=[['doodle-woman','Woman'],['doodle-man','Man'],['doodle-smile','Smile'],['doodle-plant','Plant'],['character-explorer','Explorer'],['character-artist','Artist'],['character-gardener','Gardener'],['character-scientist','Scientist']];
const designElements=[['none','None','×'],['sun','Sunburst','☼'],['orbit','Orbit rings','◎'],['leaf','Botanical leaf','❧'],['spark','Sparkle','✦'],['waves','Flowing waves','≋'],['ribbon','Editorial ribbon','▰'],['frame','Fine frame','□'],['dots','Dot cluster','⠿'],['arrows','Movement arrows','➜'],['circle','Outline circle','◯'],['arch','Architectural arch','⌒'],['star','Four-point star','✧'],['brackets','Editorial corners','⌜'],['cross','Plus motif','＋'],['mountains','Mountain lines','△'],['sunrise','Rising sun','◒'],['underline','Accent stroke','━'],['checkers','Checker pattern','▦'],['flower','Petal bloom','✿'],['speech','Speech bubble','▢'],['bars','Graphic bars','▥']];
function drawDesignElement(ctx,element,w,h,palette,position){
 if(!element||element==='none')return;
 const x=(position?.x??.76)*w,y=(position?.y??.69)*h,r=Math.min(w,h)*.13;
 ctx.save();ctx.strokeStyle=palette.accent;ctx.fillStyle=palette.accent;ctx.lineWidth=Math.max(3,r*.045);ctx.lineCap='round';ctx.lineJoin='round';ctx.globalAlpha=.8;
 if(element==='sun'){for(let i=0;i<16;i++){const a=i*Math.PI/8;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r*.72,y+Math.sin(a)*r*.72);ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);ctx.stroke()}ctx.beginPath();ctx.arc(x,y,r*.48,0,Math.PI*2);ctx.stroke()}
 if(element==='orbit'){for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(x,y,r*(.55+i*.25),r*(.22+i*.16),-.6,0,Math.PI*2);ctx.stroke()}}
 if(element==='leaf'){ctx.beginPath();ctx.moveTo(x-r*.7,y+r*.8);ctx.bezierCurveTo(x-r*1.1,y-r*.7,x+r*.2,y-r*1.2,x+r*.8,y-r*.8);ctx.bezierCurveTo(x+r*1.1,y+r*.2,x-r*.2,y+r*.9,x-r*.7,y+r*.8);ctx.stroke();ctx.beginPath();ctx.moveTo(x-r*.7,y+r*.8);ctx.lineTo(x+r*.55,y-r*.6);ctx.stroke()}
 if(element==='spark'){for(const [dx,dy,k] of [[0,0,1],[-r*.85,r*.6,.4],[r*.8,-r*.5,.35]]){const cx=x+dx,cy=y+dy,q=r*k;ctx.beginPath();ctx.moveTo(cx,cy-q);ctx.quadraticCurveTo(cx+q*.12,cy-q*.12,cx+q,cy);ctx.quadraticCurveTo(cx+q*.12,cy+q*.12,cx,cy+q);ctx.quadraticCurveTo(cx-q*.12,cy+q*.12,cx-q,cy);ctx.quadraticCurveTo(cx-q*.12,cy-q*.12,cx,cy-q);ctx.fill()}}
 if(element==='waves'){for(let i=0;i<4;i++){const yy=y-r*.7+i*r*.45;ctx.beginPath();ctx.moveTo(x-r*1.2,yy);ctx.bezierCurveTo(x-r*.5,yy-r*.4,x+r*.2,yy+r*.4,x+r*1.2,yy);ctx.stroke()}}
 if(element==='ribbon'){ctx.translate(x,y);ctx.rotate(-.28);ctx.globalAlpha=.25;ctx.fillRect(-r*1.5,-r*.28,r*3,r*.56);ctx.globalAlpha=.85;ctx.strokeRect(-r*1.5,-r*.28,r*3,r*.56)}
 if(element==='frame')ctx.strokeRect(w*.035,h*.035,w*.93,h*.93);
 if(element==='dots'){for(let row=0;row<6;row++)for(let col=0;col<6;col++){ctx.beginPath();ctx.arc(x-r+col*r*.38,y-r+row*r*.38,r*.045,0,Math.PI*2);ctx.fill()}}
 if(element==='arrows'){for(let i=0;i<3;i++){const yy=y+(i-1)*r*.5;ctx.beginPath();ctx.moveTo(x-r,yy);ctx.lineTo(x+r*.7,yy);ctx.moveTo(x+r*.25,yy-r*.3);ctx.lineTo(x+r*.7,yy);ctx.lineTo(x+r*.25,yy+r*.3);ctx.stroke()}}
 if(element==='circle'){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.arc(x,y,r*.64,0,Math.PI*2);ctx.stroke()}
 if(element==='arch'){ctx.beginPath();ctx.moveTo(x-r,y+r);ctx.lineTo(x-r,y);ctx.arc(x,y,r,Math.PI,0);ctx.lineTo(x+r,y+r);ctx.stroke()}
 if(element==='star'){for(let i=0;i<8;i++){const a=-Math.PI/2+i*Math.PI/4,rr=i%2?r*.24:r;const px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;if(i===0)ctx.beginPath(),ctx.moveTo(px,py);else ctx.lineTo(px,py)}ctx.closePath();ctx.stroke()}
 if(element==='brackets'){const d=r*.45;for(const sx of [-1,1])for(const sy of [-1,1]){ctx.beginPath();ctx.moveTo(x+sx*r,y+sy*(r-d));ctx.lineTo(x+sx*r,y+sy*r);ctx.lineTo(x+sx*(r-d),y+sy*r);ctx.stroke()}}
 if(element==='cross'){for(const [dx,dy] of [[0,0],[-r*.7,-r*.6],[r*.8,r*.7]]){ctx.beginPath();ctx.moveTo(x+dx-r*.22,y+dy);ctx.lineTo(x+dx+r*.22,y+dy);ctx.moveTo(x+dx,y+dy-r*.22);ctx.lineTo(x+dx,y+dy+r*.22);ctx.stroke()}}
 if(element==='mountains'){ctx.beginPath();ctx.moveTo(x-r*1.2,y+r*.7);ctx.lineTo(x-r*.25,y-r*.8);ctx.lineTo(x+r*.2,y-r*.15);ctx.lineTo(x+r*.55,y-r*.65);ctx.lineTo(x+r*1.2,y+r*.7);ctx.stroke()}
 if(element==='sunrise'){ctx.beginPath();ctx.arc(x,y+r*.3,r*.65,Math.PI,0);ctx.stroke();ctx.beginPath();ctx.moveTo(x-r*1.2,y+r*.3);ctx.lineTo(x+r*1.2,y+r*.3);ctx.stroke();for(let i=0;i<7;i++){const a=Math.PI+i*Math.PI/6;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r*.85,y+r*.3+Math.sin(a)*r*.85);ctx.lineTo(x+Math.cos(a)*r*1.1,y+r*.3+Math.sin(a)*r*1.1);ctx.stroke()}}
 if(element==='underline'){ctx.lineWidth=r*.13;ctx.beginPath();ctx.moveTo(x-r*1.2,y+r*.4);ctx.quadraticCurveTo(x,y+r*.15,x+r*1.2,y+r*.35);ctx.stroke()}
 if(element==='checkers'){for(let row=0;row<5;row++)for(let col=0;col<5;col++)if((row+col)%2===0)ctx.fillRect(x-r+col*r*.4,y-r+row*r*.4,r*.4,r*.4)}
 if(element==='flower'){for(let i=0;i<8;i++){const a=i*Math.PI/4;ctx.beginPath();ctx.ellipse(x+Math.cos(a)*r*.44,y+Math.sin(a)*r*.44,r*.45,r*.2,a,0,Math.PI*2);ctx.stroke()}ctx.beginPath();ctx.arc(x,y,r*.14,0,Math.PI*2);ctx.fill()}
 if(element==='speech'){ctx.beginPath();ctx.moveTo(x-r,y-r*.65);ctx.lineTo(x+r,y-r*.65);ctx.lineTo(x+r,y+r*.45);ctx.lineTo(x-r*.1,y+r*.45);ctx.lineTo(x-r*.55,y+r);ctx.lineTo(x-r*.55,y+r*.45);ctx.lineTo(x-r,y+r*.45);ctx.closePath();ctx.stroke()}
 if(element==='bars'){for(let i=0;i<5;i++)ctx.fillRect(x-r+i*r*.43,y+r*(.75-i*.34),r*.24,r*(.25+i*.34))}
 if(element.startsWith('doodle-')||element.startsWith('character-')){
  if(element==='character-explorer'||element==='character-artist'||element==='character-gardener'||element==='character-scientist'){
    const explorer=element==='character-explorer',artist=element==='character-artist',gardener=element==='character-gardener',scientist=element==='character-scientist';
    ctx.globalAlpha=.95;ctx.lineWidth=r*.07;
    ctx.beginPath();ctx.arc(x,y-r*.47,r*.43,0,Math.PI*2);ctx.stroke();
    ctx.beginPath();ctx.arc(x-r*.15,y-r*.5,r*.035,0,Math.PI*2);ctx.arc(x+r*.15,y-r*.5,r*.035,0,Math.PI*2);ctx.fill();
    ctx.beginPath();ctx.arc(x,y-r*.39,r*.17,.1,Math.PI-.1);ctx.stroke();
    ctx.beginPath();ctx.moveTo(x-r*.34,y+r*.12);ctx.lineTo(x+r*.34,y+r*.12);ctx.lineTo(x+r*.48,y+r*1.02);ctx.lineTo(x-r*.48,y+r*1.02);ctx.closePath();ctx.stroke();
    ctx.beginPath();ctx.moveTo(x-r*.3,y+r*.25);ctx.lineTo(x-r*.72,y+r*.7);ctx.moveTo(x+r*.3,y+r*.25);ctx.lineTo(x+r*.72,y+r*.7);ctx.moveTo(x-r*.23,y+r*1.02);ctx.lineTo(x-r*.33,y+r*1.43);ctx.moveTo(x+r*.23,y+r*1.02);ctx.lineTo(x+r*.33,y+r*1.43);ctx.stroke();
    if(explorer){ctx.beginPath();ctx.moveTo(x-r*.58,y-r*.86);ctx.lineTo(x+r*.58,y-r*.86);ctx.moveTo(x-r*.36,y-r*.86);ctx.quadraticCurveTo(x,y-r*1.37,x+r*.36,y-r*.86);ctx.stroke()}
    if(artist){ctx.beginPath();ctx.ellipse(x+r*.78,y+r*.5,r*.3,r*.22,-.35,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.moveTo(x+r*.67,y+r*.46);ctx.lineTo(x+r*1.1,y+r*.13);ctx.stroke()}
    if(gardener){ctx.beginPath();ctx.moveTo(x+r*.78,y+r*.85);ctx.lineTo(x+r*.78,y+r*.1);ctx.moveTo(x+r*.78,y+r*.5);ctx.quadraticCurveTo(x+r*.25,y+r*.25,x+r*.35,y+r*.08);ctx.moveTo(x+r*.78,y+r*.35);ctx.quadraticCurveTo(x+r*1.23,y+r*.15,x+r*1.1,y-r*.02);ctx.stroke()}
    if(scientist){ctx.beginPath();ctx.rect(x-r*.4,y-r*.61,r*.32,r*.23);ctx.rect(x+r*.08,y-r*.61,r*.32,r*.23);ctx.moveTo(x-r*.08,y-r*.48);ctx.lineTo(x+r*.08,y-r*.48);ctx.moveTo(x,y+r*.12);ctx.lineTo(x,y+r*1.02);ctx.stroke()}
    ctx.restore();return;
  }
  ctx.globalAlpha=.96;ctx.lineWidth=r*.065;const woman=element==='doodle-woman'||element==='character-artist',man=element==='doodle-man'||element==='character-explorer',plant=element==='doodle-plant',smile=element==='doodle-smile';
  if(plant){ctx.beginPath();ctx.moveTo(x,y+r*.85);ctx.quadraticCurveTo(x-r*.2,y,x,y-r*.7);ctx.stroke();for(const side of [-1,1]){ctx.beginPath();ctx.ellipse(x+side*r*.33,y-r*.14,r*.38,r*.19,side*.6,0,Math.PI*2);ctx.stroke()}ctx.beginPath();ctx.moveTo(x-r*.45,y+r*.85);ctx.lineTo(x+r*.45,y+r*.85);ctx.lineTo(x+r*.3,y+r*1.15);ctx.lineTo(x-r*.3,y+r*1.15);ctx.closePath();ctx.stroke()}
  else {ctx.beginPath();ctx.arc(x,y-r*.4,r*.45,0,Math.PI*2);ctx.stroke();for(const dx of [-r*.16,r*.16]){ctx.beginPath();ctx.arc(x+dx,y-r*.44,r*.035,0,Math.PI*2);ctx.fill()}ctx.beginPath();ctx.arc(x,y-r*.35,r*.2,.15,Math.PI-.15);ctx.stroke();
   if(!smile){ctx.beginPath();ctx.moveTo(x,y+r*.07);ctx.lineTo(x,y+r*.95);ctx.moveTo(x,y+r*.24);ctx.lineTo(x-r*.58,y+r*.53);ctx.moveTo(x,y+r*.24);ctx.lineTo(x+r*.58,y+r*.53);ctx.moveTo(x,y+r*.95);ctx.lineTo(x-r*.43,y+r*1.4);ctx.moveTo(x,y+r*.95);ctx.lineTo(x+r*.43,y+r*1.4);ctx.stroke();
   if(woman){ctx.beginPath();ctx.moveTo(x-r*.5,y-r*.6);ctx.quadraticCurveTo(x,y-r*1.5,x+r*.5,y-r*.6);ctx.stroke();ctx.beginPath();ctx.moveTo(x-r*.38,y+r*.75);ctx.lineTo(x+r*.38,y+r*.75);ctx.lineTo(x+r*.55,y+r*1.12);ctx.lineTo(x-r*.55,y+r*1.12);ctx.closePath();ctx.stroke()}
   if(man){ctx.beginPath();ctx.moveTo(x-r*.45,y-r*.75);ctx.lineTo(x-r*.15,y-r*1.02);ctx.lineTo(x+r*.08,y-r*.78);ctx.lineTo(x+r*.38,y-r*1.02);ctx.stroke()}}
  }
 }
 ctx.restore();
}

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
  {id:'linen',label:'Warm linen',css:'#F3E9D7',type:'solid',colors:['#F3E9D7'],text:'#163F35',accent:'#0E4D4A'},
  {id:'obsidian',label:'Obsidian',css:'#192B27',type:'solid',colors:['#192B27'],text:'#FBF2DB',accent:'#D3B777'},
  {id:'porcelain',label:'Porcelain',css:'#F8F3E9',type:'solid',colors:['#F8F3E9'],text:'#193A33',accent:'#0E4D4A'},
  {id:'copper',label:'Burnished copper',css:'linear-gradient(135deg,#45251F,#843F2D)',type:'gradient',colors:['#45251F','#843F2D'],text:'#FFF3E0',accent:'#F6D495'},
  {id:'mineral',label:'Mineral green',css:'linear-gradient(145deg,#183C35,#365D4F)',type:'gradient',colors:['#183C35','#365D4F'],text:'#F7F4E9',accent:'#D8E89B'},
  {id:'midnight',label:'Midnight blue',css:'linear-gradient(145deg,#10282F,#244453)',type:'gradient',colors:['#10282F','#244453'],text:'#FFF9EF',accent:'#B8D8CE'},
  {id:'sandstone',label:'Sandstone',css:'#E4D2B6',type:'solid',colors:['#E4D2B6'],text:'#273D32',accent:'#426047'}
];
const textures=[
  {id:'none',label:'None'},
  {id:'contour',label:'Contour lines'},
  {id:'grid',label:'Fine grid'},
  {id:'dots',label:'Soft dots'},
  {id:'diagonal',label:'Diagonal weave'},
  {id:'grain',label:'Paper grain'},
  {id:'linen',label:'Linen weave'},
  {id:'ripple',label:'Water ripples'},
  {id:'etched',label:'Etched arcs'},
  {id:'halftone',label:'Print halftone'},
  {id:'speckle',label:'Stone flecks'},
  {id:'risograph',label:'Risograph ink'},
  {id:'washi',label:'Washi paper'},
  {id:'marble',label:'Marble veins'},
  {id:'foil',label:'Foil flecks'},
  {id:'topography',label:'Topographic relief'},
  {id:'letterpress',label:'Letterpress'},
  {id:'fiber',label:'Cotton fibre'},
  {id:'blueprint',label:'Blueprint lines'}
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
 {id:'blank',label:'Blank canvas',palette:'paper',texture:'none',graphic:'none',graphicLayout:'Smart fit',typeface:'Modern sans'},
 {id:'editorial',label:'Editorial',palette:'canopy',texture:'none',graphic:'community-climate-circle',graphicLayout:'Bottom scene',typeface:'Editorial serif'},
 {id:'split',label:'Split scene',palette:'paper',texture:'none',graphic:'solar-engineer',graphicLayout:'Right scene',typeface:'Bold sans'},
 {id:'spotlight',label:'Spotlight',palette:'canopyGlow',texture:'grid',graphic:'coastal-mangrove-planting',graphicLayout:'Hero scene',typeface:'Modern sans'},
 {id:'statement',label:'Statement',palette:'lime',texture:'dots',graphic:'youth-climate-action',graphicLayout:'Watermark',typeface:'Bold sans'},
 {id:'framed',label:'Field notes',palette:'paper',texture:'grain',graphic:'watershed-field-research',graphicLayout:'Bottom scene',typeface:'Editorial serif'},
 {id:'coastal',label:'Coastal futures',palette:'canopyGlow',texture:'contour',graphic:'coastal-mangrove-resilience',graphicLayout:'Hero scene',typeface:'Editorial serif'},
 {id:'energy',label:'Energy transition',palette:'night',texture:'etched',graphic:'renewable-energy-landscape',graphicLayout:'Right scene',typeface:'Architectural'},
 {id:'water',label:'Water stories',palette:'canopy',texture:'ripple',graphic:'rainwater-terraces',graphicLayout:'Bottom scene',typeface:'Fashion italic'},
 {id:'justice',label:'Climate justice',palette:'forest',texture:'halftone',graphic:'inclusive-climate-planning',graphicLayout:'Watermark',typeface:'Bold sans'},
 {id:'cities',label:'Future cities',palette:'canopy',texture:'grid',graphic:'green-city-mobility',graphicLayout:'Right scene',typeface:'Mono editorial'},
 {id:'nature',label:'Nature journal',palette:'paper',texture:'linen',graphic:'mangrove-biodiversity',graphicLayout:'Hero scene',typeface:'Classic book'},
 {id:'voices',label:'Community voices',palette:'canopyGlow',texture:'speckle',graphic:'community-adaptation-learning',graphicLayout:'Bottom scene',typeface:'Humanist'},
 {id:'atelier',label:'Atelier',palette:'paper',texture:'letterpress',graphic:'inclusive-climate-planning',graphicLayout:'Right scene',typeface:'Fashion italic'},
 {id:'archive',label:'Climate archive',palette:'paper',texture:'washi',graphic:'watershed-field-research',graphicLayout:'Watermark',typeface:'Classic book'},
 {id:'riso',label:'Riso collective',palette:'lime',texture:'risograph',graphic:'youth-climate-action',graphicLayout:'Bottom scene',typeface:'Bold sans'},
 {id:'gallery',label:'Gallery edition',palette:'night',texture:'foil',graphic:'mangrove-biodiversity',graphicLayout:'Hero scene',typeface:'Editorial serif'},
 {id:'blueprint',label:'Tomorrow lab',palette:'night',texture:'blueprint',graphic:'solar-engineer',graphicLayout:'Right scene',typeface:'Mono editorial'},
 {id:'field',label:'Field journal',palette:'paper',texture:'fiber',graphic:'community-climate-planning',graphicLayout:'Bottom scene',typeface:'Humanist'},
 {id:'terra',label:'Terra forms',palette:'canopy',texture:'topography',graphic:'coastal-mangrove-resilience',graphicLayout:'Hero scene',typeface:'Architectural'},
 {id:'marble',label:'Mineral editorial',palette:'paper',texture:'marble',graphic:'rainwater-terraces',graphicLayout:'Watermark',typeface:'Editorial serif'}
];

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
  if(type==='linen'){ctx.globalAlpha=.065;for(let x=0;x<w;x+=Math.max(3,w/270)){ctx.fillRect(x,0,1,h)}for(let y=0;y<h;y+=Math.max(3,h/220)){ctx.fillRect(0,y,w,1)}}
  if(type==='ripple'){ctx.globalAlpha=.13;for(let i=0;i<17;i++){ctx.beginPath();for(let x=0;x<=w;x+=w/90){const y=h*.16+i*h*.055+Math.sin(x/w*Math.PI*3+i*.32)*h*.025;x===0?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke()}}
  if(type==='etched'){for(let i=0;i<14;i++){ctx.beginPath();ctx.arc(w*.91,h*.32,Math.min(w,h)*(.08+i*.04),Math.PI*.45,Math.PI*1.65);ctx.stroke()}}
  if(type==='halftone'){for(let y=0;y<h;y+=h/46)for(let x=0;x<w;x+=w/46){ctx.beginPath();ctx.arc(x,y,Math.max(.6,Math.min(w,h)*.0022*(.25+x/w)),0,Math.PI*2);ctx.fill()}}
  if(type==='speckle'){let seed=19;for(let i=0;i<4200;i++){seed=(seed*16807)%2147483647;const x=seed/2147483647*w;seed=(seed*16807)%2147483647;const y=seed/2147483647*h;ctx.globalAlpha=.03+(i%5)*.016;ctx.fillRect(x,y,1+(i%3),1+(i%2))}}
  if(type==='risograph'){for(let y=0;y<h;y+=h/65)for(let x=0;x<w;x+=w/65){const d=(Math.sin(x*.021+y*.017)+1)*.5;ctx.globalAlpha=.045+d*.13;ctx.beginPath();ctx.arc(x,y,Math.max(1,w*.0018)*(1+d),0,Math.PI*2);ctx.fill()}}
  if(type==='washi'||type==='fiber'){let seed=73;for(let i=0;i<1900;i++){seed=seed*16807%2147483647;const x=seed/2147483647*w;seed=seed*16807%2147483647;const y=seed/2147483647*h;ctx.globalAlpha=type==='washi'?.07:.045;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(i%3+1)*w*.003,y+(i%5-2)*h*.0015);ctx.stroke()}}
  if(type==='marble'){ctx.globalAlpha=.13;for(let i=0;i<15;i++){ctx.beginPath();for(let j=0;j<=60;j++){const y=j*h/60,x=w*(i/16)+Math.sin(j*.24+i)*w*.045+Math.sin(j*.07+i*2)*w*.03;j?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}}
  if(type==='foil'){let seed=41;for(let i=0;i<600;i++){seed=seed*16807%2147483647;const x=seed/2147483647*w;seed=seed*16807%2147483647;const y=seed/2147483647*h;ctx.globalAlpha=.09+(i%4)*.035;ctx.fillRect(x,y,1+i%4,1+i%3)}}
  if(type==='topography'){ctx.globalAlpha=.16;for(let i=0;i<22;i++){ctx.beginPath();ctx.ellipse(w*.7,h*.52,w*(.06+i*.025),h*(.045+i*.021),-.2,0,Math.PI*2);ctx.stroke()}}
  if(type==='letterpress'){ctx.globalAlpha=.11;for(let i=0;i<9;i++)ctx.strokeRect(w*.035+i*w*.002,h*.035+i*h*.002,w*.93-i*w*.004,h*.93-i*h*.004)}
  if(type==='blueprint'){ctx.globalAlpha=.1;for(let x=0;x<w;x+=w/30){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke()}for(let y=0;y<h;y+=h/30){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke()}}
  ctx.restore();
}
const imageCache=new Map();
function loadImage(src){
  if(!imageCache.has(src))imageCache.set(src,new Promise(resolve=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>{imageCache.delete(src);resolve(null)};img.src=src}));
  return imageCache.get(src);
}
function templateFrame(ctx,w,h,u,pad,palette,id){
  ctx.save();ctx.strokeStyle=palette.accent;ctx.fillStyle=palette.accent;ctx.lineWidth=u*.003;
  const rule=(x,y,x2,y2)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke()};
  if(id==='energy'){
    ctx.globalAlpha=.13;ctx.beginPath();ctx.moveTo(w*.58,0);ctx.lineTo(w,0);ctx.lineTo(w,h);ctx.lineTo(w*.45,h);ctx.closePath();ctx.fill();
    ctx.globalAlpha=.8;ctx.fillRect(pad,h*.075,u*.09,u*.008);rule(w*.52,h*.14,w*.52,h*.79);
  }else if(id==='water'){
    ctx.globalAlpha=.6;rule(pad,h*.075,w-pad,h*.075);rule(pad,h*.79,w-pad,h*.79);
    ctx.globalAlpha=.10;ctx.beginPath();ctx.ellipse(w*.50,h*.58,w*.43,h*.22,0,0,Math.PI*2);ctx.fill();
  }else if(id==='justice'){
    ctx.globalAlpha=.11;ctx.fillRect(w*.64,0,w*.36,h);
    ctx.globalAlpha=.85;ctx.fillRect(pad-u*.028,h*.155,u*.006,h*.42);
    rule(pad,h*.075,w-pad,h*.075);rule(pad,h*.78,w-pad,h*.78);
  }else if(id==='cities'){
    ctx.globalAlpha=.6;const x=w*.54,y=h*.22,tw=w*.41,th=h*.48;ctx.strokeRect(x,y,tw,th);
    ctx.globalAlpha=.10;for(let i=1;i<5;i++){ctx.fillRect(x+i*tw/5,y,u*.001,th);ctx.fillRect(x,y+i*th/5,tw,u*.001)}
    ctx.globalAlpha=.85;rule(pad,h*.075,w-pad,h*.075);
  }else if(id==='nature'){
    ctx.globalAlpha=.65;ctx.strokeRect(u*.034,u*.034,w-u*.068,h-u*.068);
    ctx.globalAlpha=.10;ctx.beginPath();ctx.ellipse(w*.50,h*.56,w*.39,h*.23,0,0,Math.PI*2);ctx.fill();
    ctx.globalAlpha=.7;rule(pad,h*.79,w-pad,h*.79);
  }else if(id==='voices'){
    ctx.globalAlpha=.13;ctx.beginPath();ctx.moveTo(0,h*.46);ctx.bezierCurveTo(w*.36,h*.36,w*.67,h*.61,w,h*.40);ctx.lineTo(w,h*.79);ctx.lineTo(0,h*.79);ctx.closePath();ctx.fill();
    ctx.globalAlpha=.75;ctx.fillRect(pad,h*.075,u*.12,u*.008);rule(pad,h*.79,w-pad,h*.79);
  }else if(id==='atelier'){ctx.globalAlpha=.65;rule(pad,h*.08,w-pad,h*.08);rule(pad,h*.76,w-pad,h*.76);ctx.globalAlpha=.13;ctx.fillRect(w*.57,h*.1,w*.36,h*.64)}
  else if(id==='archive'){ctx.globalAlpha=.75;ctx.strokeRect(pad*.65,pad*.65,w-pad*1.3,h-pad*1.3);ctx.globalAlpha=.12;ctx.fillRect(w*.09,h*.63,w*.82,h*.11)}
  else if(id==='riso'){ctx.globalAlpha=.18;ctx.beginPath();ctx.arc(w*.76,h*.48,u*.37,0,Math.PI*2);ctx.fill();ctx.globalAlpha=.7;ctx.fillRect(pad,h*.08,u*.17,u*.014)}
  else if(id==='gallery'){ctx.globalAlpha=.75;rule(pad,h*.1,w-pad,h*.1);rule(pad,h*.78,w-pad,h*.78);ctx.globalAlpha=.12;ctx.strokeRect(w*.38,h*.3,w*.53,h*.4)}
  else if(id==='blueprint'){ctx.globalAlpha=.65;ctx.strokeRect(w*.53,h*.2,w*.38,h*.51);ctx.globalAlpha=.8;rule(pad,h*.1,w-pad,h*.1)}
  else if(id==='field'){ctx.globalAlpha=.8;ctx.fillRect(pad,h*.08,u*.11,u*.01);ctx.globalAlpha=.16;ctx.fillRect(w*.04,h*.72,w*.92,h*.04)}
  else if(id==='terra'){ctx.globalAlpha=.14;for(let i=0;i<6;i++){ctx.beginPath();ctx.ellipse(w*.72,h*.54,w*(.1+i*.06),h*(.09+i*.04),-.2,0,Math.PI*2);ctx.stroke()}ctx.globalAlpha=.7;rule(pad,h*.78,w-pad,h*.78)}
  else if(id==='marble'){ctx.globalAlpha=.65;rule(pad,h*.08,w-pad,h*.08);ctx.globalAlpha=.13;ctx.beginPath();ctx.ellipse(w*.65,h*.5,w*.32,h*.26,.35,0,Math.PI*2);ctx.fill()}
  else if(id==='coastal'){
    ctx.globalAlpha=.16;ctx.beginPath();ctx.ellipse(w*.58,h*.58,w*.40,h*.22,-.12,0,Math.PI*2);ctx.fill();
    ctx.globalAlpha=.65;rule(pad,h*.075,w-pad,h*.075);
  }
  ctx.restore();
}
function CharacterIcon({kind}){return <svg width="44" height="48" viewBox="0 0 44 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{kind.startsWith('character-')?<><circle cx="22" cy="13" r="8"/><path d="M19 12h.1M25 12h.1M19 17q3 3 6 0M16 24h12l3 15H13zM16 39l-2 7M28 39l2 7M16 27L8 36M28 27l8 9"/>{kind==='character-explorer'?<path d="M11 7h22M15 7Q22 -2 29 7"/>:kind==='character-artist'?<path d="M34 31q8 0 5 8M35 28l6-8"/>:kind==='character-gardener'?<path d="M37 40V18M37 29q-12-10-12-15M37 24q9-12 8-16"/>:<path d="M13 11h7v5h-7zM24 11h7v5h-7zM20 13h4M22 24v14"/>}</>:kind==='doodle-plant'?<><path d="M22 40V14M22 28Q5 25 8 13Q20 14 22 28M22 23Q39 20 36 9Q24 10 22 23M13 41H31L29 46H15Z"/></>:<><circle cx="22" cy="14" r="9"/><path d="M19 13h.1M25 13h.1M19 17q3 4 6 0"/>{kind!=='doodle-smile'&&<><path d="M22 23v13M22 27L9 34M22 27l13 7M22 36l-9 10M22 36l9 10"/>{(kind==='doodle-woman'||kind==='character-artist')?<path d="M13 12Q22 -4 31 12M17 35l-4 8h18l-4-8"/>:(kind==='doodle-man'||kind==='character-explorer')?<path d="M14 10l5-6 5 4 6-5"/>:null}</>}</>}</svg>}
function TemplateThumbnail({template,sample}){
  const ref=useRef(null);
  useEffect(()=>{
    let active=true;
    renderCampaign({...sample,...template,template:template.id,format:'Square post'},.24).then(c=>{
      if(active&&ref.current){ref.current.width=c.width;ref.current.height=c.height;ref.current.getContext('2d').drawImage(c,0,0)}
    }).catch(()=>{});
    return()=>{active=false};
  },[template,sample]);
  return <canvas ref={ref} width={288} height={288} aria-hidden="true"/>;
}
function StyleCarousel({label,items,selected,onChoose,kind}){
  const track=useRef(null);
  const [edges,setEdges]=useState({start:true,end:false});
  const sync=()=>{const el=track.current;if(!el)return;setEdges({start:el.scrollLeft<=2,end:el.scrollLeft+el.clientWidth>=el.scrollWidth-2})};
  const reveal=()=>{
    const el=track.current;if(!el||!el.clientWidth)return;
    const active=el.querySelector('[aria-pressed="true"]');if(!active)return;
    const a=active.getBoundingClientRect(),r=el.getBoundingClientRect();
    if(a.left<r.left||a.right>r.right)el.scrollTo({left:el.scrollLeft+(a.left-r.left)-(r.width-a.width)/2,behavior:'auto'});
  };
  useEffect(()=>{const el=track.current;if(!el)return;const ro=new ResizeObserver(()=>{reveal();sync()});ro.observe(el);reveal();sync();return()=>ro.disconnect()},[]);
  useEffect(()=>{reveal();sync()},[selected]);
  const scroll=direction=>{const el=track.current;if(!el)return;const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;el.scrollBy({left:direction*Math.max(96,el.clientWidth*.8),behavior:reduced?'auto':'smooth'})};
  return <div className="cc-choice-block cc-styleCarousel"><div className="cc-styleCarouselHead"><span>{label}</span></div>
    <div className={'cc-styleRail cc-'+kind+'-grid'} ref={track} role="group" aria-label={label+' carousel'} tabIndex={0} onScroll={sync}>
      {items.map(item=><button type="button" key={item.id} className={selected===item.id?'active':''} aria-pressed={selected===item.id} onClick={()=>onChoose(item.id)}>{kind==='palette'?<i style={{background:item.css}} aria-hidden="true"/>:<i className={'cc-texture-swatch texture-'+item.id} aria-hidden="true"/>}<b>{item.label}</b></button>)}
    </div>
  </div>;
}

function ArtworkCarousel({query,selected,onChoose}){
  const track=useRef(null);
  const list=canvasGraphics.filter(g=>g.label.toLowerCase().includes(query.trim().toLowerCase()));
  const scroll=direction=>track.current?.scrollBy({left:direction*Math.max(130,track.current.clientWidth*.82),behavior:'smooth'});
  useEffect(()=>{if(track.current)track.current.scrollLeft=0},[query]);
  return <><div className="cc-artNav"><span>{list.length} available</span></div>
    <div className="cc-graphic-grid" ref={track} aria-label="Campaign artwork carousel" tabIndex={0}>{list.map(g=><button type="button" key={g.id} className={selected===g.id?'active':''} aria-pressed={selected===g.id} onClick={()=>onChoose(g.id)}>{g.src?<img src={g.src} alt="" loading="lazy"/>:<span className="cc-no-graphic"><ImageOff size={28}/></span>}<b>{g.label}</b></button>)}</div>
    {!list.length&&<p role="status">No matching artwork.</p>}</>;
}

async function renderCampaign(form,scale=1){
    const [w,h]=sizes[form.format]||sizes['Square post'],c=document.createElement('canvas');
    c.width=Math.round(w*scale);c.height=Math.round(h*scale);const ctx=c.getContext('2d');ctx.scale(scale,scale);
    const u=Math.min(w,h),pad=u*.075;
    const palette=palettes.find(p=>p.id===form.palette)||palettes[0];
    const selectedGraphic=canvasGraphics.find(g=>g.id===form.graphic)||canvasGraphics[0];
    const template=templates.find(t=>t.id===form.template)||templates[0];
    const pos=(key,x,y)=>({x:form.positions?.[key]?.x??x,y:form.positions?.[key]?.y??y});
    const suggestion=(toneTemplates[form.tone]||toneTemplates[tones[0]])();
    fillBackground(ctx,w,h,palette);drawTexture(ctx,w,h,form.texture,palette.text);

    const art=selectedGraphic?.src?await loadImage(selectedGraphic.src):null;
    const layout=form.graphicLayout==='Smart fit'?(template.graphicLayout):form.graphicLayout;
    const right=layout==='Right scene',hero=layout==='Hero scene',bottom=layout==='Bottom scene',watermark=layout==='Watermark',split=right&&!!art;
    // Accent graphic geometry supports, rather than competes with, the message.
    ctx.save();ctx.fillStyle=palette.accent;
    if(template.id==='editorial'){ctx.fillRect(pad,pad,u*.1,u*.007);ctx.globalAlpha=.12;ctx.beginPath();ctx.arc(w*.87,h*.74,u*.31,0,Math.PI*2);ctx.fill()}
    if(template.id==='split'){ctx.globalAlpha=.13;ctx.fillRect(w*.56,0,w*.44,h)}
    if(template.id==='spotlight'){ctx.globalAlpha=.12;ctx.beginPath();ctx.arc(w*.63,h*.48,u*.39,0,Math.PI*2);ctx.fill();ctx.strokeStyle=palette.accent;ctx.lineWidth=u*.006;ctx.stroke()}
    if(template.id==='statement'){ctx.globalAlpha=.16;ctx.beginPath();ctx.arc(w*.82,h*.2,u*.24,0,Math.PI*2);ctx.fill()}
    if(template.id==='framed'){ctx.globalAlpha=.65;ctx.strokeStyle=palette.accent;ctx.lineWidth=u*.003;ctx.strokeRect(u*.036,u*.036,w-u*.072,h-u*.072)}
    ctx.restore();
    templateFrame(ctx,w,h,u,pad,palette,template.id);
    if(art&&!form.hidden?.image){
      ctx.save();const imagePosition=pos('image',.5,.5);ctx.translate((imagePosition.x-.5)*w,(imagePosition.y-.5)*h);
      const native=layout===template.graphicLayout;
      if(native&&template.id==='energy')drawGraphicContain(ctx,art,w*.53,h*.15,w*.45,h*.66,1);
      else if(native&&template.id==='water')drawGraphicContain(ctx,art,w*.04,h*.40,w*.92,h*.37,1);
      else if(native&&template.id==='justice')drawGraphicContain(ctx,art,w*.40,h*.18,w*.57,h*.58,.33);
      else if(native&&template.id==='cities')drawGraphicContain(ctx,art,w*.55,h*.23,w*.39,h*.46,1);
      else if(native&&template.id==='nature')drawGraphicContain(ctx,art,w*.13,h*.39,w*.74,h*.39,1);
      else if(native&&template.id==='voices')drawGraphicContain(ctx,art,w*.02,h*.40,w*.96,h*.38,1);
      else if(watermark)drawGraphicContain(ctx,art,w*.1,h*.17,w*.8,h*.63,.16);
      else if(split)drawGraphicContain(ctx,art,w*.49,h*.17,w*.50,h*.63,1);
      else if(hero)drawGraphicContain(ctx,art,pad,h*.40,w-pad*2,h*.38,.98);
      else if(bottom)drawGraphicContain(ctx,art,pad,h*.40,w-pad*2,h*.38,1);
      else drawResponsiveGraphic(ctx,art,w,h,form.format,layout);
      ctx.restore();
    }
    if(Array.isArray(form.elements))form.elements.forEach(item=>drawDesignElement(ctx,item.type,w,h,palette,item));
    else drawDesignElement(ctx,form.element,w,h,palette);

    const font=fontStyles[form.typeface]||fontStyles['Modern sans'],msg=(form.message||(template.id==='blank'?'':suggestion)).slice(0,MESSAGE_LIMIT);
    const centered=!split&&['water','nature'].includes(template.id);
    const textW=split?w*.43-pad*.35:template.id==='justice'&&watermark?w*.68:w-pad*2;
    const bodyFont=Math.min(u*(['nature','water','justice'].includes(template.id)?.086:.076),textW*.16);
    ctx.textBaseline='top';ctx.textAlign='left';
    ctx.fillStyle=palette.accent;ctx.font='700 '+Math.round(u*.023)+'px Arial';if(!form.hidden?.cause&&form.message)wrap(ctx,form.cause.toUpperCase(),pos('cause',pad/w,.09).x*w,pos('cause',pad/w,.09).y*h,textW,u*.032,2);
    ctx.fillStyle=palette.text;
    const maxMsgHeight=split?h*.39:h*.23;
    let fs=Math.round(bodyFont);const words=msg.split(/\s+/);let lines=[];
    function lineFit(){ctx.font=(font.style?font.style+' ':'')+font.weight+' '+fs+'px '+font.family;let line='';const res=[];for(const word of words){const next=line?line+' '+word:word;if(line&&ctx.measureText(next).width>textW){res.push(line);line=word}else line=next}if(line)res.push(line);return res}
    do{lines=lineFit();if(lines.length*fs*1.12<=maxMsgHeight&&lines.every(line=>ctx.measureText(line).width<=textW))break;fs-=2}while(fs>u*.028);
    lines=lineFit();ctx.textAlign=centered?'center':'left';if(!form.hidden?.message)lines.forEach((line,i)=>ctx.fillText(line,pos('message',centered?.5:pad/w,.16).x*w,pos('message',centered?.5:pad/w,.16).y*h+i*fs*1.12,textW));ctx.textAlign='left';
    const footerY=split?h*.65:h*.82;
    ctx.fillStyle=palette.text;ctx.globalAlpha=.86;ctx.font='500 '+Math.round(u*.024)+'px Arial';if(!form.hidden?.audience&&form.message)wrap(ctx,'For '+form.audience,pos('audience',pad/w,footerY/h).x*w,pos('audience',pad/w,footerY/h).y*h,textW,u*.032,2);ctx.globalAlpha=1;
    const btnText=form.actionTarget;let btnFont=Math.round(u*.022);ctx.font='700 '+btnFont+'px Arial';const maxBtnW=split?textW:w-pad*2;
    while(ctx.measureText(btnText).width+u*.06>maxBtnW&&btnFont>u*.013){btnFont--;ctx.font='700 '+btnFont+'px Arial'}
    const btnW=Math.min(maxBtnW,ctx.measureText(btnText).width+u*.06),btnH=u*.055,btnY=Math.min(h*.89,footerY+u*.079);
    if(!form.hidden?.action&&form.message){ctx.fillStyle=palette.accent;roundRectPath(ctx,pos('action',pad/w,btnY/h).x*w,pos('action',pad/w,btnY/h).y*h,btnW,btnH,form.buttonShape==='Pill'?btnH/2:u*.008);ctx.fill();ctx.fillStyle=['lime','paper','gold','linen','porcelain','sandstone'].includes(palette.id)?'#FFFFFF':'#162C26';ctx.textBaseline='middle';ctx.fillText(btnText,pos('action',pad/w,btnY/h).x*w+u*.03,pos('action',pad/w,btnY/h).y*h+btnH/2,btnW-u*.06)}
    const logo=await loadImage('/assets/canopy/auth/canopy-logo-white.png');ctx.globalAlpha=.83;
    const logoW=Math.min(w*.15,u*.15);if(logo&&!['lime','paper','gold','linen','porcelain','sandstone'].includes(palette.id)){const lh=logoW*logo.naturalHeight/logo.naturalWidth;ctx.drawImage(logo,w-pad-logoW,h-u*.034-lh,logoW,lh)}else{ctx.fillStyle=palette.text;ctx.font='700 '+Math.round(u*.014)+'px Arial';ctx.textAlign='right';ctx.textBaseline='bottom';ctx.fillText('CANOPY / WOMATE',w-pad,h-u*.035,u*.25)}ctx.globalAlpha=1;
    return c;
}

export default function CanopyCanvas({viewer,cohortKey,tester=false}){
  const initial={template:'blank',typeface:'Modern sans',cause:causes[0],audience:audiences[0],actionTarget:actions[0],tone:tones[0],format:formats[0],palette:'paper',texture:'none',buttonShape:'Pill',graphic:'none',graphicLayout:'Smart fit',element:'none',elements:[],positions:{},hidden:{},message:''};
  const draftKey=cohortKey&&viewer?.user?.id&&!tester?'womate:canvas:'+viewer.user.id+':'+cohortKey:null;
  const[form,setRawForm]=useState(()=>{if(!draftKey)return initial;try{const saved=JSON.parse(localStorage.getItem(draftKey)||sessionStorage.getItem(draftKey)||'null');if(!saved)return initial;return Object.fromEntries(Object.entries(initial).map(([k,v])=>[k,k==='elements'?(Array.isArray(saved[k])?saved[k].filter(item=>item&&typeof item.type==='string'&&Number.isFinite(item.x)&&Number.isFinite(item.y)).slice(0,30):v):(k==='positions'||k==='hidden')?(saved[k]&&typeof saved[k]==='object'?saved[k]:v):typeof saved[k]==='string'?saved[k]:v]))}catch{return initial}});
  useEffect(()=>{if(draftKey)try{localStorage.setItem(draftKey,JSON.stringify(form))}catch{}},[draftKey,form]);const[note,setNote]=useState('');const [exporting,setExporting]=useState(false);const lastSuggested=useRef('');
  const [history,setHistory]=useState({past:[],future:[]});
  const current=useRef(form);current.current=form;
  const setForm=next=>{const prev=current.current;const value=typeof next==='function'?next(prev):next;if(JSON.stringify(prev)===JSON.stringify(value))return;current.current=value;setHistory(h=>({past:[...h.past.slice(-49),prev],future:[]}));setRawForm(value)};
  const undo=()=>{if(!history.past.length)return;const prev=history.past.at(-1);setHistory({past:history.past.slice(0,-1),future:[current.current,...history.future]});current.current=prev;setRawForm(prev)};
  const redo=()=>{if(!history.future.length)return;const next=history.future[0];setHistory({past:[...history.past,current.current],future:history.future.slice(1)});current.current=next;setRawForm(next)};
  const [zoom,setZoom]=useState(100);
  const [exportType,setExportType]=useState('png');
  const dims=useMemo(()=>sizes[form.format]||sizes['Square post'],[form.format]);
  const suggestion=useMemo(()=>(toneTemplates[form.tone]||toneTemplates[tones[0]])(),[form.tone]);
  const update=(k,v)=>setForm(f=>({...f,[k]:v}));
  const choose=(k,v)=>setForm(f=>{const next={...f,[k]:v};const nextSuggestion=(toneTemplates[next.tone]||toneTemplates[tones[0]])();if(!f.message||f.message===lastSuggested.current){next.message=nextSuggestion;lastSuggested.current=nextSuggestion}return next});
  const useSuggestion=()=>{lastSuggested.current=suggestion;update('message',suggestion)};

  const previewRef=useRef(null),renderSequence=useRef(0),dragRef=useRef(null);const [graphicQuery,setGraphicQuery]=useState('');
  const sample=useMemo(()=>({cause:'Climate resilience',audience:'Community leaders',actionTarget:'Take one climate action today.',tone:tones[0],message:'A better climate future starts here.',buttonShape:'Pill'}),[]);
  const boardRef=useRef(null);
  const [fitWidth,setFitWidth]=useState(320);
  useEffect(()=>{
    const board=boardRef.current;if(!board)return;
    const resize=()=>{const available=Math.max(1,board.clientWidth-32);const height=Math.min(window.innerHeight*.64,680);setFitWidth(Math.max(1,Math.min(available,height*dims[0]/dims[1])))};
    resize();const observer=new ResizeObserver(resize);observer.observe(board);window.addEventListener('resize',resize);
    return()=>{observer.disconnect();window.removeEventListener('resize',resize)};
  },[dims]);
  const addElement=id=>{if(id==='none'){setForm(f=>({...f,elements:[],element:'none'}));return}setForm(f=>({...f,elements:[...(f.elements||[]).slice(-29),{id:Date.now()+Math.random(),type:id,x:.76,y:.69}],element:id}))};
  const [selection,setSelection]=useState(null);
  const removeSelected=()=>{if(!selection)return;setForm(f=>selection.kind==='element'?({...f,elements:(f.elements||[]).filter(item=>item.id!==selection.id)}):selection.id==='image'?({...f,graphic:'none',hidden:{...f.hidden,image:true}}):({...f,hidden:{...f.hidden,[selection.id]:true}}));setSelection(null)};
  const canvasPoint=e=>{const canvas=previewRef.current;if(!canvas)return null;const rect=canvas.getBoundingClientRect();return {x:Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width)),y:Math.max(0,Math.min(1,(e.clientY-rect.top)/rect.height))}};
  const startDrag=e=>{const point=canvasPoint(e);if(!point)return;const items=form.elements||[];let index=-1;for(let i=items.length-1;i>=0;i--)if(Math.hypot((items[i].x-point.x)*dims[0],(items[i].y-point.y)*dims[1])<Math.min(...dims)*.19){index=i;break}
    const layout=form.graphicLayout;const split=layout==='Right scene';const footerY=split?.65:.82;
    const anchors=[['action',.075,Math.min(.89,footerY+.079),.45,.09],['audience',.075,footerY,.7,.06],['message',split?.075:.075,.16,split?.45:.85,.32],['cause',.075,.09,.65,.07],['image',.5,.5,.85,.7]];
    const selected=index>=0?{kind:'element',id:items[index].id,x:items[index].x,y:items[index].y}:anchors.map(([id,x,y,w,h])=>{const p=form.positions?.[id]||{x,y};return {kind:'position',id,x:p.x,y:p.y,w,h}}).find(a=>{if(a.id==='image'&&(form.graphic==='none'||form.hidden?.image))return false;if(form.hidden?.[a.id])return false;if(form.template==='blank'&&!form.message&&['logo','action','audience','message','cause'].includes(a.id))return false;return a.id==='image'?(Math.abs(point.x-a.x)<a.w*.5&&Math.abs(point.y-a.y)<a.h*.5):(point.x>=a.x-.04&&point.x<=a.x+a.w&&point.y>=a.y-.04&&point.y<=a.y+a.h)});
    if(!selected){setSelection(null);return}setSelection({kind:selected.kind,id:selected.id,x:selected.x,y:selected.y});dragRef.current={...selected,dx:selected.x-point.x,dy:selected.y-point.y,before:current.current};e.currentTarget.setPointerCapture(e.pointerId);e.preventDefault()};
  const moveDrag=e=>{if(!dragRef.current)return;const point=canvasPoint(e);if(!point)return;const {id,dx,dy,kind}=dragRef.current;const x=Math.max(.02,Math.min(.98,point.x+dx)),y=Math.max(.02,Math.min(.98,point.y+dy));setRawForm(f=>{const next=kind==='element'?{...f,elements:(f.elements||[]).map(item=>item.id===id?{...item,x,y}:item)}:{...f,positions:{...(f.positions||{}),[id]:{x,y}}};current.current=next;return next})};
  const stopDrag=()=>{const drag=dragRef.current;dragRef.current=null;if(drag)setSelection(sel=>sel&&sel.id===drag.id?{...sel,x:drag.kind==='element'?(current.current.elements||[]).find(e=>e.id===drag.id)?.x??sel.x:current.current.positions?.[drag.id]?.x??sel.x,y:drag.kind==='element'?(current.current.elements||[]).find(e=>e.id===drag.id)?.y??sel.y:current.current.positions?.[drag.id]?.y??sel.y}:sel);if(drag&&JSON.stringify(drag.before)!==JSON.stringify(current.current))setHistory(h=>({past:[...h.past.slice(-49),drag.before],future:[]}))};
  const applyTemplate=t=>setForm(f=>({...f,template:t.id,palette:t.palette,texture:t.texture,graphic:t.graphic,graphicLayout:t.graphicLayout,typeface:t.typeface,positions:{},hidden:{}}));
  useEffect(()=>{const seq=++renderSequence.current;renderCampaign(form).then(c=>{if(seq!==renderSequence.current||!previewRef.current)return;const dest=previewRef.current;dest.width=c.width;dest.height=c.height;dest.getContext('2d').drawImage(c,0,0)}).catch(()=>{if(seq===renderSequence.current)setNote('Preview could not be rendered.')});return()=>{renderSequence.current++}},[form]);
  const makeBlob=async()=>{const c=await renderCampaign(form);return new Promise(resolve=>c.toBlob(resolve,exportType==='jpeg'?'image/jpeg':'image/png',.94))};
  async function download(){
    if(exporting)return;setExporting(true);setNote('Preparing your graphic...');try{const blob=await makeBlob();if(!blob)throw new Error('The graphic could not be prepared.');const href=URL.createObjectURL(blob),a=document.createElement('a');a.href=href;a.download=`canopycanvas-${form.cause.toLowerCase().replace(/[^a-z0-9]+/g,'-')}.${exportType==='jpeg'?'jpg':'png'}`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),1200);setNote('Graphic downloaded. Share its Drive link in your assignment.')}catch(e){setNote(e?.message||'Unable to download the graphic. Try again.')}finally{setExporting(false)}
  }

  return <section className="cc-page"><div className="cc-head"><h1>Canvas</h1><button type="button" className="cc-download cc-topDownload" disabled={exporting} onClick={download}><Download size={16}/>{exporting?"Preparing...":"Download "+exportType.toUpperCase()}</button></div>
    <div className="cc-studioToolbar"><div className="cc-studioSettings"><label>Export format<select value={exportType} onChange={e=>setExportType(e.target.value)}><option value="png">PNG</option><option value="jpeg">JPEG</option></select></label><label>Preview zoom<select value={zoom} onChange={e=>setZoom(Number(e.target.value))}>{[50,75,100,125,150].map(n=><option key={n} value={n}>{n}%</option>)}</select></label></div><div className="cc-canvas-actions"><button className="cc-reset" disabled={!history.past.length} onClick={undo}>Undo</button><button className="cc-reset" disabled={!history.future.length} onClick={redo}>Redo</button><span>{draftKey?'Draft saved on this device':'Session preview'}</span></div></div><div className="cc-grid cc-grid-upgraded"><div className="cc-form">
      <div className="cc-templatePicker"><h2>Design</h2><div className="cc-templateGrid">{templates.map(t=><button key={t.id} type="button" aria-pressed={form.template===t.id} onClick={()=>applyTemplate(t)}><span className="cc-templateThumb"><TemplateThumbnail template={t} sample={sample}/></span><b>{t.label}</b></button>)}</div></div><details className="cc-options cc-copy-choice"><summary>Message &amp; audience</summary><div className="cc-options-body">
        <label>Cause<select value={form.cause} onChange={e=>choose('cause',e.target.value)}>{causes.map(x=><option key={x}>{x}</option>)}</select></label>
        <div className="cc-two"><label>Audience<select value={form.audience} onChange={e=>choose('audience',e.target.value)}>{audiences.map(x=><option key={x}>{x}</option>)}</select></label><label>Action<select value={form.actionTarget} onChange={e=>choose('actionTarget',e.target.value)}>{actions.map(x=><option key={x}>{x}</option>)}</select></label></div>
        <label>Message<textarea rows="4" value={form.message} maxLength={MESSAGE_LIMIT} onChange={e=>update('message',e.target.value.slice(0,MESSAGE_LIMIT))} placeholder={suggestion}/><div className="cc-message-meta"><span className="cc-message-helper"><Sparkles size={14}/> {suggestion}</span><b>{form.message.length}/{MESSAGE_LIMIT}</b></div><button type="button" className="cc-use-suggestion" onClick={useSuggestion}>Use suggestion</button></label>
        <label>Format<select value={form.format} onChange={e=>update('format',e.target.value)}>{formats.map(x=><option key={x}>{x}</option>)}</select></label>
      </div></details>
      <details className="cc-options"><summary>Tone</summary><div className="cc-options-body"><label>Writing tone<select value={form.tone} onChange={e=>choose('tone',e.target.value)}>{tones.map(x=><option key={x}>{x}</option>)}</select></label></div></details>
      <details className="cc-options"><summary>Visual style</summary><div className="cc-options-body">
        <label>Typeface<select value={form.typeface} onChange={e=>update('typeface',e.target.value)}>{typefaces.map(x=><option key={x}>{x}</option>)}</select></label><label>Button shape<select value={form.buttonShape} onChange={e=>update('buttonShape',e.target.value)}>{buttonShapes.map(x=><option key={x}>{x}</option>)}</select></label>
        <StyleCarousel label="Background" items={palettes} selected={form.palette} onChoose={id=>update('palette',id)} kind="palette"/>
        <StyleCarousel label="Texture" items={textures} selected={form.texture} onChoose={id=>update('texture',id)} kind="texture"/>
      </div></details>
      <details className="cc-options cc-character-choice"><summary>Characters</summary><div className="cc-options-body"><div className="cc-elementGrid cc-characterGrid" role="group" aria-label="Characters">{characters.map(([id,label])=><button key={id} type="button" aria-label={'Add '+label} onClick={()=>addElement(id)}><span className="cc-elementIcon" aria-hidden="true"><CharacterIcon kind={id}/></span></button>)}</div></div></details>
      <details className="cc-options cc-elements-choice"><summary>Elements</summary><div className="cc-options-body"><div className="cc-elementGrid" role="group" aria-label="Design elements">{designElements.map(([id,label,symbol])=><button key={id} type="button" aria-label={'Add '+label} onClick={()=>addElement(id)}><span className="cc-elementIcon" aria-hidden="true">{symbol}</span><b>{label}</b></button>)}</div></div></details>
      <details className="cc-options cc-graphic-choice"><summary>Artwork</summary><div className="cc-options-body">
        <input className="cc-artSearch" type="search" aria-label="Search campaign graphics" placeholder="Search artwork" value={graphicQuery} onChange={e=>setGraphicQuery(e.target.value)}/><ArtworkCarousel query={graphicQuery} selected={form.graphic} onChoose={id=>update('graphic',id)}/>
        {form.graphic!=='none'&&<label className="cc-graphic-layout">Placement<select value={form.graphicLayout} onChange={e=>update('graphicLayout',e.target.value)}>{graphicLayouts.map(x=><option key={x}>{x}</option>)}</select></label>}
      </div></details>
      <div className="cc-canvas-actions"><button type="button" className="cc-reset" onClick={()=>{setForm({...initial});setNote('');lastSuggested.current=''}}><RefreshCw size={15}/> Reset design</button>{note&&<p className="cc-note" role="status">{note}</p>}</div>
    </div>
      <div className="cc-livePreview"><div className="cc-previewToolbar"><span>Preview</span><span>{dims[0]} x {dims[1]} px</span></div><div className="cc-artboard" ref={boardRef} tabIndex={0} aria-label="Scrollable artwork preview"><div className="cc-artboard-space" style={{width:fitWidth*zoom/100}}><canvas ref={previewRef} width={dims[0]} height={dims[1]} onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={stopDrag} onPointerCancel={stopDrag} role="img" aria-label="Campaign graphic preview; drag elements to reposition" style={{aspectRatio:dims[0]+' / '+dims[1]}}/>{selection&&<button type="button" className="cc-layerRemove" style={{left:(selection.x*100)+'%',top:(selection.y*100)+'%'}} aria-label="Remove selected item" title="Remove selected item" onClick={removeSelected}>×</button>}</div></div></div>
    </div>
  </section>
}
