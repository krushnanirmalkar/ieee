import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';

/* The original had a "To the top" link floating in the page flow; here it is a fixed
   button that appears after 300px of scrolling and returns you to the hero. */
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toTop = () => {
    const reduce =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <button
      type="button"
      className={`to-top${visible ? ' is-visible' : ''}`}
      onClick={toTop}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      /* icon only, as the organiser asked (2026-12-04) — the label stays for screen readers
         and as the tooltip */
      aria-label="To the top"
      title="To the top"
    >
      <Icon name="arrowUp" />
    </button>
  );
}
