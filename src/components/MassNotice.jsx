import { masses } from '../data/home.js';

export default function MassCards() {
  return (
    <div className="mass-grid">
      {masses.map((m, i) => (
        <div className="mass-card reveal" style={{ '--i': i }} key={m.day}>
          <h3>{m.day}</h3>
          <div className="times">{m.times.map(t => <span key={t}>{t}</span>)}</div>
          <p>{m.note}</p>
        </div>
      ))}
    </div>
  );
}
