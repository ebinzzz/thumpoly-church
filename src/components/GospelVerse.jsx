import { useCallback, useEffect, useState } from 'react';
import { useLang } from '../i18n/LangContext.jsx';

const API = 'https://bible-api.com/data/web/random/MAT,MRK,LUK,JHN';
const FALLBACK = { text: 'For where two or three gather in my name, there am I with them.', ref: 'Matthew 18:20' };

// Very short verses read as fragments, so ask again (a few times at most).
async function fetchVerse() {
  for (let i = 0; i < 4; i++) {
    const res = await fetch(API);
    if (!res.ok) throw new Error(res.status);
    const { random_verse: v } = await res.json();
    const text = v.text.replace(/\s+/g, ' ').trim();
    if (text.length >= 45 || i === 3) return { text, ref: `${v.book} ${v.chapter}:${v.verse}` };
  }
}

export default function GospelVerse() {
  const { t, lang } = useLang();
  const [verse, setVerse] = useState(FALLBACK);
  const [loading, setLoading] = useState(true);
  const [n, setN] = useState(0);

  const load = useCallback(() => {
    setLoading(true);
    fetchVerse()
      .then(v => { setVerse(v); setN(k => k + 1); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <>
      <blockquote key={n} lang="en" className={`gospel${verse.text.length > 150 ? ' long' : ''}`} aria-live="polite">{verse.text}</blockquote>
      <span className="gospel-ref"><span lang="en">{verse.ref} · {t.gospel.source}</span>{lang !== 'en' && <> · {t.gospel.note}</>}</span>
      <button type="button" className="btn ghost-w gospel-btn" onClick={load} disabled={loading}>
        {loading ? t.gospel.loading : t.gospel.another}
      </button>
    </>
  );
}
