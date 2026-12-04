/* One of the maroon-headed boxes used on both pages (.panel / .panel-heading / .panel-body).
   The heading used to carry a small brass pictogram before the title; the organiser asked for
   every such mark to go (2026-12-04), so it is plain text now. The old version, icon and all, is
   in archive-2026-12-04/Panel-with-icons.jsx. */
export default function Panel({ title, children }) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <h3 className="panel-title">{title}</h3>
      </div>
      <div className="panel-body">{children}</div>
    </section>
  );
}
