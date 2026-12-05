import { Link } from 'react-router-dom';
import { asset } from '../lib/asset.js';
import { useLang } from '../i18n/LangContext.jsx';

export default function Footer() {
  const { t } = useLang();
  const f = t.footer;
  return (
    <footer className="ftr">
      <div className="container">
        <div className="ftr-grid">
          <div>
            <Link to="/" className="brand">
              <img src={asset('/assets/image/SYMBOL.png')} alt="" />
              <span><b>{f.brand}</b><small>{f.brandSub}</small></span>
            </Link>
            <span className="mal" lang="ml">തുമ്പോളി സെന്റ് തോമസ് പള്ളി</span>
            <p>{f.tagline}</p>
          </div>
          <div>
            <h4>{f.explore}</h4>
            <ul>
              <li><Link to="/#saints">{f.patrons}</Link></li>
              <li><Link to="/#about">{f.about}</Link></li>
              <li><Link to="/history">{f.history}</Link></li>
              <li><Link to="/#feast">{f.feast}</Link></li>
              <li><Link to="/#contact">{f.contact}</Link></li>
            </ul>
          </div>
          <div>
            <h4>{f.holyMass}</h4>
            <ul>
              {f.massLines.map(l => <li key={l}>{l}</li>)}
              <li><Link to="/liturgy">{f.calendar}</Link></li>
            </ul>
          </div>
          <div>
            <h4>{f.follow}</h4>
            <ul>
              <li><a href="#">Facebook</a></li>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">YouTube</a></li>
              <li><a href="#">WhatsApp</a></li>
              <li><a href="#">{f.bulletin}</a></li>
            </ul>
          </div>
        </div>
        <div className="ftr-bottom">
          <span>{f.copyright}</span>
          <span>{f.designed}</span>
        </div>
      </div>
    </footer>
  );
}
