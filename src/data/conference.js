// All editable text for the site lives here — the organiser changes this file, not the JSX.
// Wording is taken from the reference site vit.edu/ICSCSD2027 (index.php, callpaper.php).

export const site = {
  // Renamed from the reference site's "International Conference on Smart Computing for
  // Sustainable Development (ICSCSD 2027)". The acronym ICEISD is derived from the new name.
  title: 'International Conference on Engineering Innovation for Sustainable Development',
  short: '(ICEISD 2027)',
  institute: 'D. Y. Patil International University, Pune',
  // the tagline printed inside the university logo the organiser supplied;
  // shown in the thin maroon strip at the very top, the way dypiu.ac.in does it
  instituteTagline: 'Think | Thrive | Transform',
  // the affiliation line under the institute name; empty = not shown
  // (was: '(Autonomous Institute affiliated to Savitribai Phule Pune University)')
  instituteNote: '',
  // the scrolling strip; "th" is superscript, like the original <sup> markup
  plainConferenceDates: 'Conference Dates :- 25th to 27th November 2027',
  conferenceDates: [
    { t: 'Conference Dates :- 25' },
    { sup: 'th' },
    { t: ' to 27' },
    { sup: 'th' },
    { t: ' November 2027' },
  ],
  // Kept as in the original, where these lines are commented out in index.php:
  //   ieeeRecord: '(IEEE conference Record #67723 ISBN: 979-8-3315-8953-0)'
  //   scheduleLink / inaugurationLink buttons (ICSCSD-2026 files)
  logos: {
    institute: 'images/dypt-logo.png',
    instituteAlt: 'D Y Patil International University, Akurdi Pune Logo',
    // Right-hand logos are commented out on the original page (IEEE + Pune Section).
    ieee: null,
    puneSection: null,
  },
  poweredBy: {
    href: 'https://www.edupluscampus.com/',
    logo: 'images/EPC-logo.png',
    alt: 'EduPlusCampus logo',
  },
};

export const nav = [
  { label: 'Home', route: '/' },
  { label: 'Call For Papers', route: '/call-for-papers' },
  // Commented out in the original navbar, kept out here too:
  // Call for Tutorials, Call for Special Sessions, Committee, Registration, Contact
];

export const aboutConference = {
  heading: 'ABOUT THE CONFERENCE',
  // Supplied by the organiser on 2026-12-04, replacing the reference site's 5 paragraphs
  // (the old wording is in git history, not in the working tree).
  paragraphs: [
    'The International Conference on Engineering Innovation for Sustainable Development aims to provide an international platform for researchers, academicians, industry professionals, and students to present and discuss innovative engineering solutions that contribute to sustainable development.',
    'The conference will focus on five major themes: Healthcare, Semiconductor Technology, Smart Cities, Intelligent Manufacturing, and Environment. It will encourage interdisciplinary research, technological innovation, and industry–academia collaboration to address current societal, industrial, and environmental challenges.',
    'The conference will facilitate the exchange of knowledge on emerging technologies, sustainable engineering practices, intelligent systems, advanced manufacturing processes, semiconductor devices, healthcare technologies, and environmentally responsible solutions. It aims to promote research collaborations, technology development, innovation, and practical engineering solutions aligned with global sustainable development priorities.',
  ],
  // Older Industry 4.0 text is commented out on the original page and is not shown.
};

/* The panel is now "ABOUT THE UNIVERSITY" (the organiser's wording, 2026-12-04).
   The export keeps the name `aboutInstitute` so Home.jsx does not have to change. */
export const aboutInstitute = {
  heading: 'ABOUT THE UNIVERSITY',
  paragraphs: [
    // Supplied by the organiser on 2026-12-04, replacing the reference site's VIT Pune text.
    "D Y Patil International University (DYPIU), Akurdi, Pune, has swiftly emerged as one of India’s leading centers for academic excellence and innovation. Established in 2018 and recognized by the UGC and Government of Maharashtra, DYPIU is known for its world-class academic offerings across engineering, management, design, biotechnology, media, and liberal arts. The university is deeply invested in developing future-ready professionals through a rigorous, modern curriculum, strong research culture, and a dynamic learning environment enriched with industry partnerships and global collaborations.",
    'At DYPIU, learners benefit from state-of-the-art infrastructure, inspiring mentorship, and opportunities for hands-on training and real-world problem-solving right from their first year. The campus fosters creativity and ambition, encouraging students to pursue their unique aspirations across a spectrum of contemporary disciplines. Widely recognized for its experiential learning model and its culture of academic excellence, DYPIU is consistently ranked among the top private universities in Pune and Maharashtra, empowering thousands to excel in India and abroad.',
  ],
  // INSTRUMENTATION DEPARTMENT and COMPUTER DEPARTMENT panels: commented out in the original.
};

// Deadlines supplied by the organiser on 2026-12-04 (labels kept exactly as written).
// Values are plain text — none of these dates carries an ordinal suffix, so no <sup>
// runs here (a value can still be [{t:'15'},{sup:'th'},…] if a future date needs one).
export const importantDates = {
  heading: 'IMPORTANT DATES',
  intro:
    'Stay updated with the key deadlines for paper submission and acceptance for the International Conference on Engineering Innovation for Sustainable Development (ICEISD).',
  items: [
    { label: 'Abstract Submission Date', value: [{ t: '30 Jan 2027' }] },
    { label: 'Full paper submission Dates', value: [{ t: '15 Feb 2027' }] },
    { label: 'Notification of Acceptance Date', value: [{ t: '28 Feb 2027' }] },
    { label: 'Final paper submission date', value: [{ t: '15 March 2027' }] },
    // Kept from the original page (not in the organiser's new list — say so to remove it):
    { label: null, value: [{ t: 'Ensure timely submission to be a part of this prestigious event!' }] },
  ],
  // Commented out in the original: EasyChair / Microsoft CMT submission links.
};

export const callForPapers = {
  panelHeading: 'CONFERENCE TRACKS & TOPICS',
  introHeading:
    'International Conference on Engineering Innovation for Sustainable Development (ICEISD):',
  intro:
    // Was "…innovative smart computing solutions…" on the reference page; changed to match the
    // conference's new name and five themes. Revert this clause if you want the original wording.
    'We are pleased to invite researchers, academicians, industry professionals, and practitioners to submit their original research contributions to the International Conference on Engineering Innovation for Sustainable Development (ICEISD). This conference aims to bring together experts from diverse domains to discuss innovative engineering solutions for achieving global sustainability goals.',
  tracksHeading: 'Conference Tracks:',
  tracksNote: 'We welcome papers in, but not limited to, the following areas:',
  /* Five tracks, one per theme, on the organiser's wording of 2026-12-04 ("The conference will
     focus on five major themes: Healthcare, Semiconductor Technology, Smart Cities, Intelligent
     Manufacturing, and Environment"), replacing the reference site's nine tracks. Their topics are
     taken from the reference site's bullet lists where those bullets belong to the theme, so the
     wording stays the organiser's; the bullets that did not fit any of the five themes are in
     src/data/archive/conference-before-five-themes-2026-12-04.js — put any back if you want them.
     Only Semiconductor Technology has no source bullets: its four are DRAFTED and marked below. */
  tracks: [
    {
      title: 'Track 1: Healthcare',
      topics: [
        'AI and IoT in healthcare',
        'Smart medical devices and remote monitoring',
        'Personalized medicine and digital health',
        'Sustainable biomedical waste management',
      ],
    },
    {
      title: 'Track 2: Semiconductor Technology',
      topics: [
        // DRAFTED for the site — nothing on the reference page covers this theme. Replace freely.
        'Semiconductor device modelling and fabrication',
        'VLSI design and low-power embedded systems',
        'Advanced packaging and semiconductor manufacturing',
        'Power and RF electronics for renewable energy and electric vehicles',
      ],
    },
    {
      title: 'Track 3: Smart Cities',
      topics: [
        'Intelligent transportation systems',
        'Smart grids and energy-efficient technologies',
        'Green buildings and urban development',
        'GIS and remote sensing for smart city planning',
        'AI for predictive analytics in smart cities',
      ],
    },
    {
      title: 'Track 4: Intelligent Manufacturing',
      topics: [
        'AI-powered industrial automation',
        'Sustainable manufacturing using automation',
        'Human-robot collaboration for green production',
        'Robotics for waste management',
      ],
    },
    {
      title: 'Track 5: Environment',
      topics: [
        'Machine learning applications in environmental monitoring',
        'Big data analytics for environmental monitoring',
        'Integration of renewable energy sources',
        'Sustainable battery technologies',
        'AI-driven sustainable solutions',
      ],
    },
  ],
};
