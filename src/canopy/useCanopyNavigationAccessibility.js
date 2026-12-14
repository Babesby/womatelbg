import {useEffect,useRef,useState} from 'react';

const MOBILE_QUERY='(max-width: 980px)';

const FOCUSABLE=[
 'a[href]',
 'button:not([disabled])',
 'input:not([disabled])',
 'select:not([disabled])',
 'textarea:not([disabled])',
 'summary',
 '[tabindex]:not([tabindex="-1"])'
].join(',');

function visibleElements(container){

 if(!container)return [];

 return Array.from(
  container.querySelectorAll(FOCUSABLE)
 ).filter(element=>{

  if(element.closest('[inert]'))return false;

  if(element.closest('[aria-hidden="true"]'))return false;

  if(!element.getClientRects().length)return false;

  const style=window.getComputedStyle(element);

  return style.visibility!=='hidden'&&
   style.display!=='none';

 });

}

export default function useCanopyNavigationAccessibility({
 open,
 setOpen,
 focusLesson
}){

 const [mobile,setMobile]=useState(()=>
  typeof window!=='undefined'&&
  window.matchMedia(MOBILE_QUERY).matches
 );

 const trigger=useRef(null);

 const drawerMode=mobile||focusLesson;

 const modalOpen=drawerMode&&open;

 useEffect(()=>{

  const query=window.matchMedia(MOBILE_QUERY);

  const update=()=>setMobile(query.matches);

  update();

  if(query.addEventListener){

   query.addEventListener('change',update);

   return()=>query.removeEventListener(
    'change',update
   );

  }

  query.addListener(update);

  return()=>query.removeListener(update);

 },[]);

 useEffect(()=>{

  if(!modalOpen)return;

  const drawer=document.getElementById(
   'canopy-navigation-drawer'
  );

  const main=document.getElementById(
   'canopy-main-content'
  );

  const rail=document.querySelector(
   '.clf-rail'
  );

  if(!drawer)return;

  const previousFocus=document.activeElement;

  trigger.current=previousFocus;

  const previousOverflow=
   document.body.style.overflow;

  const mainWasInert=
   main?.hasAttribute('inert');

  const railWasInert=
   rail?.hasAttribute('inert');

  document.body.style.overflow='hidden';

  const frame=window.requestAnimationFrame(()=>{

   const elements=visibleElements(drawer);

   const first=elements[0]||drawer;

   first.focus({preventScroll:true});

   main?.setAttribute('inert','');

   rail?.setAttribute('inert','');

  });

  const onKeyDown=event=>{

   if(event.key==='Escape'){

    event.preventDefault();

    event.stopPropagation();

    setOpen(false);

    return;

   }

   if(event.key!=='Tab')return;

   const elements=visibleElements(drawer);

   if(!elements.length){

    event.preventDefault();

    drawer.focus({preventScroll:true});

    return;

   }

   const first=elements[0];

   const last=elements[elements.length-1];

   const active=document.activeElement;

   if(!drawer.contains(active)){

    event.preventDefault();

    (event.shiftKey?last:first).focus();

    return;

   }

   if(event.shiftKey&&active===first){

    event.preventDefault();

    last.focus();

   }else if(!event.shiftKey&&active===last){

    event.preventDefault();

    first.focus();

   }

  };

  document.addEventListener(
   'keydown',
   onKeyDown,
   true
  );

  return()=>{

   window.cancelAnimationFrame(frame);

   document.removeEventListener(
    'keydown',
    onKeyDown,
    true
   );

   document.body.style.overflow=
    previousOverflow;

   if(!mainWasInert){

    main?.removeAttribute('inert');

   }

   if(!railWasInert){

    rail?.removeAttribute('inert');

   }

   const previous=trigger.current;

   if(previous?.isConnected&&
      previous.getClientRects().length){

    previous.focus({preventScroll:true});

   }

   trigger.current=null;

  };

 },[modalOpen,setOpen]);

 return {
  drawerMode,
  modalOpen
 };

}
