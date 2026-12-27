import {useEffect} from 'react';

// Canopy-wide placement for manually rendered, inline operation feedback.
// Native dialogs, popovers, toast layers and system alerts are deliberately excluded.
export default function useCanopyInlineFeedback(){
 useEffect(()=>{
  if(typeof document==='undefined')return;
  const root=document.querySelector('.canopyShell, .canopyApp, #root')||document.body;
  let recent=null;
  const excluded='dialog,[role="dialog"],[role="alertdialog"],[popover],.toast,.Toastify,.sonner,.canopyToast,.canopyProfileToast,[data-sonner-toaster]';
  // Only opt-in operation feedback: never relocate arbitrary accessibility alerts or statuses.
  const feedbackSelector='[data-canopy-feedback],.canopyFormMsg,.ar-notice';
  const actionSelector='button:not([disabled]),input[type="submit"],input[type="button"]';
  const areaSelector='form,article,section,[role="region"],.canopyCard,.canopyPanel,.canopySection,.ar-section,.ar-disclosure';
  const placements=new Map();
  const actionFrom=(target)=>target?.closest?.(actionSelector);
  const remember=e=>{
   const button=actionFrom(e.target);
   if(!button||button.closest(excluded))return;
   const area=button.closest(areaSelector);
   if(!area||!root.contains(area))return;
   recent={button,area,time:Date.now()};
  };
  const rememberSubmit=e=>{
   const form=e.target;
   if(!form?.matches?.('form')||form.closest(excluded))return;
   const button=form.querySelector('button[type="submit"],input[type="submit"],button:not([type])');
   if(button)recent={button,area:form,time:Date.now()};
  };
  const eligible=node=>{
   if(!node.matches?.(feedbackSelector)||node.closest(excluded)||node.closest('[data-canopy-feedback-copy]'))return false;
   if(node.matches('.canopyLoading,[aria-live="polite"].canopyDeferredState'))return false;
   if(node.matches('[role="status"]')&&!node.matches('.canopyFormMsg,.ar-notice,[data-canopy-feedback]'))return false;
   if(node.closest('.canopyPageHead')&&node.textContent?.trim().startsWith('Loading '))return false;
   return Boolean(node.textContent?.trim());
  };
  const clear=original=>{
   const entry=placements.get(original);
   if(!entry)return;
   entry.copy.remove();
   if(entry.previousDisplay)original.style.setProperty('display',entry.previousDisplay.value,entry.previousDisplay.priority);
   else original.style.removeProperty('display');
   original.removeAttribute('data-canopy-feedback-relocated');
   placements.delete(original);
  };
  const move=node=>{
   if(!eligible(node)||!recent||Date.now()-recent.time>15000||!recent.button.isConnected)return;
   if(node.closest('form')&&node.closest('form')!==recent.button.closest('form'))return;
   // Do not duplicate interactive controls, links, or labels into a second DOM location.
   if(node.querySelector('button,input,select,textarea,a,[tabindex],label,[contenteditable]'))return;
   const nodeArea=node.closest(areaSelector);
   if(nodeArea&&nodeArea!==recent.area&&!nodeArea.contains(recent.area)&&!recent.area.contains(nodeArea))return;
   if(recent.area.contains(node)&&recent.button.compareDocumentPosition(node)&Node.DOCUMENT_POSITION_FOLLOWING)return;
   const text=node.textContent?.trim();
   if(!text||text.length>1000)return;
   const existing=placements.get(node);
   if(existing?.text===text&&existing.button===recent.button)return;
   clear(node);
   const copy=node.cloneNode(true);
   copy.removeAttribute('id');
   copy.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
   copy.querySelectorAll('[aria-labelledby],[aria-describedby],[for]').forEach(el=>{el.removeAttribute('aria-labelledby');el.removeAttribute('aria-describedby');el.removeAttribute('for')});
   copy.setAttribute('data-canopy-feedback-copy','');
   copy.setAttribute('aria-live',node.getAttribute('role')==='alert'?'assertive':'polite');
   copy.style.margin='8px 0';
   copy.style.maxWidth='100%';
   copy.style.overflowWrap='anywhere';
   recent.button.insertAdjacentElement('afterend',copy);
   const previousDisplay=node.style.getPropertyValue('display')?{value:node.style.getPropertyValue('display'),priority:node.style.getPropertyPriority('display')}:null;
   node.style.display='none';
   node.setAttribute('data-canopy-feedback-relocated','true');
   placements.set(node,{copy,text,button:recent.button,previousDisplay});
  };
  let running=false;
  const observer=new MutationObserver(mutations=>{
   if(running)return;
   running=true;
   try{
    for(const [node,entry] of placements){
     if(!node.isConnected||!entry.button.isConnected){clear(node);continue}
     if(node.textContent?.trim()!==entry.text){clear(node);move(node)}
    }
    for(const m of mutations){
     if(m.type==='characterData'){const p=m.target.parentElement?.closest(feedbackSelector);if(p)move(p);continue}
     for(const node of m.addedNodes){
      if(node.nodeType!==1||node.hasAttribute?.('data-canopy-feedback-copy'))continue;
      if(eligible(node))move(node);
      node.querySelectorAll?.(feedbackSelector).forEach(move);
     }
    }
   }finally{running=false}
  });
  document.addEventListener('click',remember,true);
  document.addEventListener('submit',rememberSubmit,true);
  observer.observe(root,{childList:true,subtree:true,characterData:true});
  return()=>{observer.disconnect();document.removeEventListener('click',remember,true);document.removeEventListener('submit',rememberSubmit,true);for(const node of [...placements.keys()])clear(node)};
 },[]);
}
