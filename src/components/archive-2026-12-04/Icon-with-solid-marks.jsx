/* Small inline SVG icons — the original used Font Awesome for the same glyphs,
   which is not loaded here, so the marks are drawn inline instead. */

/* Solid marks: drawn with a fill. */
const PATHS = {
  home: 'M12 3.1 2.5 11h2.7v9.4h5.1v-6h3.4v6h5.1V11h2.7L12 3.1z',
  cogs:
    'M12 8.4a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2zm0 5.6a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm8.6-1.2.1-.8-.1-.8 1.9-1.5-1.8-3.1-2.3.9a7 7 0 0 0-1.4-.8L16.7 5h-3.6l-.3 2.5a7 7 0 0 0-1.4.8l-2.3-.9L5.3 10.5l1.9 1.5-.1.8.1.8-1.9 1.5 1.8 3.1 2.3-.9c.4.3.9.6 1.4.8l.3 2.5h3.6l.3-2.5c.5-.2 1-.5 1.4-.8l2.3.9 1.8-3.1-1.9-1.5z',
  calendar: 'M7 2v2H4.5v16h15V4H17V2h-2v2H9V2H7zm12 6v10H5V8h14z',
  paper: 'M6 2h7l5 5v15H6V2zm7 1.5V8h4.5L13 3.5zM8 11h8v1.6H8V11zm0 4h8v1.6H8V15z',
};

/* Line marks: open paths drawn with a stroke. The "To the top" arrow lives here so it
   reads as a plain arrow — a shaft with a head — instead of the solid block it was
   (the organiser asked for "a normal arrow", 2026-12-04). */
const STROKES = {
  arrowUp: 'M12 19.5V5.5M6 11.5l6-6 6 6',
};

export default function Icon({ name, className = '' }) {
  const d = PATHS[name] || STROKES[name];
  if (!d) return null;
  const line = Boolean(STROKES[name]);
  return (
    <svg
      className={`panel-icon ${className}`.trim()}
      viewBox="0 0 24 24"
      width="18"
      height="18"
      aria-hidden="true"
      focusable="false"
      style={
        line
          ? {
              fill: 'none',
              stroke: 'currentColor',
              strokeWidth: 2,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
              flex: '0 0 auto',
            }
          : { fill: 'currentColor', flex: '0 0 auto' }
      }
    >
      <path d={d} />
    </svg>
  );
}
