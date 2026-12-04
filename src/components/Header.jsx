import { site } from '../data/conference.js';

/* Thin maroon strip above the hero, the way dypiu.ac.in puts its own utility bar
   above the header. It carries only facts already in the data — the host institute
   and the tagline printed in its logo — no invented contact details. */
function UtilityBar() {
  return (
    <div className="utility-bar">
      <div className="container utility-flex">
        <span className="utility-item">{site.institute}</span>
        <span className="utility-item utility-tagline">{site.instituteTagline}</span>
      </div>
    </div>
  );
}

/* Hero header: institute logo left, centred title block, right logo slot.
   On the original page the IEEE / Pune Section logos and the date pill + schedule
   buttons are commented out, so those slots render empty here as well. */
export default function Header() {
  return (
    <>
      <UtilityBar />
      <header className="top-header">
      <div className="container">
        <div className="header-flex">
          <div className="logo-left">
            {/* the logo file has its own white background and dark-blue text, so on
                the maroon banner it sits inside a white plate */}
            <div className="logo-plate">
              <img
                src={site.logos.institute}
                alt={site.logos.instituteAlt}
                width="196"
                height="96"
              />
            </div>
          </div>

          {/* vertical hairline between the host's identity and the conference
              statement; lies flat across on tablet/phone (was the dashed rule
              the original page put under the title) */}
          <p className="masthead-rule" aria-hidden="true" />

          {/* the conference name and its edition: the institute's own name is not
              repeated here — it is in the utility strip above and inside the logo
              lockup, and the logo card already marks who is hosting */}
          <div className="header-content">
            {/* the optional affiliation line, if one is ever set in the data */}
            {site.instituteNote && (
              <p className="conf-institute">
                <em>{site.instituteNote}</em>
              </p>
            )}

            <h1 className="conf-title">{site.title}</h1>
            {/* the outlined "(ICEISD 2027)" pill used to sit here; removed on request
                (2026-12-04). site.short is left in the data, and the pill is in
                archive-2026-12-04/Header-with-acronym-pill.jsx, if it is wanted back. */}
          </div>

          {/* right-hand logos: commented out in the original page */}
          <div className="logo-right" hidden={!site.logos.ieee}></div>
        </div>
      </div>
      </header>
    </>
  );
}
