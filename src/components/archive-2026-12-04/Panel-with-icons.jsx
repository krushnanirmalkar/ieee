import Icon from './Icon.jsx';

/* One of the navy-headed boxes used on both pages (.panel / .panel-heading / .panel-body). */
export default function Panel({ icon = 'cogs', title, children }) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <Icon name={icon} />
        <h3 className="panel-title">{title}</h3>
      </div>
      <div className="panel-body">{children}</div>
    </section>
  );
}
