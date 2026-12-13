import React,{
 useState,
 useEffect,
 useRef
} from 'react';

import {
 ArrowLeft,
 ArrowRight,
 Maximize2,
 Minimize2,
 ExternalLink,
 BookOpen,
 RefreshCw
} from 'lucide-react';

import './PublicationFlipbook.css';

// WOMATE 08.6I2B
// Load PDF.js and its worker only when needed.

let pdfEnginePromise=null;

function getPdfEngine(){

 if(!pdfEnginePromise){

  pdfEnginePromise=Promise.all([

   import('pdfjs-dist/build/pdf.mjs'),

   import('pdfjs-dist/build/pdf.worker.min.mjs?url')

  ]).then(([engine,worker])=>{

   engine.GlobalWorkerOptions.workerSrc=worker.default;

   return engine;

  }).catch(error=>{

   pdfEnginePromise=null;

   throw error;

  });

 }

 return pdfEnginePromise;

}

function safeLink(value){

 try{

  const url=new URL(String(value||''));

  if(!['http:','https:'].includes(url.protocol))return '';

  if(url.username||url.password)return '';

  return url.href;

 }catch{

  return '';

 }

}

function PdfSheet({pdf,page,large=false}){

 const canvas=useRef(null);

 const container=useRef(null);

 const [width,setWidth]=useState(0);

 const [renderError,setRenderError]=useState(false);

 useEffect(()=>{

  const element=container.current;

  if(!element)return;

  const measure=()=>{

   const next=Math.round(
    element.getBoundingClientRect().width
   );

   if(next>0)setWidth(next);

  };

  measure();

  if(typeof ResizeObserver==='function'){

   const observer=new ResizeObserver(measure);

   observer.observe(element);

   return()=>observer.disconnect();

  }

  window.addEventListener('resize',measure);

  return()=>window.removeEventListener(
   'resize',
   measure
  );

 },[]);

 useEffect(()=>{

  let active=true;

  let task;

  const element=canvas.current;

  if(!pdf||!page||!element||!width)return;

  setRenderError(false);

  const render=async()=>{

   try{

    const original=await pdf.getPage(page);

    if(!active)return;

    const natural=original.getViewport({
     scale:1
    });

    const pixelRatio=Math.min(
     window.devicePixelRatio||1,
     large?1.75:1.5
    );

    const targetWidth=Math.min(
     large?1400:1100,
     width*pixelRatio
    );

    let scale=Math.min(
     2.2,
     targetWidth/natural.width
    );

    // Limit individual canvas memory use.

    const maxPixels=2000000;

    const proposedPixels=
     natural.width*natural.height*scale*scale;

    if(proposedPixels>maxPixels){

     scale*=Math.sqrt(
      maxPixels/proposedPixels
     );

    }

    const viewport=original.getViewport({
     scale
    });

    if(!active)return;

    element.width=Math.max(
     1,
     Math.round(viewport.width)
    );

    element.height=Math.max(
     1,
     Math.round(viewport.height)
    );

    const context=element.getContext('2d',{
     alpha:false
    });

    if(!context){

     throw new Error(
      'PDF canvas is unavailable'
     );

    }

    task=original.render({
     canvasContext:context,
     viewport
    });

    await task.promise;

   }catch(error){

    if(active&&
       error?.name!=='RenderingCancelledException'){

     setRenderError(true);

    }

   }

  };

  render();

  return()=>{

   active=false;

   try{

    task?.cancel();

   }catch{}

  };

 },[pdf,page,width,large]);

 return <div
  ref={container}
  className="wflipPdfSheet"
 >

  {pdf&&page<=pdf.numPages?

   <>

    <canvas
     ref={canvas}
     aria-label={'Original PDF page '+page}
    />

    {renderError&&

     <p className="wflipPageError"
      role="status">

      This page could not be rendered.
      Open the original document to read it.

     </p>

    }

   </>

   :<div
     className="wflipBlank"
     aria-hidden="true"
    >

     <span>WOMATE</span>

    </div>

  }

 </div>;

}

export default function PublicationFlipbook({
 publication,
 embed,
 source,
 compact=false
}){

 const [pdf,setPdf]=useState(null);

 const [error,setError]=useState('');

 const [spread,setSpread]=useState(0);

 const [focus,setFocus]=useState(false);

 const [single,setSingle]=useState(false);

 const [activated,setActivated]=useState(!compact);

 const [retry,setRetry]=useState(0);

 const [embedOpen,setEmbedOpen]=useState(false);

 const readerRef=useRef(null);

 const focusButtonRef=useRef(null);

 const previousSingle=useRef(false);

 const originalLink=safeLink(source);

 const embedLink=safeLink(embed);

 // Publication library previews load only
 // when they approach the visible viewport.

 useEffect(()=>{

  if(!compact||activated)return;

  const element=readerRef.current;

  if(!element)return;

  if(typeof IntersectionObserver!=='function'){

   // Older browsers keep the manual load option.

   return;

  }

  const observer=new IntersectionObserver(
   entries=>{

    if(entries.some(entry=>entry.isIntersecting)){

     setActivated(true);

     observer.disconnect();

    }

   },
   {
    rootMargin:'120px 0px',
    threshold:0.01
   }
  );

  observer.observe(element);

  return()=>observer.disconnect();

 },[compact,activated]);

 // Start the PDF document only after activation.

 useEffect(()=>{

  let mounted=true;

  let loading=null;

  setPdf(null);

  setError('');

  setSpread(0);

  setEmbedOpen(false);

  if(!activated)return;

  const open=async()=>{

   try{

    const engine=await getPdfEngine();

    if(!mounted)return;

    const url='/api/publication-pdf?id='+
     encodeURIComponent(publication.id);

    loading=engine.getDocument({

     url,

     withCredentials:false,

     // Retain standard streaming and range loading.

     disableRange:false,

     disableStream:false

    });

    const document=await loading.promise;

    if(mounted){

     setPdf(document);

    }

   }catch(error){

    if(mounted){

     setError(
      'The original PDF cannot load in the flipbook right now.'
     );

    }

   }

  };

  open();

  return()=>{

   mounted=false;

   if(loading){

    Promise.resolve(
     loading.destroy()
    ).catch(()=>{});

   }

  };

 },[publication.id,activated,retry]);

 // Preserve the current page when switching
 // between single-page and desktop spread mode.

 useEffect(()=>{

  const media=window.matchMedia(
   '(max-width: 700px)'
  );

  const update=()=>{

   const next=media.matches;

   if(next!==previousSingle.current){

    setSpread(current=>
     next
      ?current*2
      :Math.floor(current/2)
    );

    previousSingle.current=next;

   }

   setSingle(next);

  };

  update();

  if(media.addEventListener){

   media.addEventListener('change',update);

   return()=>media.removeEventListener(
    'change',
    update
   );

  }

  media.addListener(update);

  return()=>media.removeListener(update);

 },[]);

 const count=pdf?.numPages||0;

 const maxSpread=single
  ?Math.max(0,count-1)
  :Math.max(0,Math.ceil(count/2)-1);

 const index=Math.min(spread,maxSpread);

 const left=single
  ?index+1
  :index*2+1;

 const right=left+1;

 const go=number=>setSpread(
  Math.max(0,Math.min(maxSpread,number))
 );

 const leaveFocus=()=>{

  setFocus(false);

  focusButtonRef.current?.focus();

 };

 useEffect(()=>{

  if(!focus)return;

  const handler=event=>{

   if(event.key==='Escape'){

    event.preventDefault();

    leaveFocus();

    return;

   }

   if(
    ['INPUT','TEXTAREA','SELECT'].includes(
     event.target?.tagName
    )||event.target?.isContentEditable
   )return;

   if(event.key==='ArrowRight'){

    event.preventDefault();

    go(index+1);

   }

   if(event.key==='ArrowLeft'){

    event.preventDefault();

    go(index-1);

   }

  };

  document.addEventListener('keydown',handler);

  return()=>document.removeEventListener(
   'keydown',
   handler
  );

 },[focus,index,maxSpread]);

 return <section
  ref={readerRef}
  className={
   'wflip wflipPdf '+
   (compact?'wflipCompact ':'')+
   (focus?'wflipFocus':'')
  }
  aria-label={
   'Original PDF flipbook: '+publication.title
  }
 >

  {!compact&&

   <div className="wflipTop">

    <div>

     <span className="wflipEyebrow">

      WOMATE · ORIGINAL DOCUMENT

     </span>

     <h2>Read the publication.</h2>

     <p>

      Original pages, illustrations,
      tables and typography.

     </p>

    </div>

    <div className="wflipTools">

     <button
      ref={focusButtonRef}
      type="button"
      onClick={()=>
       focus?leaveFocus():setFocus(true)
      }
      aria-label={
       focus
        ?'Exit focus mode'
        :'Open focus mode'
      }
     >

      {focus
       ?<Minimize2 size={18}/>
       :<Maximize2 size={18}/>}

     </button>

    </div>

   </div>

  }

  {!activated?

   <div className="wflipDeferred">

    <BookOpen size={30}
     strokeWidth={1.3}
     aria-hidden="true"
    />

    <span>Original publication</span>

    <button
     type="button"
     onClick={()=>setActivated(true)}
    >

     Load preview

    </button>

   </div>

   :pdf?

    <>

     <div className="wflipStage">

      <button
       type="button"
       className="wflipArrow"
       disabled={index===0}
       onClick={()=>go(index-1)}
       aria-label="Previous PDF pages"
      >

       <ArrowLeft size={22}/>

      </button>

      <div
       className="wflipBook wflipPdfBook"
       key={index+'-'+single}
      >

       <PdfSheet
        pdf={pdf}
        page={left}
        large={single||focus}
       />

       {!single&&

        <PdfSheet
         pdf={pdf}
         page={right}
         large={focus}
        />

       }

      </div>

      <button
       type="button"
       className="wflipArrow"
       disabled={index===maxSpread}
       onClick={()=>go(index+1)}
       aria-label="Next PDF pages"
      >

       <ArrowRight size={22}/>

      </button>

     </div>

     <div className="wflipBottom">

      <span aria-live="polite">

       {single
        ?'Page '+left
        :'Pages '+left+
          (right<=count?'–'+right:'')}

       {' of '+count}

      </span>

      <div className="wflipDots">

       {Array.from(
        {length:Math.min(maxSpread+1,20)},
        (_,position)=>

         <button
          type="button"
          key={position}
          className={
           index===position?'current':''
          }
          aria-current={
           index===position?'page':undefined
          }
          onClick={()=>go(position)}
          aria-label={
           'Go to page group '+(position+1)
          }
         />

       )}

      </div>

      <span>Original PDF edition</span>

     </div>

    </>

    :<div className="wflipLoading">

     <p role="status">

      {error||
       'Preparing the original PDF pages…'}

     </p>

     {error&&

      <div className="wflipRecovery">

       <button
        type="button"
        onClick={()=>setRetry(value=>value+1)}
       >

        <RefreshCw size={15}/>

        Retry PDF

       </button>

       {embedLink&&!embedOpen&&

        <button
         type="button"
         onClick={()=>setEmbedOpen(true)}
        >

         Open embedded reader

        </button>

       }

       {originalLink&&

        <a
         href={originalLink}
         target="_blank"
         rel="noopener noreferrer"
        >

         Open original

         <ExternalLink size={14}/>

        </a>

       }

      </div>

     }

     {error&&embedOpen&&embedLink&&

      <iframe
       src={embedLink}
       title={
        'Embedded original document: '+
        publication.title
       }
       loading="lazy"
       referrerPolicy="strict-origin-when-cross-origin"
      />

     }

    </div>

  }

  {!compact&&originalLink&&

   <a
    className="wflipSource"
    href={originalLink}
    target="_blank"
    rel="noopener noreferrer"
   >

    Open original PDF

    <ExternalLink size={14}/>

   </a>

  }

 </section>;

}
