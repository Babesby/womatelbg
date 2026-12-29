import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Pause, Play} from 'lucide-react';
import {Swiper, SwiperSlide} from 'swiper/react';
import {EffectCreative} from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-creative';
import {canonicalCountry, evaluationVoices, voicePortrait, voicesMetrics} from './evaluationVoices2026.js';
import './learner-testimonials.css';

// Editorial selection: each index points to a complete sentence in the original response.
const selection = new Map([
  ['Pabalelo Reitumetse Latoya Kgopo', 1], ['Jane Chinyavu Toya', 0],
  ['Achieng Martha Milker', 3], ['Berinyuy Abigel', 2], ['Fatoumatta F Jobarteh', 1],
  ['Refiloe Lenyatsa', 0], ['Chisomo Kaunda', 1], ['Ivy Matata', 2], ['Jessica Amma Boanuh', 1],
]);
const stories = Array.from(selection).flatMap(([name, index]) => {
  const voice = evaluationVoices.find(record => record.name === name && record.avatarPath);
  const excerpt = voice?.quote.split(/(?<=[.!?])\s+/)[index];
  return excerpt ? [{voice, excerpt}] : [];
});
const stack = {
  perspective: false,
  prev: {translate: [0, '-24%', 0], opacity: 0, scale: 0.97},
  next: {translate: ['var(--stack-right)', 'var(--stack-down)', 0], opacity: 1, scale: 1},
};

function useMedia(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [query]);
  return matches;
}

export default function LearnerTestimonials() {
  const desktop = useMedia('(min-width: 992px)');
  const reduced = useMedia('(prefers-reduced-motion: reduce)');
  const panel = useRef(null);
  const [swiper, setSwiper] = useState(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(panel.current);
    return () => observer.disconnect();
  }, []);

  // Reserve the tallest card, including when fonts load or text is enlarged.
  useLayoutEffect(() => {
    if (!desktop || !swiper || swiper.destroyed) return;
    const cards = Array.from(panel.current.querySelectorAll('.learner-card'));
    const measure = () => {
      const heights = cards.map(card => {
        const style = getComputedStyle(card);
        return card.querySelector('blockquote').offsetHeight + card.querySelector('figcaption').offsetHeight
          + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom) + parseFloat(style.rowGap);
      });
      panel.current?.style.setProperty('--card-height', Math.ceil(Math.max(...heights)) + 'px');
    };
    const observer = new ResizeObserver(measure);
    cards.forEach(card => {
      observer.observe(card.querySelector('blockquote'));
      observer.observe(card.querySelector('figcaption'));
    });
    measure();
    return () => observer.disconnect();
  }, [desktop, swiper]);

  // Keep a stable cadence. Focus and pointer interaction must not silently
  // suppress rotation for the rest of the visitor's session.
  useEffect(() => {
    if (!swiper || swiper.destroyed || paused || !visible || stories.length < 2) return;
    const timer = window.setInterval(() => {
      if (!swiper.destroyed && !swiper.animating) {
        swiper.slideToLoop((swiper.realIndex + 1) % stories.length);
      }
    }, 30000);
    return () => window.clearInterval(timer);
  }, [swiper, paused, visible]);

  return <section className="learner-stories" aria-labelledby="learner-title">
    <div className="learner-intro">
      <h2 id="learner-title">In their own words.</h2>
      <p>Hear from the women shaping Africa's climate future.</p>
      <dl>{[[voicesMetrics.rating, 'Programme rating'], [voicesMetrics.recommend, 'Would recommend'],
        [voicesMetrics.responses, 'Evaluation responses']].map(([value, label]) =>
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <a className="textlink" href="/voices-impact">Explore more learner stories</a>
    </div>
    <div className="learner-panel" ref={panel} role="region" aria-label="Learner stories" aria-roledescription="carousel"
      onFocusCapture={() => setFocused(true)} onBlurCapture={event => setFocused(event.currentTarget.contains(event.relatedTarget))}>
      <Swiper key={desktop ? 'stack' : 'rail'} modules={[EffectCreative]} direction={desktop ? 'vertical' : 'horizontal'}
        effect={desktop ? 'creative' : 'slide'} creativeEffect={stack} slidesPerView={desktop ? 1 : 1.15}
        spaceBetween={desktop ? 0 : 16} speed={reduced ? 0 : 500} loop loopAdditionalSlides={desktop ? 1 : 0} initialSlide={active}
        onSwiper={setSwiper} onSlideChange={instance => setActive(instance.realIndex)}
        onTouchStart={() => setPaused(true)}>
        {stories.map(({voice, excerpt}, index) => <SwiperSlide key={voice.profileSlug} aria-hidden={index !== active}>
          <figure className="learner-card">
            <img src={voicePortrait(voice)} alt="" width="72" height="72" loading="lazy"/>
            <blockquote>“{excerpt}”</blockquote>
            <figcaption><strong>{voice.name}</strong><span>{canonicalCountry(voice.country)}</span></figcaption>
          </figure>
        </SwiperSlide>)}
      </Swiper>
      <div className="learner-controls">
        <div className="learner-pages">{stories.map(({voice}, i) =>
          <button key={voice.profileSlug} type="button" aria-label={'Read ' + voice.name + '’s story'}
            aria-current={active === i ? 'true' : undefined}
            onClick={() => {setPaused(true); swiper.slideToLoop(i);}}/>)}</div>
        <div className="learner-arrows">
          {!reduced && <button type="button" aria-label={paused ? 'Resume automatic rotation' : 'Pause automatic rotation'}
            onClick={() => setPaused(!paused)}>{paused ? <Play/> : <Pause/>}</button>}
          <div className="learner-direction">
          <button type="button" aria-label="Previous learner story" onClick={() => {setPaused(true); swiper.slidePrev();}}>{desktop ? <ChevronUp/> : <ChevronLeft/>}</button>
          <button type="button" aria-label="Next learner story" onClick={() => {setPaused(true); swiper.slideNext();}}>{desktop ? <ChevronDown/> : <ChevronRight/>}</button>
          </div>
        </div>
      </div>
      <span className="learner-status" aria-live={paused || focused ? 'polite' : 'off'}>{stories[active]?.voice.name}, story {active + 1} of {stories.length}</span>
    </div>
  </section>;
}
