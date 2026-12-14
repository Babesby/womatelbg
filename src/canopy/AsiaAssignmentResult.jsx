import AsiaAssessmentCelebration from './AsiaAssessmentCelebration';
import React,{useState,useEffect} from 'react';

export default function AsiaAssignmentResult({
 submission,
 celebrationUrl,
 preview=false
}){

 const [motion,setMotion]=useState(false);
 useEffect(()=>{const media=window.matchMedia('(prefers-reduced-motion: reduce)');const update=()=>setMotion(!media.matches);update();media.addEventListener('change',update);return()=>media.removeEventListener('change',update)},[]);
 if(!submission||
    submission.score==null)return null;

 const score=Number(submission.score);

 const marks=[
  {
   label:'Paragraph response',
   value:submission.paragraph_mark,
   max:25
  },
  {
   label:'Practical challenge',
   value:submission.practical_mark,
   max:25
  },
  {
   label:'Speaker challenge',
   value:submission.speaker_mark,
   max:50
  }
 ];

 const hasMarks=marks.every(part=>
  part.value!=null&&
  Number.isInteger(Number(part.value))&&
  Number(part.value)>=0&&
  Number(part.value)<=part.max
 )&&marks.reduce(
  (total,part)=>total+Number(part.value),0
 )===score;

 const passed=
  ['approved','completed'].includes(submission.status)
  &&score>=80;

 const revision=[
  'needs_revision',
  'revision_required'
 ].includes(submission.status);

 const rejected=submission.status==='rejected';

 const feedback=String(
  submission.feedback||''
 ).replace(
  hasMarks
   ?/^Paragraph: \d+\/25 \| Practical: \d+\/25 \| Speaker challenge: \d+\/50\.\s*/
   :/$^/,
  ''
 ).replace(/^\[CANOPY_REVISION:[a-z,]+\]\s*/i,'').trim();

 return <section
  className="c27-asiaResult" role="region"
  aria-label="Assessment result breakdown">

  {passed&&

   <AsiaAssessmentCelebration
    score={score}
    preview={preview}
   />

  }

  {passed&&motion&&celebrationUrl&&<div className="ca-archive-celebration ca-result-gif"><iframe loading="lazy" title="Celebrate your module result" src={celebrationUrl} allow="fullscreen" referrerPolicy="no-referrer"/></div>}
  <div className="c27-asiaResultHeading">

   <div>

    <h3>

     {passed
      ?'Assessment breakdown'
      :revision
       ?'Revision requested'
       :rejected
        ?'Assignment not approved'
        :'Assessment result'}

    </h3>

    <small>

     Attempt {submission.attempt||1} of 3

     {preview?' | Tester preview':''}

    </small>

   </div>

   <div className="c27-asiaResultScore">

    {!passed&&<strong>{score}/100</strong>}

    <small>Pass mark: 80</small>

   </div>

  </div>

  {hasMarks?

   <div className="c27-asiaResultMarks">

    {marks.map(part=>

     <div key={part.label}
      className="c27-asiaResultPart">

      <div>

       <span>{part.label}{revision&&Array.isArray(submission.revision_parts)?(submission.revision_parts.includes(part.label.startsWith('Paragraph')?'paragraph':part.label.startsWith('Practical')?'practical':'speaker')?' · Revise':' · Retained'):''}</span>

       <strong>
        {part.value}/{part.max}
       </strong>

      </div>

      <div
       className="c27-asiaResultTrack"
       role="progressbar"
       aria-label={part.label}
       aria-valuemin={0}
       aria-valuemax={part.max}
       aria-valuenow={Number(part.value)}
      >

       <span style={{
        width:Number(part.value)/part.max*100+'%'
       }}/>

      </div>

     </div>

    )}

   </div>

   :<p className="c27-resultNote">

    Individual component marks are not available
    for this assessment record.

   </p>

  }

  <div className="c27-asiaResultFeedback">

   <h4>Reviewer feedback</h4>

   <p>

    {feedback||
     'No additional reviewer comments have been recorded.'}

   </p>

  </div>

  {revision&&

   <p className="c27-resultNote">

    Review the feedback before submitting again.

    {' '}

    {Math.max(0,3-Number(submission.attempt||0))}

    {' standard submission attempts remaining, subject to the published deadline.'}

   </p>

  }

  {passed&&

   <small className="c27-resultNote">

    Module assessment passed. Programme graduation
    remains subject to WOMATE's full eligibility review.

   </small>

  }

 </section>;

}
