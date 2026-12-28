// "My tickets" page: each user only sees their own bookings
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import Confetti from '../components/Confetti';
import { useReducedMotion } from '../utils/motion';
import Ticket from '../components/Ticket';
import { hallFor, endTimeFor } from '../utils/halls';
import { refund } from '../features/bookings/bookingsSlice';

export default function Tickets() {
  const user = useSelector((state) => state.auth.current);
  const films = useSelector((state) => state.films);
  const mine = useSelector((state) => state.bookings).filter((b) => b.user === user);
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fresh = useLocation().state?.fresh;
  const reduce = useReducedMotion();
  const [celebrate, setCelebrate] = useState(Boolean(fresh));
  useEffect(() => { if (!celebrate) return; const timer = setTimeout(() => setCelebrate(false), 2400); return () => clearTimeout(timer); }, [celebrate]);

  return (
    <section id="tickets" className="on enter">
      <div className="page-head">
        <h1>Mes billets</h1>
        <p className="meta">{mine.length > 0 && `${mine.length} billet${mine.length > 1 ? 's' : ''}`}</p>
      </div>
      {celebrate && !reduce && mine.some((b) => b.ref === fresh) && <Confetti />}
      <div id="list">
        {mine.map((b) => (
          <Ticket key={b.ref} booking={b} now={now} endTime={b.endTime || endTimeFor(films.find((f) => f.id === b.filmId), b.time)} fresh={celebrate && b.ref === fresh} hall={(new Date(b.date + 'T' + b.time) > new Date() ? hallFor(films, b.filmId, b.date, b.time) : null) || b.hall || hallFor(films, b.filmId, b.date, b.time)}
            onEdit={() => navigate(`/film/${b.filmId}/${b.time}?date=${b.date}&ref=${b.ref}`)}
            onCancel={() => { if (!dispatch(refund(b.ref))) alert('Remboursement indisponible.'); }} />
        ))}
        {mine.length === 0 && <p className="empty">Aucun billet pour le moment.</p>}
      </div>
    </section>
  );
}
