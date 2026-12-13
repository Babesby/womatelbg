import React,{useState} from 'react';
import './Canopy2027Learning.css';

export default function AsiaAssignmentReview({record,busy,onReview}){

 const [marks,setMarks]=useState({
  paragraph:'',
  practical:'',
  speaker:''
 });

 const [feedback,setFeedback]=useState('');

 const [checked,setChecked]=useState({
  paragraph:false,
  practical:false,
  speaker:false
 });

 const criteria=[
  {
   id:'paragraph',
   label:'Paragraph response',
   max:25,
   guidance:'Assess understanding, analysis, relevance and application of module concepts.'
  },
  {
   id:'practical',
   label:'Practical challenge',
   max:25,
   guidance:'Assess completion, practical application and the quality of supporting evidence.'
  },
  {
   id:'speaker',
   label:'Speaker challenge',
   max:50,
   guidance:'Assess the work against the published speaker challenge and its required evidence.'
  }
 ];

 const validMarks=criteria.every(c=>
  marks[c.id]!==''&&
  Number.isInteger(Number(marks[c.id]))&&
  Number(marks[c.id])>=0&&
  Number(marks[c.id])<=c.max
 );

 const total=criteria.reduce(
  (sum,c)=>sum+Number(marks[c.id]||0),0
 );

 const passed=validMarks&&total>=80;

 const validReview=
  validMarks&&
  criteria.every(c=>checked[c.id])&&
  feedback.trim().length>=20&&
  feedback.trim().length<=1200;

 const evidenceLink=value=>{

  try{

   const url=new URL(String(value||''));

   return url.protocol==='https:'&&
    !url.username&&
    !url.password
    ?url.href:'';

  }catch{

   return '';

  }

 };

 const submit=decision=>{

  if(busy||!validReview)return;

  if(decision==='approved'&&!passed)return;

  if(decision==='needs_revision'&&
     (passed||Number(record.attempt)>=3))return;

  if(decision==='rejected'&&passed)return;

  const labels={
   approved:'Approve',
   needs_revision:'Request revision of',
   rejected:'Reject'
  };

  if(!window.confirm(
   labels[decision]+' this assignment with a score of '+
   total+'/100? The decision will be recorded for this learner.'
  ))return;



  onReview(
   record.id,
   decision,
   {
    paragraph:Number(marks.paragraph),
    practical:Number(marks.practical),
    speaker:Number(marks.speaker)
   },
   feedback.trim()
  );

 };

 return <article className="c27-asiaReview">

  <header className="c27-reviewHeading">

   <div>

    <h4>{record.name}</h4>

    <small>
     Attempt {record.attempt} of 3
    </small>

   </div>

   <span>Awaiting review</span>

  </header>

  <section className="c27-reviewResponse">

   <h3>Submitted paragraph</h3>

   <p>
    {record.response||'No paragraph response available.'}
   </p>

  </section>

  <div className="c27-reviewEvidence">

   {[
    ['Practical evidence',record.evidence_url],
    ['Speaker challenge evidence',record.speaker_url]
   ].map(([label,url])=>

    <div key={label}>

     <strong>{label}</strong>

     {evidenceLink(url)?

      <a href={evidenceLink(url)}
       target="_blank"
       rel="noopener noreferrer">

       Open evidence

      </a>

      :<span>Valid evidence link unavailable</span>

     }

    </div>

   )}

  </div>

  <fieldset disabled={busy}
   className="c27-reviewRubric">

   <legend>Assessment marks</legend>

   {criteria.map(c=>

    <div key={c.id}
     className="c27-reviewCriterion">

     <div>

      <label htmlFor={record.id+'-'+c.id}>
       {c.label}
      </label>

      <p>{c.guidance}</p>

     </div>

     <div className="c27-reviewMark">

      <input
       id={record.id+'-'+c.id}
       type="number"
       min="0"
       max={c.max}
       step="1"
       value={marks[c.id]}
       onChange={event=>setMarks(previous=>({
        ...previous,
        [c.id]:event.target.value
       }))}
      />

      <span>/ {c.max}</span>

     </div>

     <label className="c27-reviewChecked">

      <input
       type="checkbox"
       checked={checked[c.id]}
       onChange={event=>setChecked(previous=>({
        ...previous,
        [c.id]:event.target.checked
       }))}
      />

      I have assessed this part.

     </label>

    </div>

   )}

   <div className="c27-reviewTotal">

    <div>

     <small>CALCULATED FINAL SCORE</small>

     <strong>
      {validMarks?total:'--'}/100
     </strong>

    </div>

    <span>

     {!validMarks
      ?'Complete all three marks'
      :passed
       ?'Pass threshold met'
       :'Below pass threshold'}

    </span>

   </div>

   <label>

    Constructive feedback

    <textarea
     rows={5}
     minLength={20}
     maxLength={1200}
     value={feedback}
     onChange={event=>setFeedback(event.target.value)}
     placeholder="Explain what the learner did well and what should be improved."
    />

   </label>

   <small>
    {feedback.trim().length}/1200 characters
    {' | '}
    Minimum 20 characters
   </small>

   {!passed&&Number(record.attempt)>=3&&

    <p role="status">
     This is the third attempt. No further standard
     revision attempts are available.
    </p>

   }

   <div className="c27-reviewActions">

    <button
     type="button"
     className="canopyPrimary"
     disabled={busy||!validReview||!passed}
     onClick={()=>submit('approved')}>

     Approve assignment

    </button>

    <button
     type="button"
     className="canopySecondary"
     disabled={
      busy||
      !validReview||
      passed||
      Number(record.attempt)>=3
     }
     onClick={()=>submit('needs_revision')}>

     Request revision

    </button>

    <button
     type="button"
     className="canopySecondary"
     disabled={busy||!validReview||passed}
     onClick={()=>submit('rejected')}>

     Reject

    </button>

   </div>

  </fieldset>

 </article>;

}
