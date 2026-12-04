import Icon from './Icon.jsx';

/* The bar under the navbar that names the current page ("Home", "Call For Papers"). */
export default function SectionTitle({ icon, children }) {
  return (
    <h2 className="section-title">
      <Icon name={icon} /> {children}
    </h2>
  );
}
