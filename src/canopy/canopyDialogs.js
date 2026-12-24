import './canopyDialogs.css';

// A single accessible, non-blocking confirmation at a time. Never override browser globals.
let active=false;
const destructive=/^(clear|remove|delete|withdraw|revoke|deactivate|discard|archive|unenrol|reject|close|hide)\b/i;
function openDialog(message,options={},isPrompt=false,initial=''){
 const cancelled=isPrompt?null:false;
 if(active||typeof document==='undefined'||!document.body)return Promise.resolve(cancelled);
 return new Promise(resolve=>{
  const dialog=document.createElement('dialog');
  if(typeof dialog.showModal!=='function'){resolve(cancelled);return;}
  active=true;
  const origin=document.activeElement, route=location.href;
  const tone=options.tone||(destructive.test(String(message))?'danger':'normal');
  const action=String(message).match(destructive)?.[0];
  const node=(tag,cls,value)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(value!=null)el.textContent=value;return el;};
  dialog.className='canopy-dialog';dialog.dataset.tone=tone;
  dialog.setAttribute('aria-labelledby','canopy-dialog-title');dialog.setAttribute('aria-describedby','canopy-dialog-message');
  const icon=node('span','canopy-dialog-icon',tone==='danger'?'!':isPrompt?'↗':'?');icon.setAttribute('aria-hidden','true');
  const title=node('h2','canopy-dialog-title',options.title||(isPrompt?'Additional information':action?action[0].toUpperCase()+action.slice(1)+'?':'Confirm action'));title.id='canopy-dialog-title';
  const body=node('p','canopy-dialog-message',message);body.id='canopy-dialog-message';
  const controls=node('div','canopy-dialog-actions');
  const cancel=node('button','canopy-dialog-cancel','Cancel');cancel.type='button';
  const accept=node('button','canopy-dialog-accept',options.confirmLabel||(isPrompt?'Continue':action?action[0].toUpperCase()+action.slice(1):'Confirm'));accept.type='button';
  let field;
  dialog.append(icon,title,body);
  if(isPrompt){field=node('input','canopy-dialog-input');field.type='text';field.value=initial??'';field.readOnly=Boolean(options.readOnly);field.setAttribute('aria-label',String(message));dialog.append(field);}
  controls.append(cancel,accept);dialog.append(controls);
  let settled=false;
  function finish(result){
   if(settled)return;settled=true;
   window.removeEventListener('popstate',abort);window.removeEventListener('womate:navigate',abort);window.removeEventListener('pagehide',abort);
   if(dialog.open)dialog.close();dialog.remove();active=false;
   if(origin?.isConnected&&typeof origin.focus==='function')origin.focus({preventScroll:true});
   resolve(location.href===route?result:cancelled);
  }
  function abort(){finish(cancelled);}
  cancel.addEventListener('click',abort);
  accept.addEventListener('click',()=>finish(isPrompt?field.value:true));
  dialog.addEventListener('cancel',event=>{event.preventDefault();abort();});
  dialog.addEventListener('close',abort);
  dialog.addEventListener('keydown',event=>{if(isPrompt&&event.key==='Enter'&&event.target===field){event.preventDefault();accept.click();}});
  window.addEventListener('popstate',abort);window.addEventListener('womate:navigate',abort);window.addEventListener('pagehide',abort);
  document.body.append(dialog);
  try{dialog.showModal();if(field){field.focus();if(options.readOnly)field.select();}else cancel.focus();}
  catch{abort();}
 });
}
export function confirmCanopy(message,options){return openDialog(message,options);}
export function promptCanopy(message,initial='',options){return openDialog(message,options,true,initial);}
