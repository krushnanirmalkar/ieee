import { nav } from '../data/conference.js';

/* The two-page menu, centred under the hero, exactly as in the original navbar. */
export default function Navbar({ route, onNavigate }) {
  return (
    <nav className="custom-navbar" aria-label="Main navigation">
      <div className="container">
        <ul className="nav-list">
          {nav.map((item) => {
            const active = item.route === route;
            return (
              <li key={item.route}>
                <a
                  href={`#${item.route}`}
                  className={`nav-link${active ? ' is-active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => onNavigate && onNavigate()}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
