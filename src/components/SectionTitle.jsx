/* The bar under the navbar that names the current page ("Home", "Call For Papers").
   The small brass glyph that used to sit before the page name is gone (organiser's
   request, 2026-12-04); see archive-2026-12-04/SectionTitle-with-icons.jsx. */
export default function SectionTitle({ children }) {
  return <h2 className="section-title">{children}</h2>;
}
