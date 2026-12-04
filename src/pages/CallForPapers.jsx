import Panel from '../components/Panel.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import { callForPapers } from '../data/conference.js';

export default function CallForPapers() {
  const cfp = callForPapers;

  return (
    <main id="main" className="container">
      <div className="section-card">
        <SectionTitle>Call For Papers</SectionTitle>

        <ScrollReveal>
          <Panel title={cfp.panelHeading}>
            <h3 className="sub-heading">{cfp.introHeading}</h3>
            <p>{cfp.intro}</p>
          </Panel>
        </ScrollReveal>

        <ScrollReveal>
          <Panel title={cfp.tracksHeading}>
            <p className="tracks-note">{cfp.tracksNote}</p>

            {cfp.tracks.length === 0 ? (
              <p className="empty-state">Tracks will be announced soon.</p>
            ) : (
              <ul className="track-grid">
                {cfp.tracks.map((track) => {
                  /* "Track 3: Smart Cities" — the number becomes a small brass
                     eyebrow above the subject, so the long titles stop running
                     together. Same words, only split across two lines. */
                  const [label, ...rest] = track.title.split(': ');
                  const subject = rest.join(': ');
                  return (
                    <li key={track.title}>
                    <article className="track">
                      {subject && <p className="track-label">{label}</p>}
                      <h4 className="track-title">{subject || track.title}</h4>
                      <ul className="track-topics">
                        {track.topics.map((topic) => (
                          <li key={topic}>{topic}</li>
                        ))}
                      </ul>
                    </article>
                    </li>
                  );
                })}
              </ul>
            )}
          </Panel>
        </ScrollReveal>
      </div>
    </main>
  );
}
