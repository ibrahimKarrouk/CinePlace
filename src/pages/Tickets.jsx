// "My tickets" page: each user only sees their own bookings
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import Ticket from '../components/Ticket';
import Confetti from '../components/Confetti';
import { deleteBooking } from '../features/bookings/bookingsSlice';

export default function Tickets() {
  const user = useSelector((state) => state.auth.current);
  const mine = useSelector((state) => state.bookings).filter((b) => b.user === user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fresh = useLocation().state?.fresh; // ref of the ticket just booked

  return (
    <section id="tickets" className="on enter">
      <div className="page-head">
        <h1>Mes billets</h1>
        <p className="meta">{mine.length > 0 && `${mine.length} billet${mine.length > 1 ? 's' : ''}`}</p>
      </div>
      {mine.some((b) => b.ref === fresh) && <Confetti />}
      <div id="list">
        {mine.map((b) => (
          <Ticket key={b.ref} booking={b} fresh={b.ref === fresh}
            onEdit={() => navigate(`/film/${b.filmId}/${b.time}?ref=${b.ref}`)}
            onCancel={() => dispatch(deleteBooking(b.ref))} />
        ))}
        {mine.length === 0 && <p className="empty">Aucun billet pour le moment.</p>}
      </div>
    </section>
  );
}
