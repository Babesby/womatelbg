import {useEffect,useRef,useState,useCallback} from 'react';

import {
 getAsiaGraduationReadiness
} from './canopyLearningApi';

// WOMATE 08.6J3B

const ASIA='she-leads-asia-c1-2027';

function verifiedCount(value){

 const count=Number(value);

 if(
  value===null||
  value===undefined||
  !Number.isInteger(count)||
  count<0
 ){

  throw new Error(
   'Invalid academic readiness response'
  );

 }

 return count;

}

function normalize(data){

 if(!data||typeof data!=='object'){

  throw new Error(
   'Academic readiness response unavailable'
  );

 }

 if(
  typeof data.eligible!=='boolean'||
  typeof data.selection_code_verified!=='boolean'||
  typeof data.active_membership!=='boolean'
 ){

  throw new Error(
   'Academic eligibility could not be verified'
  );

 }

 const result={

  eligible:data.eligible,

  active_membership:data.active_membership,

  selection_code_verified:data.selection_code_verified,

  lessons:verifiedCount(data.lessons),

  assignments:verifiedCount(data.assignments),

  attendance:verifiedCount(data.attendance),

  required_lessons:verifiedCount(
   data.required_lessons
  ),

  required_assignments:verifiedCount(
   data.required_assignments
  ),

  required_attendance:verifiedCount(
   data.required_attendance
  ),

  assignment_pass_mark:verifiedCount(
   data.assignment_pass_mark
  )

 };

 if(
  result.required_lessons<1||
  result.required_assignments<1||
  result.required_attendance<1||
  result.assignment_pass_mark!==80
 ){

  throw new Error(
   'Unexpected Asia academic requirements'
  );

 }

 const computed=

  result.active_membership&&

  result.selection_code_verified&&

  result.lessons>=result.required_lessons&&

  result.assignments>=result.required_assignments&&

  result.attendance>=result.required_attendance;

 if(result.eligible!==computed){

  throw new Error(
   'Academic eligibility response is inconsistent'
  );

 }

 return result;

}

export default function useAsiaGraduationReadiness({
 viewer,
 cohortKey,
 tester=false
}){

 const enabled=
  cohortKey===ASIA&&
  !tester;

 const userId=viewer?.user?.id||'';

 const accessToken=
  viewer?.session?.access_token||'';

 const scope=JSON.stringify([
  cohortKey,
  userId,
  accessToken,
  Boolean(tester)
 ]);

 const sequence=useRef(0);

 const currentScope=useRef(scope);

 currentScope.current=scope;

 const [state,setState]=useState({

  scope:null,

  data:null,

  loading:false,

  error:''

 });

 const load=useCallback(async()=>{

  const request=++sequence.current;

  if(!enabled)return null;

  setState({

   scope,

   data:null,

   loading:true,

   error:''

  });

  if(!userId||!accessToken){

   setState({

    scope,

    data:null,

    loading:false,

    error:'Sign in again to verify your academic readiness.'

   });

   return null;

  }

  try{

   const response=await
    getAsiaGraduationReadiness(viewer.session);

   const verified=normalize(response);

   if(
    request!==sequence.current||
    currentScope.current!==scope
   )return null;

   setState({

    scope,

    data:verified,

    loading:false,

    error:''

   });

   return verified;

  }catch(error){

   if(
    request===sequence.current&&
    currentScope.current===scope
   ){

    setState({

     scope,

     data:null,

     loading:false,

     error:'WOMATE could not verify your academic readiness. Please retry.'

    });

   }

   return null;

  }

 },[enabled,scope,userId,accessToken]);

 useEffect(()=>{

  if(enabled){

   load();

  }else{

   ++sequence.current;

   setState({

    scope,

    data:null,

    loading:false,

    error:''

   });

  }

  return()=>{

   ++sequence.current;

  };

 },[enabled,scope,load]);

 const current=state.scope===scope;

 return {

  enabled,

  data:enabled&&current?state.data:null,

  loading:enabled&&(
   !current||state.loading
  ),

  error:enabled&&current?state.error:'',

  refresh:load

 };

}
