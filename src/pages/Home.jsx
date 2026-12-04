import Panel from '../components/Panel.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import RichText from '../components/RichText.jsx';
import { aboutConference, aboutInstitute, importantDates } from '../data/conference.js';

function Paragraphs({ paragraphs }) {
  return paragraphs.map((text, i) => <p key={i}>{text}</p>);
}

export default function Home() {
  return (
    <main id="main" className="container">
      <div className="section-card">
        <SectionTitle>Home</SectionTitle>

        <div className="layout-sidebar">
        <ScrollReveal>
          <Panel title={aboutConference.heading}>
            <Paragraphs paragraphs={aboutConference.paragraphs} />
          </Panel>
        </ScrollReveal>

        <ScrollReveal>
          <Panel title={aboutInstitute.heading}>
            <Paragraphs paragraphs={aboutInstitute.paragraphs} />
          </Panel>
        </ScrollReveal>

        {/* the dates panel is the sidebar: sticky beside the two articles on a
            wide screen, back in reading order below 1000px */}
        <ScrollReveal as="aside" className="side-col">
          <Panel title={importantDates.heading}>
            {importantDates.intro && <p className="dates-lead">{importantDates.intro}</p>}

            {importantDates.items.length === 0 ? (
              <p className="empty-state">Dates will be announced soon.</p>
            ) : (
              <ul className="date-list">
                {importantDates.items.map((item, i) => (
                  <li key={i} className={`date-item${item.label ? '' : ' is-note'}`}>
                    {item.label && <span className="date-label">{item.label}:</span>}
                    <span className="date-value">
                      <RichText run={item.value} />
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </ScrollReveal>
        </div>
      </div>
    </main>
  );
}
