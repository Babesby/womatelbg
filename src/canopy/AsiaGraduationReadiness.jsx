import React from 'react';

import {
 BookOpen,
 ClipboardCheck,
 CalendarCheck,
 ShieldCheck,
 Award,
 Check,
 Clock,
 LockKeyhole,
 RefreshCw,
 AlertCircle
} from 'lucide-react';

// WOMATE 08.6J3B
// Academic verification is authoritative.
// Local workspace totals are not eligibility.

function Requirement({
 label,
 actual,
 required,
 icon:Icon
}){

 const known=
  Number.isInteger(actual)&&
  Number.isInteger(required)&&
  required>0;

 const percent=known
  ?Math.min(100,Math.round(actual/required*100))
  :0;

 const complete=
  known&&actual>=required;

 return <article className="agr27-requirement">

  <div className="agr27-requirementTop">

   <Icon
    size={20}
    aria-hidden="true"
   />

   <div>

    <strong>{label}</strong>

    <small>
     {!known
      ?'Awaiting verification'
      :complete
       ?'Requirement satisfied'
       :'In progress'}
    </small>

   </div>

   <span>

    {known
     ?`${actual}/${required}`
     :'—'}

   </span>

  </div>

  {known&&

   <div
    className="agr27-progress"
    role="progressbar"
    aria-label={label}
    aria-valuemin={0}
    aria-valuemax={required}
    aria-valuenow={Math.min(actual,required)}
    aria-valuetext={
     `${actual} of ${required} completed`
    }
   >

    <span
     style={{width:percent+'%'}}
    />

   </div>

  }

 </article>;

}

function Status({
 icon:Icon,
 title,
 description,
 complete=false,
 unknown=false
}){

 return <article
  className={
   'agr27-reviewStatus '+
   (complete?'complete':'')
  }
 >

  <Icon
   size={19}
   aria-hidden="true"
  />

  <div>

   <strong>{title}</strong>

   <p>{description}</p>

  </div>

  {complete

   ?<Check
     size={18}
     aria-hidden="true"
    />

   :unknown

    ?<Clock
      size={17}
      aria-hidden="true"
     />

    :<LockKeyhole
      size={17}
      aria-hidden="true"
     />

  }

 </article>;

}

export default function AsiaGraduationReadiness({
 workspace={},
 info,
 opened=false,
 loading=false,
 error='',
 tester=false,
 verifiedReadiness=null,
 readinessLoading=false,
 readinessError='',
 onRefresh
}){

 const verified=tester

  ?{

   lessons:20,

   assignments:5,

   attendance:5,

   required_lessons:20,

   required_assignments:3,

   required_attendance:3,

   assignment_pass_mark:80,

   active_membership:true,

   selection_code_verified:true,

   eligible:true

  }

  :verifiedReadiness;

 const checking=
  !tester&&(loading||readinessLoading);

 const unavailable=
  !tester&&Boolean(error||readinessError);

 const valid=
  Boolean(verified)&&!checking&&!unavailable;

 const approved=
  !tester&&Boolean(info?.approved)&&
  !loading&&!error;

 const certificateReleased=
  !tester&&Boolean(
   info?.certificate_url&&info?.credential_code
  )&&!loading&&!error;

 const academicReady=
  valid&&verified.eligible===true;

 return <section
  className="agr27-readiness"
  aria-label="Asia graduation readiness"
  aria-busy={checking}
 >

  <header className="agr27-header">

   <div>

    <small>GRADUATION READINESS</small>

    <h2>Your academic journey</h2>

   </div>

   {onRefresh&&!tester&&

    <button
     type="button"
     className="agr27-refresh"
     onClick={onRefresh}
     disabled={checking}
     aria-label="Refresh graduation readiness"
    >

     <RefreshCw
      size={15}
      aria-hidden="true"
     />

     Refresh

    </button>

   }

  </header>

  {tester&&

   <p className="agr27-previewNotice" role="status">

    Tester preview. These are simulated
    academic results, not issued credentials.

   </p>

  }

  {checking&&

   <p className="agr27-verificationNotice" role="status">

    Verifying your academic records…

   </p>

  }

  {unavailable&&

   <p
    className="agr27-verificationNotice"
    role="alert"
   >

    <AlertCircle
     size={17}
     aria-hidden="true"
    />

    Academic readiness could not be verified.
    Refresh to try again.

   </p>

  }

  <div className="agr27-requirements">

   <Requirement

    label="Completed lessons"

    actual={valid?verified.lessons:null}

    required={valid?verified.required_lessons:null}

    icon={BookOpen}

   />

   <Requirement

    label="Approved assignments"

    actual={valid?verified.assignments:null}

    required={valid?verified.required_assignments:null}

    icon={ClipboardCheck}

   />

   <Requirement

    label="Verified live sessions"

    actual={valid?verified.attendance:null}

    required={valid?verified.required_attendance:null}

    icon={CalendarCheck}

   />

  </div>

  <p className="agr27-passStandard">

   At least three module assignments must be approved, each with a minimum score of 80%.

  </p>

  <div className="agr27-statusList">

   <Status

    icon={ShieldCheck}

    title="Selection code"

    complete={
     valid&&verified.selection_code_verified
    }

    unknown={!valid}

    description={
     !valid
      ?'Awaiting server verification.'
      :verified.selection_code_verified
       ?'Selection code verified.'
       :'A verified selection code is required.'
    }

   />

   <Status

    icon={ShieldCheck}

    title="Active cohort membership"

    complete={
     valid&&verified.active_membership
    }

    unknown={!valid}

    description={
     !valid
      ?'Awaiting membership verification.'
      :verified.active_membership
       ?'Active Asia cohort membership verified.'
       :'Active cohort membership is required.'
    }

   />

   <Status

    icon={ClipboardCheck}

    title="Final eligibility verification"

    complete={approved}

    unknown={tester||loading||Boolean(error)}

    description={
     tester
      ?'Administrative approval is simulated in preview.'
      :approved
       ?'Administrative approval recorded.'
       :loading||error
        ?'Approval status is being verified.'
        :'WOMATE will confirm your eligibility before issuing your certificate.'
    }

   />

   <Status

    icon={Award}

    title="Certificate and credential"

    complete={certificateReleased}

    unknown={tester||loading||Boolean(error)}

    description={
     tester
      ?'Preview does not issue certificates.'
      :certificateReleased
       ?'Your certificate and credential are available.'
       :'Certificate release has not been confirmed.'
    }

   />

   <Status

    icon={CalendarCheck}

    title="Graduation opening"

    complete={opened&&!tester}

    description={
     opened
      ?'The scheduled graduation date has arrived.'
      :'The ceremony opens on the approved graduation date.'
    }

   />

  </div>

  <div
   className="agr27-summary"
   aria-live="polite"
  >

   <div>

    <strong>

     {checking

      ?'Verification in progress'

      :unavailable

       ?'Verification unavailable'

       :academicReady

        ?'Academic requirements satisfied'

        :'Graduation requirements in progress'}

    </strong>

    <p>

     {tester

      ?'This is a simulated readiness overview.'

      :academicReady

       ?'Your academic requirements are verified. Official graduation access also requires approval, certificate release and the ceremony opening date.'

       :'Complete the remaining academic requirements and await official WOMATE clearance.'}

    </p>

   </div>

  </div>

 </section>;

}
