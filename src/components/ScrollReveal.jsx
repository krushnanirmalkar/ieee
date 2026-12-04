import { useEffect, useRef, useState } from 'react';

/* Replaces the original IntersectionObserver script that added .show to .scroll-fade
   elements at 20% visibility. Children are revealed once, when they scroll into view. */
export default function ScrollReveal({ children, as: Tag = 'div', className = '', ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const reduce =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.unobserve(entry.target);
          }
        });
      },
      // 0.2 alone is unreachable for a block much taller than the viewport — the tracks panel on a
      // phone is ~6 screens tall, so 20% of it is never on screen at once and it stayed invisible.
      // 0 also fires, as soon as any part of the block enters.
      { threshold: [0, 0.2] },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`scroll-fade${visible ? ' is-visible' : ''}${className ? ' ' + className : ''}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
