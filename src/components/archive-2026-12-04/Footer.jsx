import { site } from '../data/conference.js';

/* Footer: "Powered by" + the EduPlusCampus logo, as in the original footer. */
export default function Footer() {
  return (
    <footer className="site-footer">
      <p>
        Powered by{' '}
        <a href={site.poweredBy.href} title="EduPlusCampus" target="_blank" rel="noopener noreferrer">
          <img src={site.poweredBy.logo} alt={site.poweredBy.alt} width="95" height="40" />
        </a>
      </p>
    </footer>
  );
}
