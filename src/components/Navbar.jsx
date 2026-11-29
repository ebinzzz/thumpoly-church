import { useEffect, useState } from 'react';
import { asset } from '../lib/asset.js';
import { Link, useLocation } from 'react-router-dom';

const links = [
  ['saints', 'Patrons'], ['about', 'About'], ['mass', 'Mass'], ['feast', 'Feast'],
  ['ministries', 'Ministries'], ['gallery', 'Gallery'], ['contact', 'Contact'],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  const close = () => setOpen(false);

  return (
    <header className={`hdr${scrolled ? ' scrolled' : ''}`}>
      <div className="container hdr-in">
        <Link to="/" className="brand" onClick={close}>
          <img src={asset('/assets/image/SYMBOL.png')} alt="" />
          <span><b>Thumpoly</b><small>St. Thomas Church</small></span>
        </Link>
        <nav className="nav" aria-label="Primary">
          {links.map(([id, label]) => <Link key={id} to={`/#${id}`}>{label}</Link>)}
          <a href="#" className="btn solid">Donate</a>
        </nav>
        <button className={`burger${open ? ' open' : ''}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
          <span /><span /><span />
        </button>
      </div>
      <div className={`drawer${open ? ' open' : ''}`}>
        <ul>
          {links.map(([id, label]) => <li key={id}><Link to={`/#${id}`} onClick={close}>{label}<span>→</span></Link></li>)}
          <li><Link to="/history" onClick={close}>History<span>→</span></Link></li>
          <li><Link to="/liturgy" onClick={close}>Liturgical calendar<span>→</span></Link></li>
        </ul>
      </div>
    </header>
  );
}
