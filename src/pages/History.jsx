import { useEffect } from 'react';
import { useLang } from '../i18n/LangContext.jsx';
import Words from '../components/Words.jsx';

export default function History() {
  const { t } = useLang();
  useEffect(() => { document.title = t.history.doc; }, [t]);
  return (
    <>
      <section className="phero">
        <div className="container">
          <div className="tag">{t.history.tag}</div>
          <Words as="h1" text={t.history.title} />
          <p>{t.history.lead}</p>
        </div>
      </section>
      <section>
        <div className="container">
          <div className="tl">
            {t.history.timeline.map(([date, title, text], i) => (
              <div className="tl-item reveal" style={{ '--i': i % 2 }} key={i}>
                <div className="tl-card"><small>{date}</small><h3>{title}</h3><p>{text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
