/* Renders a text run from data/conference.js.
   [{ t: '15' }, { sup: 'th' }, { t: ' May 2027' }] -> 15<sup>th</sup> May 2027
   so the superscripts stay real <sup> elements, like the original page. */
export default function RichText({ run }) {
  if (!Array.isArray(run)) return null;
  return run.map((part, i) =>
    part.sup ? (
      <sup key={i}>{part.sup}</sup>
    ) : (
      <span key={i}>{part.t}</span>
    ),
  );
}
