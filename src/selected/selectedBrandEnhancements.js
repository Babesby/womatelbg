import './selectedBrandEnhancements.css';

// Captions reflect the verified cohort, never the unverified user input.
const SHARE={
 'she-leads-2026':{
   programme:'She Leads Climate Mentorship Programme — Cohort 2, 2026',
   community:'an inspiring community of emerging women climate leaders across Africa',
   hashtags:'#WOMATE #SheLeads #SheLeads2026 #WomenInClimate #ClimateLeadership #WomenLeadingClimateAction #AfricanWomenInClimate #ClimateAction #InclusiveClimateAction'
 },
 'she-leads-climate-c3-2027':{
   programme:'She Leads Climate Mentorship Programme — Africa Cohort 3, 2027',
   community:'a growing community of emerging women climate leaders across Africa',
   hashtags:'#WOMATE #SheLeads #SheLeads2027 #SheLeadsAfrica #WomenInClimate #ClimateLeadership #AfricanWomenInClimate #ClimateAction #WomenLeadingClimateAction'
 },
 'she-leads-asia-c1-2027':{
   programme:'She Leads Climate Mentorship Programme — Asia Cohort 1, 2027',
   community:'a community of emerging women climate leaders across Asia',
   hashtags:'#WOMATE #SheLeads #SheLeads2027 #SheLeadsAsia #WomenInClimate #ClimateLeadership #AsianWomenInClimate #ClimateAction #WomenLeadingClimateAction'
 }
};
let currentSelection=null;
window.addEventListener('womate:selected-verified',event=>{currentSelection=event.detail?.verified?event.detail:null});
function selectedShare(){return SHARE[currentSelection?.programmeSlug]||null}
function caption(){
 const cohort=selectedShare();
 if(!cohort)return "Your WOMATE selection is worth celebrating. Verify your personal selection code above to see a suggested caption tailored to your cohort.";
 return `I’m excited to have been selected for the ${cohort.programme} by WOMATE. I look forward to learning, connecting and taking climate action alongside ${cohort.community}.`;
}
function hashtags(){
 return selectedShare()?.hashtags||'#WOMATE #SheLeads #SheLeads2027 #WomenInClimate #ClimateLeadership #ClimateAction';
}
function copy(value,button){
 if(!navigator.clipboard?.writeText)return;
 navigator.clipboard.writeText(value).then(()=>{const old=button.textContent;button.textContent='Copied';setTimeout(()=>button.textContent=old,1600)}).catch(()=>{button.textContent='Select and copy the text above';});
}
function mount(){
 if(document.querySelector('.selected-share-kit'))return;
 const host=document.querySelector('main')||document.body;
 const box=document.createElement('details');box.className='selected-share-kit';box.hidden=true;
 box.innerHTML=`<summary>Share caption &amp; hashtags</summary><div class="selected-caption-text"></div><div class="selected-share-actions"><button type="button" class="selected-copy-caption">Copy caption</button></div><div class="selected-hashtags"></div><div class="selected-share-actions"><button type="button" class="selected-copy-tags">Copy hashtags</button></div>`;
 host.appendChild(box);
 const ct=box.querySelector('.selected-caption-text'),ht=box.querySelector('.selected-hashtags');
 const update=()=>{box.hidden=!selectedShare();if(box.hidden)box.open=false;ct.textContent=caption();ht.textContent=hashtags()};
 update();
 box.querySelector('.selected-copy-caption').onclick=e=>copy(caption(),e.currentTarget);
 box.querySelector('.selected-copy-tags').onclick=e=>copy(hashtags(),e.currentTarget);
 window.addEventListener('womate:selected-verified',event=>{
   currentSelection=event.detail?.verified?event.detail:null;
   update();
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(mount,250));else setTimeout(mount,250);

