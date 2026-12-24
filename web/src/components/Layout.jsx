import { useLayoutEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import Footer from './Footer.jsx';
import Header from './Header.jsx';

export default function Layout() {
  const { pathname, hash, key } = useLocation();

  // A link to a section scrolls to it, a link to another page starts at the top.
  useLayoutEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key]);

  return (
    <>
      <Header />
      <main><Outlet /></main>
      <Footer />
    </>
  );
}
