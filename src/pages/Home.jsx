import { Link } from 'react-router-dom';
import { asset } from '../lib/asset.js';
import Head from '../components/SectionHeader.jsx';
import FallbackImage from '../components/FallbackImage.jsx';
import CountUp from '../components/CountUp.jsx';
import MassCards from '../components/MassNotice.jsx';
import { stats, program, ministries, testimonials, mapSrc } from '../data/home.js';

const Arr = () => <span className="arr" aria-hidden>→</span>;

export default function Home() {
  return (
    <>
      {/* HERO */}
      <header className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="pill">✝ Est. 1580 · Diocese of Alleppey</span>
            <h1>A sacred <em>heritage</em> of faith &amp; community</h1>
            <p className="sub">Welcome to Thumpoly St. Thomas Church — one of the oldest Christian communities in Kerala, rooted in the apostolic tradition of St. Thomas the Apostle.</p>
            <div className="btn-row">
              <Link to="/#mass" className="btn solid">Mass timings <Arr /></Link>
              <Link to="/#feast" className="btn">Feast &amp; events <Arr /></Link>
            </div>
          </div>
        </div>
      </header>

      <div className="quick">
        <div className="container">
          <div className="quick-card reveal">
            <div><small>Daily Mass</small><b>6:30 AM &amp; 5:30 PM</b><span>Monday to Friday</span></div>
            <div><small>Main feast</small><b>8 December</b><span>Thumpoly Perunnal</span></div>
            <div><small>Visit us</small><b>Thumpoly, Alappuzha</b><span>Open daily 5 AM – 8 PM</span></div>
          </div>
        </div>
      </div>

      {/* PATRONS */}
      <section id="saints">
        <div className="container">
          <Head center tag="Our holy patrons" title="Guided by heavenly intercessors"
            lead="Our parish is blessed with the intercession of the Blessed Virgin Mary and St. Thomas the Apostle, whose faith inspires us daily." />
          <div className="patrons">
            <article className="patron reveal">
              <div className="patron-img"><FallbackImage src={asset('/assets/image/thumpolyamma.png')} alt="Blessed Virgin Mary" glyph="✝" /></div>
              <div className="patron-body">
                <small>Blessed Virgin</small>
                <h3>Our Lady Mary</h3>
                <p>Mother of God and Queen of Heaven, whose loving intercession brings grace, comfort and peace to all who seek her.</p>
              </div>
            </article>
            <article className="patron reveal" style={{ '--i': 1 }}>
              <div className="patron-img"><FallbackImage src={asset('/assets/image/stthomas.jpg')} alt="St Thomas the Apostle" glyph="✝" /></div>
              <div className="patron-body">
                <small>The Apostle</small>
                <h3>St. Thomas</h3>
                <p>The Apostle who brought the Gospel to Kerala in 52 AD, laying the foundation of Kerala's ancient Christian heritage.</p>
              </div>
            </article>
          </div>
          <div className="verse reveal">
            <q>Blessed are those who have not seen and yet have believed.</q>
            <span>John 20:29</span>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="alt" id="about">
        <div className="container about">
          <div className="about-art"><div className="wipe"><img src={asset('/assets/image/6c3b.jpg')} alt="Thumpoly Church" /></div></div>
          <div className="about-text reveal">
            <div className="tag">About our parish</div>
            <h2 style={{ fontSize: 'clamp(2rem,4.2vw,3.2rem)', marginBottom: 20 }}>A living testament to centuries of faith</h2>
            <p>Thumpoly St. Thomas Church is a historic parish in Alappuzha, Kerala. Founded in 1580, it stands as a testament to over four centuries of unbroken faith, apostolic tradition, and devoted community service.</p>
            <p>Rooted in the legacy of St. Thomas the Apostle who brought Christianity to Kerala in 52 AD, our parish remains a spiritual home for thousands of faithful families across generations.</p>
            <div className="stats">
              {stats.map(([n, l]) => <div key={l}><b><CountUp value={n} /></b><span>{l}</span></div>)}
            </div>
            <Link to="/history" className="btn solid">Read our full history <Arr /></Link>
          </div>
        </div>
      </section>

      {/* MASS */}
      <section id="mass">
        <div className="container">
          <Head center tag="Holy Mass schedule" title="Join us for the Eucharist" lead="All are warmly welcome to join us in prayer, worship, and fellowship." />
          <MassCards />
          <div className="mass-foot reveal">
            <Link to="/liturgy" className="btn solid">Full liturgical calendar <Arr /></Link>
            <a href="#" className="btn">Watch live Mass <Arr /></a>
          </div>
        </div>
      </section>

      {/* FEAST */}
      <section className="alt" id="feast">
        <div className="container">
          <div className="head reveal">
            <div className="tag">Annual celebrations</div>
            <h2>Thumpoly Perunnal</h2>
            <p>A 19-day festival honouring Our Lady of the Immaculate Conception at St. Thomas Pilgrimage Church.</p>
            <span className="range">Nov 27 – Dec 15</span>
          </div>
          <div className="track">
            <div className="track-line draw" />
            {program.map(([when, name, desc, main], i) => (
              <div className={`step reveal${main ? ' main' : ''}`} style={{ '--i': i }} key={name}>
                <div className="when">{when}</div>
                <h3>{name}</h3>
                <p>{desc}</p>
                {main && <span className="star">Main feast day</span>}
              </div>
            ))}
          </div>
          <div className="reveal" style={{ marginTop: 40 }}><a href="#" className="btn">View feast details <Arr /></a></div>
        </div>
      </section>

      {/* MINISTRIES */}
      <section id="ministries">
        <div className="container">
          <Head center tag="Parish ministries" title="Serve. Grow. Belong." />
          <div className="min-grid">
            {ministries.map(([title, desc], i) => (
              <a href="#" className="min-card reveal" style={{ '--i': i }} key={title}>
                <span className="n">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
                <span className="tlink">Learn more <Arr /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="alt" id="gallery">
        <div className="container">
          <Head center tag="Parish gallery" title="Moments of grace" />
          <div className="gal reveal">
            <figure><img src={asset('/assets/image/6c3b.jpg')} alt="Church exterior" /><figcaption>Church exterior</figcaption></figure>
            <figure><img src={asset('/assets/image/thumpolyamma.png')} alt="Our Lady" style={{ objectPosition: 'top' }} /><figcaption>Our Lady</figcaption></figure>
            <figure><img src={asset('/assets/image/stthomas.jpg')} alt="St. Thomas" /><figcaption>St. Thomas</figcaption></figure>
            <figure><div className="soon">More photographs of feast days,<br />processions and the choir are coming soon.</div></figure>
          </div>
        </div>
      </section>

      {/* SCRIPTURE */}
      <section className="scripture">
        <div className="container reveal">
          <blockquote>“For where two or three gather in my name, there am I with them.”</blockquote>
          <span>Matthew 18:20</span>
        </div>
      </section>

      {/* VOICES */}
      <section id="testimonials">
        <div className="container">
          <Head center tag="Parish voices" title="From our community" />
          <div className="voices">
            {testimonials.map(([text, name, role], i) => (
              <div className="voice reveal" style={{ '--i': i }} key={name}>
                <q>{text}</q>
                <div className="who"><i>{name[0]}</i><div><b>{name}</b><span>{role}</span></div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="alt" id="contact">
        <div className="container">
          <Head tag="Find us" title="Visit our parish" />
          <div className="contact">
            <div className="reveal">
              <dl className="c-list">
                <div><dt>Address</dt><dd>Thumpoly St. Thomas Church<br />Thumpoly, Alappuzha, Kerala 688 014</dd></div>
                <div><dt>Phone</dt><dd>+91 477 XXX XXXX</dd></div>
                <div><dt>Email</dt><dd>info@thumpoly-church.org</dd></div>
                <div><dt>Office</dt><dd>Mon – Fri, 9:00 AM – 5:00 PM<br />Saturday, 9:00 AM – 1:00 PM</dd></div>
              </dl>
              <a href="https://www.google.com/maps/search/Thumpoly+Alappuzha+Kerala" target="_blank" rel="noreferrer" className="btn solid">Get directions <Arr /></a>
            </div>
            <div className="map reveal" style={{ '--i': 1 }}>
              <iframe title="Map to Thumpoly St. Thomas Church" src={mapSrc} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* GIVE */}
      <section className="give">
        <div className="container">
          <div className="reveal">
            <h2>Support our parish</h2>
            <p>Your generosity helps maintain our sacred heritage and serve the community.</p>
          </div>
          <div className="btn-row reveal" style={{ '--i': 1 }}>
            <a href="#" className="btn white">Online donation <Arr /></a>
            <a href="#" className="btn ghost-w">Parish bulletin PDF <Arr /></a>
          </div>
        </div>
      </section>
    </>
  );
}
