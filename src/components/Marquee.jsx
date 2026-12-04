import { useEffect, useRef, useState } from 'react';
import { site } from '../data/conference.js';
import RichText from './RichText.jsx';

/* The original used a <marquee> tag; this is the same scrolling strip done with a CSS
   animation, in three layers: the band (colour + gutter) > the window (what the text is
   clipped by) > the track (the moving content).

   The track holds two identical copies and scrolls by -50%, so the loop is seamless —
   but only if one copy is at least as wide as the window, otherwise the strip runs out of
   text and shows a blank stretch. So the sentence is repeated as many times as the window
   needs, measured on mount and whenever the window is resized. The animation's duration
   grows with that width, so the text keeps the same speed either way.

   With prefers-reduced-motion the text simply sits centred and still (one sentence, the
   second copy is hidden in CSS). */
const MIN_REPEATS = 1;
// pixels per second, so filling the width does not make the strip look hurried
const SPEED = 35;

export default function Marquee() {
  const windowRef = useRef(null);
  const trackRef = useRef(null);
  const [fill, setFill] = useState({ repeats: MIN_REPEATS, duration: 40 });

  useEffect(() => {
    const win = windowRef.current;
    const track = trackRef.current;
    if (!win || !track) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const measure = () => {
      const reset = { repeats: MIN_REPEATS, duration: 40 };
      if (reduced.matches) {
        setFill((current) => (current.repeats === MIN_REPEATS ? current : reset));
        return;
      }
      const item = track.querySelector('.marquee-item');
      if (!item) return;
      // every item is the same box (the sentence + its trailing space), so one
      // measurement gives the repeat length
      const repeats = Math.max(MIN_REPEATS, Math.ceil(win.clientWidth / item.offsetWidth));
      const duration = Math.round((repeats * item.offsetWidth) / SPEED);
      setFill((current) =>
        current.repeats === repeats && current.duration === duration
          ? current
          : { repeats, duration },
      );
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(win);
    return () => observer.disconnect();
  }, []);

  // aria-hidden on everything but the first sentence: the repeats exist for the
  // animation, a screen reader gets the line once (from the strip's aria-label)
  const copies = [0, 1].map((copy) => (
    <span className="marquee-copy" key={copy}>
      {Array.from({ length: fill.repeats }, (_, i) => (
        <span className="marquee-item" key={i} aria-hidden={copy === 0 && i === 0 ? undefined : 'true'}>
          <span className="marquee-text">
            <RichText run={site.conferenceDates} />
          </span>
        </span>
      ))}
    </span>
  ));

  return (
    <div className="marquee" role="marquee" aria-label={site.plainConferenceDates}>
      <div className="marquee-window" ref={windowRef}>
        <div className="marquee-track" ref={trackRef} style={{ '--marquee-duration': `${fill.duration}s` }}>
          {copies}
        </div>
      </div>
    </div>
  );
}
