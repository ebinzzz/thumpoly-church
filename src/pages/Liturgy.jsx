import { useEffect } from 'react';
import MassCards from '../components/MassNotice.jsx';

export default function Liturgy() {
  useEffect(() => { document.title = 'Liturgical Calendar - Thumpoly St. Thomas Church'; }, []);
  return (
    <>
      <section className="phero">
        <div className="container">
          <div className="tag">Worship schedule</div>
          <h1>Liturgical calendar</h1>
          <p>“For from the rising of the sun to its setting my name will be great among the nations.” — Malachi 1:11</p>
        </div>
      </section>
      <section>
        <div className="container">
          <MassCards />
          <div className="note reveal">
            <div>
              <div className="tag">Special note</div>
              <h2>Thumpoly Perunnal</h2>
              <p>During major festivals, especially the Thumpoly Perunnal (Feast of Immaculate Conception), the liturgical schedule is subject to change to accommodate special services and processions.</p>
            </div>
            <ul>
              <li><b>Festival dates</b>November 28 – December 15</li>
              <li><b>Main feast day · Dec 8</b>Masses held frequently (approx. every hour)</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
