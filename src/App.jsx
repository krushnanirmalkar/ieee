import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Navbar from './components/Navbar.jsx';
import Marquee from './components/Marquee.jsx';
import BackToTop from './components/BackToTop.jsx';
import Home from './pages/Home.jsx';
import CallForPapers from './pages/CallForPapers.jsx';

/* The original site is two PHP files (index.php, callpaper.php). Here they are two
   routes in one hash router, so the built folder also works when opened from a
   sub-folder such as /ICSCSD2027/ with no server-side rewriting. */
const routes = {
  '/': Home,
  '/call-for-papers': CallForPapers,
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, '');
  return routes[hash] ? hash : '/';
}

export default function App() {
  const [route, setRoute] = useState(currentRoute);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(currentRoute());
      // an unknown #/anything behaves like the home page
      if (!window.location.hash) window.location.replace('#/');
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const Page = routes[route];

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header />
      <Navbar route={route} onNavigate={() => window.scrollTo({ top: 0, behavior: 'auto' })} />
      <Marquee />
      <Page key={route} />
      {/* no footer: the "Powered by EduPlusCampus" strip was removed on request
          (2026-12-04) — the component is kept in components/archive-2026-12-04/ */}
      <BackToTop />
    </>
  );
}
