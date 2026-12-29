import React,{useState} from 'react';
import {Play} from 'lucide-react';
import './SheLeadsStoryFilm.css';

const VIDEO_ID='1ZjfTnn1w6Ex-dodWgpajKPIOOjYUgByH';
const THUMBNAIL=`https://drive.google.com/thumbnail?id=${VIDEO_ID}&sz=w1600`;

export default function SheLeadsStoryFilm(){
 const [playing,setPlaying]=useState(false);
 return <section className="slStoryFilm" aria-labelledby="sl-story-film-title">
  <div className="slStoryFilmIntro"><h2 id="sl-story-film-title">A voice from our community.</h2><p>Meet Christina Milanda from Cohort 2 (Africa)</p></div>
  <div className="slStoryFilmFrame">
   {playing?<iframe src={`https://drive.google.com/file/d/${VIDEO_ID}/preview`} title="Christina Milanda — She Leads Africa Cohort 2" allow="autoplay; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>:
   <button className="slStoryFilmPoster" type="button" onClick={()=>setPlaying(true)} aria-label="Play Christina Milanda's video">
    <img className="slStoryFilmThumbnail" src={THUMBNAIL} alt="" loading="lazy" referrerPolicy="no-referrer"/>
    <span className="slStoryFilmShade" aria-hidden="true"/><span className="slStoryFilmPlay"><Play size={26} fill="currentColor"/></span>
   </button>}
  </div>
 </section>
}
