import { useState } from 'react';
import FilmManager from '../components/FilmManager';
import CategoryManager from '../components/CategoryManager';
import CheckIn from '../components/CheckIn';

export default function Admin() {
  const [desk, setDesk] = useState(true);
  return (
    <section id="admin" className="on enter">
      <div className="admin-row-actions">
        <button className={'btn' + (desk ? ' primary' : '')} onClick={() => setDesk(true)}>Billets et comptes</button>
        <button className={'btn' + (!desk ? ' primary' : '')} onClick={() => setDesk(false)}>Guichet et films</button>
      </div>
      {desk ? <CheckIn /> : <><FilmManager /><CategoryManager /></>}
    </section>
  );
}
