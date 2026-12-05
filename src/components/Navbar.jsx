import { useEffect, useState } from 'react';
import { asset } from '../lib/asset.js';
import { Link, useLocation } from 'react-router-dom';
import { useLang } from '../i18n/LangContext.jsx';
import { LANGS } from '../i18n/strings.js';

const ids = ['saints', 'about', 'mass', 'feast', 'ministries', 'gallery', 'contact'];
const keys = ['patrons', 'about', 'mass', 'feast', 'ministries', 'gallery', 'contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { lang, setLang, t } = useLang();
  const home = pathname === '/';
  const links = ids.map((id, i) => [id, t.nav[keys[i]]]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  const close = () => setOpen(false);

  return (
    <header className={`hdr${home ? ' home' : ''}${!home || scrolled || open ? ' solid' : ''}${lang !== 'en' ? ' compact' : ''}`}>
      <div className="container hdr-in">
        <Link to="/" className="brand" onClick={close}>
          <img src={asset('/assets/image/SYMBOL.png')} alt="" />
          <span><b>{t.footer.brand}</b><small>{t.footer.brandSub}</small></span>
        </Link>
        <div className="hdr-tools">
          <nav className="nav" aria-label="Primary">
            {links.map(([id, label]) => <Link key={id} to={`/#${id}`}>{label}</Link>)}
            <a href="#" className="btn solid">{t.nav.donate}</a>
          </nav>
          <label className="lang">
            <span className="sr-only">{t.nav.language}</span>
            <select value={lang} onChange={e => setLang(e.target.value)} aria-label={t.nav.language}>
              {LANGS.map(l => <option key={l.code} value={l.code} lang={l.code}>{l.label}</option>)}
            </select>
          </label>
          <button className={`burger${open ? ' open' : ''}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
      <div className={`drawer${open ? ' open' : ''}`}>
        <ul>
          {links.map(([id, label]) => <li key={id}><Link to={`/#${id}`} onClick={close}>{label}<span>→</span></Link></li>)}
          <li><Link to="/history" onClick={close}>{t.nav.history}<span>→</span></Link></li>
          <li><Link to="/liturgy" onClick={close}>{t.nav.liturgy}<span>→</span></Link></li>
        </ul>
      </div>
    </header>
  );
}
