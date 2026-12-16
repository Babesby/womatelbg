import React,{useEffect,useState} from 'react';
import './she-leads-hero-media.css';

const assets={
 africa:{poster:'/assets/hero/she-leads-africa-poster.webp',motion:'/assets/hero/she-leads-africa-fast.webp',width:400,height:600,alt:'Two African women discussing a climate leadership project'},
 asia:{poster:'/assets/asia/she-leads-asia-poster.webp',motion:'/assets/asia/she-leads-asia-2027-hero.webp',width:343,height:768,alt:'Two Asian women discussing a climate leadership project'}
};

export default function SheLeadsHeroMedia({region}){
 const asset=assets[region];
 const [posterSettled,setPosterSettled]=useState(false);
 const [allowMotion,setAllowMotion]=useState(false);
 const [motionReady,setMotionReady]=useState(false);
 useEffect(()=>{
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  const connection=navigator.connection;
  const sync=()=>setAllowMotion(!media.matches&&!connection?.saveData);
  sync();
  if(media.addEventListener)media.addEventListener('change',sync);else media.addListener(sync);
  connection?.addEventListener?.('change',sync);
  return()=>{if(media.removeEventListener)media.removeEventListener('change',sync);else media.removeListener(sync);connection?.removeEventListener?.('change',sync)};
 },[]);
 const showMotion=allowMotion&&posterSettled&&motionReady;
 return <div className={'sheHeroMedia '+(region==='africa'?'heroVisual hv-she':'sia-heroVisual')}>
  {region==='asia'&&<div className="sia-art-orbit" aria-hidden="true"/>}
  <img className={'sheHeroPoster'+(showMotion?' is-replaced':'')} src={asset.poster} width={asset.width} height={asset.height} alt={asset.alt} loading="eager" fetchPriority="high" decoding="async" onLoad={()=>setPosterSettled(true)} onError={()=>setPosterSettled(true)}/>
  {allowMotion&&posterSettled&&<img className={'sheHeroMotion'+(showMotion?' is-ready':'')} src={asset.motion} width={asset.width} height={asset.height} alt="" aria-hidden="true" loading="eager" decoding="async" onLoad={()=>setMotionReady(true)} onError={()=>setMotionReady(false)}/>}
 </div>;
}
