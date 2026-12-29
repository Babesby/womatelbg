import React,{useState} from 'react';
import {Play,ExternalLink} from 'lucide-react';
import './SheLeadsStoryFilm.css';

const VIDEO_ID='1ZjfTnn1w6Ex-dodWgpajKPIOOjYUgByH';
export default function SheLeadsStoryFilm(){
 const [playing,setPlaying]=useState(false);
 return <section className="slStoryFilm" aria-labelledby="sl-story-film-title">
  <div className="slStoryFilmIntro"><span>VOICES OF SHE LEADS</span><h2 id="sl-story-film-title">A voice from our community.</h2><p>Hear a Cohort 2 participant reflect on her climate leadership journey.</p></div>
  <div className="slStoryFilmFrame">
   {playing?<iframe src={`https://drive.google.com/file/d/${VIDEO_ID}/preview`} title="She Leads Cohort 2 participant video" allow="autoplay; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>:
   <button className="slStoryFilmPoster" type="button" onClick={()=>setPlaying(true)} aria-label="Play She Leads participant video">
    <span className="slStoryFilmGlow" aria-hidden="true"/><span className="slStoryFilmPlay"><Play size={26} fill="currentColor"/></span><span className="slStoryFilmPosterLabel">WATCH THE STORY</span>
   </button>}
  </div>
  <a className="slStoryFilmLink" href={`https://drive.google.com/file/d/${VIDEO_ID}/view`} target="_blank" rel="noopener noreferrer">Watch on Google Drive <ExternalLink size={15}/></a>
 </section>
}
