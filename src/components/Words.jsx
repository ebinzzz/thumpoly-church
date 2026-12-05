import { Fragment } from 'react';
import { useLang } from '../i18n/LangContext.jsx';

// Renders text word by word so each word can animate in (see .words in style.css).
// Keyed by language so a language switch replays the animation.
export default function Words({ as: Tag = 'span', text, className = '' }) {
  const { lang } = useLang();
  const words = text.trim().split(/\s+/);
  return (
    <Tag key={lang} className={`words ${className}`.trim()} aria-label={text}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="w" aria-hidden="true" style={{ '--w': i }}>{w}</span>{' '}
        </Fragment>
      ))}
    </Tag>
  );
}
