import {useEffect,useRef} from 'react';

import {
 markCanopyCollaborationReadBounded
} from './canopyApi';

// WOMATE 08.6J3E2

function isVisible(element){

 if(
  !element||
  !element.isConnected||
  document.visibilityState!=='visible'||
  !document.hasFocus()
 ){

  return false;

 }

 if(
  element.closest('[inert]')||
  element.closest('[aria-hidden="true"]')
 ){

  return false;

 }

 const style=window.getComputedStyle(
  element
 );

 if(
  style.display==='none'||
  style.visibility==='hidden'
 ){

  return false;

 }

 const rect=element.getBoundingClientRect();

 return (

  rect.width>0&&

  rect.height>0&&

  rect.bottom>0&&

  rect.right>0&&

  rect.top<window.innerHeight&&

  rect.left<window.innerWidth

 );

}

function getLatestVisitor(messages){

 const visitors=Array.isArray(messages)

  ?messages.filter(
   message=>
    message?.id&&
    message.sender_kind==='visitor'&&
    Number.isFinite(
     Date.parse(message.created_at)
    )
  )

  :[];

 visitors.sort(

  (a,b)=>

   Date.parse(a.created_at)-
   Date.parse(b.created_at)

   ||String(a.id).localeCompare(
    String(b.id)
   )

 );

 return visitors.at(-1)||null;

}

export default function useCollaborationReadReceipts({

 enabled,

 requestId,

 thread,

 session,

 userId,

 viewport,

 mobilePane,

 refreshInbox

}){

 const receipts=useRef(new Map());

 const pending=useRef(new Set());

 const refreshRef=useRef(refreshInbox);

 refreshRef.current=refreshInbox;

 const scope=JSON.stringify([

  userId||'',

  session?.access_token||''

 ]);

 const currentScope=useRef(scope);

 currentScope.current=scope;

 useEffect(()=>{

  receipts.current.clear();

  pending.current.clear();

 },[scope]);

 useEffect(()=>{

  if(

   !enabled||

   !requestId||

   !thread||

   thread.id!==requestId||

   !userId||

   !session?.access_token

  ){

   return;

  }

  let alive=true;

  let firstFrame=0;

  let secondFrame=0;

  const acknowledge=async()=>{

   if(
    !alive||
    currentScope.current!==scope
   ){

    return;

   }

   const element=viewport.current;

   if(!isVisible(element))return;

   if(

    window.innerWidth<=1050&&

    mobilePane!=='chat'

   ){

    return;

   }

   const latest=getLatestVisitor(
    thread.messages
   );

   const messageId=latest?.id||null;

   if(messageId){

    const rendered=Array.from(

     element.querySelectorAll(
      '[data-collaboration-message-id]'
     )

    ).find(

     message=>

      message.getAttribute(
       'data-collaboration-message-id'
      )===String(messageId)

    );

    if(!isVisible(rendered))return;

    const outer=element.getBoundingClientRect();

    const inner=rendered.getBoundingClientRect();

    if(

     inner.bottom<=outer.top||

     inner.top>=outer.bottom

    ){

     return;

    }

   }

   const key=JSON.stringify([

    scope,

    requestId,

    messageId

   ]);

   if(

    receipts.current.has(key)||

    pending.current.has(key)

   ){

    return;

   }

   pending.current.add(key);

   try{

    const result=await
     markCanopyCollaborationReadBounded(

      session,

      requestId,

      messageId

     );

    if(

     result===true&&

     currentScope.current===scope

    ){

     receipts.current.set(
      key,
      true
     );

     if(receipts.current.size>300){

      receipts.current.delete(

       receipts.current.keys().next().value

      );

     }

     // Refresh actual server unread counts.

     if(alive){

      await refreshRef.current?.();

     }

    }

   }catch{

    // Preserve unread state on failure.
    // Never call the old unbounded RPC.

   }finally{

    pending.current.delete(key);

   }

  };

  const schedule=()=>{

   window.cancelAnimationFrame(
    firstFrame
   );

   window.cancelAnimationFrame(
    secondFrame
   );

   firstFrame=window.requestAnimationFrame(()=>{

    secondFrame=window.requestAnimationFrame(
     acknowledge
    );

   });

  };

  const element=viewport.current;

  schedule();

  element?.addEventListener(
   'scroll',
   schedule,
   {passive:true}
  );

  window.addEventListener(
   'focus',
   schedule
  );

  window.addEventListener(
   'resize',
   schedule
  );

  document.addEventListener(
   'visibilitychange',
   schedule
  );

  return()=>{

   alive=false;

   window.cancelAnimationFrame(
    firstFrame
   );

   window.cancelAnimationFrame(
    secondFrame
   );

   element?.removeEventListener(
    'scroll',
    schedule
   );

   window.removeEventListener(
    'focus',
    schedule
   );

   window.removeEventListener(
    'resize',
    schedule
   );

   document.removeEventListener(
    'visibilitychange',
    schedule
   );

  };

 },[

  enabled,

  requestId,

  thread,

  scope,

  userId,

  viewport,

  mobilePane

 ]);

}
