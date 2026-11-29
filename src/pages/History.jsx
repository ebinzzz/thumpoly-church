import { useEffect } from 'react';
import { timeline } from '../data/history.js';

export default function History() {
  useEffect(() => { document.title = 'History - Thumpoly St. Thomas Church'; }, []);
  return (
    <>
      <section className="phero">
        <div className="container">
          <div className="tag">Est. 1580</div>
          <h1>Our sacred history</h1>
          <p>Tracing the footsteps of faith, resilience, and community from the 6th century to the present day.</p>
        </div>
      </section>
      <section>
        <div className="container">
          <div className="tl">
            {timeline.map(([date, title, text], i) => (
              <div className="tl-item reveal" style={{ '--i': i % 2 }} key={date}>
                <div className="tl-card"><small>{date}</small><h3>{title}</h3><p>{text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
