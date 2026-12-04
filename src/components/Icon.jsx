/* Inline SVG marks. The original site used Font Awesome for the same glyphs; nothing of
   that is loaded here, so the marks are drawn inline instead.

   Only one mark is left in the site (2026-12-04): the organiser asked for every small
   pictogram beside a heading to be removed, which retired the four solid marks (home, cogs,
   calendar, paper). They are kept, working, in archive-2026-12-04/Icon-with-solid-marks.jsx
   if a heading mark is ever wanted back. */

/* Line marks: open paths drawn with a stroke. The "To the top" arrow lives here so it reads
   as a plain arrow — a shaft with a head — instead of the solid block it was (the organiser
   asked for "a normal arrow", 2026-12-04). */
const STROKES = {
  arrowUp: 'M12 19.5V5.5M6 11.5l6-6 6 6',
};

export default function Icon({ name, className = '' }) {
  const d = STROKES[name];
  if (!d) return null;
  return (
    <svg
      className={`icon ${className}`.trim()}
      viewBox="0 0 24 24"
      width="18"
      height="18"
      aria-hidden="true"
      focusable="false"
      style={{
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 2,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        flex: '0 0 auto',
      }}
    >
      <path d={d} />
    </svg>
  );
}
