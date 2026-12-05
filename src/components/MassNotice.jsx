import { useLang } from '../i18n/LangContext.jsx';

export default function MassCards() {
  const { t } = useLang();
  return (
    <div className="mass-grid">
      {t.mass.rows.map((m, i) => (
        <div className="mass-card reveal" style={{ '--i': i }} key={i}>
          <h3>{m.day}</h3>
          <div className="times">{m.times.map(x => <span key={x}>{x}</span>)}</div>
          <p>{m.note}</p>
        </div>
      ))}
    </div>
  );
}
