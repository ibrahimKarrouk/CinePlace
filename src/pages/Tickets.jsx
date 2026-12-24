// "My tickets" page: each user only sees their own bookings
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Ticket from '../components/Ticket';
import { hallFor } from '../utils/halls';
import { deleteBooking } from '../features/bookings/bookingsSlice';

export default function Tickets() {
  const user = useSelector((state) => state.auth.current);
  const films = useSelector((state) => state.films);
  const mine = useSelector((state) => state.bookings).filter((b) => b.user === user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <section id="tickets" className="on enter">
      <div className="page-head">
        <h1>Mes billets</h1>
        <p className="meta">{mine.length > 0 && `${mine.length} billet${mine.length > 1 ? 's' : ''}`}</p>
      </div>
      <div id="list">
        {mine.map((b) => (
          <Ticket key={b.ref} booking={b} hall={b.hall || hallFor(films, b.filmId, b.date, b.time)}
            onEdit={() => navigate(`/film/${b.filmId}/${b.time}?date=${b.date}&ref=${b.ref}`)}
            onCancel={() => dispatch(deleteBooking(b.ref))} />
        ))}
        {mine.length === 0 && <p className="empty">Aucun billet pour le moment.</p>}
      </div>
    </section>
  );
}
