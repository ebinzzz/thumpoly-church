import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { LANGS, strings } from './strings.js';

const Ctx = createContext(null);
const KEY = 'lang';

function initialLang() {
  try {
    const saved = localStorage.getItem(KEY);
    if (LANGS.some(l => l.code === saved)) return saved;
  } catch { /* storage unavailable */ }
  return 'en';
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    try { localStorage.setItem(KEY, lang); } catch { /* ignore */ }
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t: strings[lang] }), [lang]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
