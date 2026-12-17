import React from 'react';
import {Check,Award} from 'lucide-react';

const confetti=Array.from(
 {length:20},
 (_,index)=>({
  left:5+(index*37)%90,
  top:6+(index*23)%85,
  rotation:(index*47)%360,
  delay:index*35,
  color:[
   '#d6b56e',
   '#cbf36b',
   '#83c6b0'
  ][index%3]
 })
);

export default function AsiaAssessmentCelebration({
 score,
 allModules=false,
 preview=false,
 celebrationUrl=null
}){

 if(!allModules&&
    (!Number.isFinite(Number(score))||
     Number(score)<80||
     Number(score)>100))return null;

 return <section
  className={
   'c27-assessmentCelebration'+
   (allModules?' c27-celebrationAll':'')+
   (celebrationUrl?' c27-celebrationWithMedia':'')
  }
  aria-label={
   allModules
    ?'All five module assessments passed'
    :'Module assessment passed'
  }>

  <div className="c27-celebrationConfetti"
   aria-hidden="true">

   {confetti.map((piece,index)=>

    <i key={index}
     style={{
      left:piece.left+'%',
      top:piece.top+'%',
      backgroundColor:piece.color,
      '--c27-confetti-rotation':piece.rotation+'deg',
      animationDelay:piece.delay+'ms'
     }}/>

   )}

  </div>

  <div className="c27-celebrationMedal"
   aria-hidden="true">

   <div className="c27-celebrationRing"/>

   <div className="c27-celebrationRing inner"/>

   <div className="c27-celebrationIcon">

    {allModules?

     <Award size={38} strokeWidth={1.5}/>

     :<Check size={38} strokeWidth={2}/>

    }

   </div>

  </div>

  <div className="c27-celebrationCopy">

   <small>SHE LEADS ASIA 2027</small>

   <h3>

    {allModules
     ?'Five modules. One remarkable journey.'
     :'Every step counts.'}

   </h3>

   <p>

    {allModules
     ?'Congratulations on passing all five module assessments.'
     :'Congratulations on passing your module assessment.'}

   </p>

   <strong className="c27-celebrationScore">

    {allModules?'5/5':Number(score)+'/100'}

   </strong>

   {allModules&&

    <p className="c27-celebrationDisclaimer">

     Your programme completion, graduation and
     certificate remain subject to WOMATE's
     full eligibility review.

    </p>

   }

   {preview&&

    <small className="c27-celebrationPreview">

     Tester preview

    </small>

   }

  </div>

  {celebrationUrl&&<div className="c27-celebrationMedia">
   <iframe loading="lazy" title="Celebrate your module result" src={celebrationUrl} allow="fullscreen" referrerPolicy="no-referrer"/>
  </div>}

 </section>;

}
