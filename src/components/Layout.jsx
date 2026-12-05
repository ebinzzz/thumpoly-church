import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import { useLang } from '../i18n/LangContext.jsx';

const NAV_OFFSET = 90;

export default function Layout() {
  const { pathname, hash } = useLocation();
  const { lang } = useLang();

  useEffect(() => {
    if (hash) {
      const t = document.getElementById(hash.slice(1));
      if (t) {
        window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - NAV_OFFSET, behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  // Scroll-triggered reveals. Clipped/scaled-to-zero elements (.wipe, .draw) report
  // no intersection themselves, so we observe their parent and reveal them together.
  useEffect(() => {
    const groups = new Map();
    document.querySelectorAll('.reveal, .wipe, .draw, .words').forEach(el => {
      const t = el.matches('.wipe, .draw') ? el.parentElement : el;
      if (!groups.has(t)) groups.set(t, []);
      groups.get(t).push(el);
    });
    // Hero headings animate straight away.
    requestAnimationFrame(() => document.querySelectorAll('.hero .words, .phero .words').forEach(el => el.classList.add('vis')));
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          groups.get(e.target).forEach(el => el.classList.add('vis'));
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    groups.forEach((_, t) => io.observe(t));
    return () => io.disconnect();
  }, [pathname, lang]);

  return (
    <>
      <Navbar />
      <main><Outlet /></main>
      <Footer />
    </>
  );
}
