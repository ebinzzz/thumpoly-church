import { Link } from 'react-router-dom';
import { asset } from '../lib/asset.js';

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="container">
        <div className="ftr-grid">
          <div>
            <Link to="/" className="brand">
              <img src={asset('/assets/image/SYMBOL.png')} alt="" />
              <span><b>Thumpoly</b><small>St. Thomas Church</small></span>
            </Link>
            <span className="mal">തുമ്പോളി സെന്റ് തോമസ് പള്ളി</span>
            <p>A historic parish rooted in the apostolic tradition of St. Thomas, faithfully serving the Kerala Christian community since 1580.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link to="/#saints">Our patrons</Link></li>
              <li><Link to="/#about">About the parish</Link></li>
              <li><Link to="/history">History</Link></li>
              <li><Link to="/#feast">Feast &amp; events</Link></li>
              <li><Link to="/#contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Holy Mass</h4>
            <ul>
              <li>Sun · 6:00, 8:30 AM, 5:30 PM</li>
              <li>Mon–Fri · 6:30 AM, 5:30 PM</li>
              <li>Sat · 6:30 AM, 4:30 PM</li>
              <li><Link to="/liturgy">Liturgical calendar</Link></li>
            </ul>
          </div>
          <div>
            <h4>Follow &amp; give</h4>
            <ul>
              <li><a href="#">Facebook</a></li>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">YouTube</a></li>
              <li><a href="#">WhatsApp</a></li>
              <li><a href="#">Parish bulletin (PDF)</a></li>
            </ul>
          </div>
        </div>
        <div className="ftr-bottom">
          <span>© 2025 Thumpoly St. Thomas Church, Alappuzha. All rights reserved.</span>
          <span>Designed by the Parish Media Team</span>
        </div>
      </div>
    </footer>
  );
}
