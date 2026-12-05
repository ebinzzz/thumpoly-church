import { useEffect } from 'react';
import { useLang } from '../i18n/LangContext.jsx';
import Words from '../components/Words.jsx';
import MassCards from '../components/MassNotice.jsx';

export default function Liturgy() {
  const { t } = useLang();
  useEffect(() => { document.title = t.liturgy.doc; }, [t]);
  const L = t.liturgy;
  return (
    <>
      <section className="phero">
        <div className="container">
          <div className="tag">{L.tag}</div>
          <Words as="h1" text={L.title} />
          <p>{L.lead}</p>
        </div>
      </section>
      <section>
        <div className="container">
          <MassCards />
          <div className="note reveal">
            <div>
              <div className="tag">{L.noteTag}</div>
              <h2>{L.noteTitle}</h2>
              <p>{L.noteText}</p>
            </div>
            <ul>
              {L.noteItems.map(([b, text]) => <li key={b}><b>{b}</b>{text}</li>)}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
