import { Link } from 'react-router-dom';
import { asset } from '../lib/asset.js';
import { useLang } from '../i18n/LangContext.jsx';
import Head from '../components/SectionHeader.jsx';
import Words from '../components/Words.jsx';
import FallbackImage from '../components/FallbackImage.jsx';
import CountUp from '../components/CountUp.jsx';
import MassCards from '../components/MassNotice.jsx';
import GospelVerse from '../components/GospelVerse.jsx';
import { mapSrc } from '../data/home.js';

const Arr = () => <span className="arr" aria-hidden>→</span>;

export default function Home() {
  const { t } = useLang();
  return (
    <>
      {/* HERO */}
      <header className="hero">
        <div className="hero-bg" aria-hidden="true">
          <img className="slide" src={asset('/assets/image/6c3b.jpg')} alt="" style={{ objectPosition: 'center 12%' }} />
          <img className="slide b" src={asset('/assets/image/feast-procession.jpg')} alt="" style={{ objectPosition: 'center 40%' }} />
        </div>
        <div className="container">
          <div className="hero-copy">
            <p className="eyebrow">{t.hero.eyebrow}</p>
            <Words as="h1" text={t.hero.title} />
            <p className="sub">{t.hero.sub}</p>
            <div className="btn-row">
              <Link to="/#mass" className="btn solid">{t.hero.mass} <Arr /></Link>
              <Link to="/#feast" className="btn">{t.hero.feast} <Arr /></Link>
            </div>
          </div>
        </div>
      </header>

      <div className="quick">
        <div className="container">
          <div className="quick-card reveal">
            {t.quick.map(q => <div key={q.label}><small>{q.label}</small><b>{q.value}</b><span>{q.sub}</span></div>)}
          </div>
        </div>
      </div>

      {/* PATRONS */}
      <section id="saints">
        <div className="container">
          <Head tag={t.patrons.tag} title={t.patrons.title} lead={t.patrons.lead} />
          <div className="patrons">
            <article className="patron reveal">
              <div className="patron-img"><FallbackImage src={asset('/assets/image/thumpolyamma.png')} alt={t.patrons.mary.alt} glyph="✝" /></div>
              <div className="patron-body">
                <small>{t.patrons.mary.label}</small>
                <h3>{t.patrons.mary.name}</h3>
                <p>{t.patrons.mary.text}</p>
              </div>
            </article>
            <article className="patron reveal" style={{ '--i': 1 }}>
              <div className="patron-img"><FallbackImage src={asset('/assets/image/stthomas.jpg')} alt={t.patrons.thomas.alt} glyph="✝" /></div>
              <div className="patron-body">
                <small>{t.patrons.thomas.label}</small>
                <h3>{t.patrons.thomas.name}</h3>
                <p>{t.patrons.thomas.text}</p>
              </div>
            </article>
          </div>
          <div className="verse reveal">
            <q>{t.patrons.verse}</q>
            <span>{t.patrons.verseRef}</span>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="alt" id="about">
        <div className="container about">
          <div className="about-art unveil reveal"><img src={asset('/assets/image/6c3b.jpg')} alt={t.about.alt} style={{ objectPosition: '30% 60%' }} /></div>
          <div className="about-text reveal">
            <div className="tag">{t.about.tag}</div>
            <Words as="h2" text={t.about.title} />
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
            <div className="stats">
              {t.about.stats.map(([n, l]) => <div key={l}><b><CountUp value={n} /></b><span>{l}</span></div>)}
            </div>
            <Link to="/history" className="btn solid">{t.about.btn} <Arr /></Link>
          </div>
        </div>
      </section>

      {/* MASS */}
      <section id="mass">
        <div className="container">
          <Head tag={t.mass.tag} title={t.mass.title} lead={t.mass.lead} />
          <MassCards />
          <div className="mass-foot">
            <Link to="/liturgy" className="btn solid">{t.mass.calendar} <Arr /></Link>
            <a href="#" className="btn">{t.mass.live} <Arr /></a>
          </div>
        </div>
      </section>

      {/* FEAST */}
      <section className="alt" id="feast">
        <div className="container">
          <div className="head reveal">
            <div className="tag">{t.feast.tag}</div>
            <Words as="h2" text={t.feast.title} />
            <p>{t.feast.lead}</p>
            <span className="range">{t.feast.range}</span>
          </div>
          <div className="track">
            <div className="track-line draw" />
            {t.feast.items.map(([when, name, desc, main], i) => (
              <div className={`step reveal${main ? ' main' : ''}`} style={{ '--i': i }} key={i}>
                <div className="when">{when}</div>
                <h3>{name}</h3>
                <p>{desc}</p>
                {main && <span className="star">{t.feast.star}</span>}
              </div>
            ))}
          </div>
          <div className="reveal" style={{ marginTop: 40 }}><a href="#" className="btn">{t.feast.btn} <Arr /></a></div>
        </div>
      </section>

      {/* MINISTRIES */}
      <section id="ministries">
        <div className="container">
          <Head tag={t.ministries.tag} title={t.ministries.title} />
          <div className="min-grid">
            {t.ministries.items.map(([title, desc], i) => (
              <a href="#" className="min-card reveal" style={{ '--i': i }} key={i}>
                <span className="n">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
                <span className="tlink">{t.ministries.learn} <Arr /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="alt" id="gallery">
        <div className="container">
          <Head tag={t.gallery.tag} title={t.gallery.title} />
          <div className="gal">
            <figure className="unveil reveal"><img src={asset('/assets/image/6c3b.jpg')} alt={t.gallery.church} /><figcaption>{t.gallery.church}</figcaption></figure>
            <figure className="unveil reveal" style={{ '--i': 1 }}><img src={asset('/assets/image/thumpolyamma.png')} alt={t.gallery.mary} style={{ objectPosition: 'top' }} /><figcaption>{t.gallery.mary}</figcaption></figure>
            <figure className="unveil reveal" style={{ '--i': 2 }}><img src={asset('/assets/image/stthomas.jpg')} alt={t.gallery.thomas} /><figcaption>{t.gallery.thomas}</figcaption></figure>
            <figure className="reveal" style={{ '--i': 3 }}><div className="soon">{t.gallery.soon}</div></figure>
          </div>
        </div>
      </section>

      {/* SCRIPTURE */}
      <section className="scripture">
        <div className="container reveal">
          <GospelVerse />
        </div>
      </section>

      {/* VOICES */}
      <section id="testimonials">
        <div className="container">
          <Head tag={t.voices.tag} title={t.voices.title} />
          <div className="voices">
            {t.voices.items.map(([text, name, role], i) => (
              <div className="voice reveal" style={{ '--i': i }} key={i}>
                <q>{text}</q>
                <div className="who"><div><b>{name}</b><span>{role}</span></div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="alt" id="contact">
        <div className="container">
          <Head tag={t.contact.tag} title={t.contact.title} />
          <div className="contact">
            <div className="reveal">
              <dl className="c-list">
                <div><dt>{t.contact.address}</dt><dd>{t.contact.addressText[0]}<br />{t.contact.addressText[1]}</dd></div>
                <div><dt>{t.contact.phone}</dt><dd>+91 477 XXX XXXX</dd></div>
                <div><dt>{t.contact.email}</dt><dd>info@thumpoly-church.org</dd></div>
                <div><dt>{t.contact.office}</dt><dd>{t.contact.officeText[0]}<br />{t.contact.officeText[1]}</dd></div>
              </dl>
              <a href="https://www.google.com/maps/search/Thumpoly+Alappuzha+Kerala" target="_blank" rel="noreferrer" className="btn solid">{t.contact.directions} <Arr /></a>
            </div>
            <div className="map reveal" style={{ '--i': 1 }}>
              <iframe title={t.contact.mapTitle} src={mapSrc} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* GIVE */}
      <section className="give">
        <div className="container">
          <div className="reveal">
            <Words as="h2" text={t.give.title} />
            <p>{t.give.text}</p>
          </div>
          <div className="btn-row reveal" style={{ '--i': 1 }}>
            <a href="#" className="btn white">{t.give.donate} <Arr /></a>
            <a href="#" className="btn ghost-w">{t.give.bulletin} <Arr /></a>
          </div>
        </div>
      </section>
    </>
  );
}
