// Booking page: choose the time and the seats
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import SeatMap from '../components/SeatMap';
import { addBooking, updateBooking } from '../features/bookings/bookingsSlice';
import { getPoster } from '../utils/posters';
import { useCountUp } from '../utils/motion';

// When the URL changes, the selected seats are cleared (thanks to key)
export default function Booking() {
  const { id, time } = useParams();
  const [params] = useSearchParams();
  return <BookingForm key={`${id}-${time}-${params.get('ref')}`} id={Number(id)} time={time} editRef={params.get('ref')} />;
}

// The total price counts up when seats are selected
function Total({ value }) {
  return <output className="sum-figure">{useCountUp(value)} DH</output>;
}

function BookingForm({ id, time, editRef }) {
  const film = useSelector((state) => state.films.find((f) => f.id === id));
  const bookings = useSelector((state) => state.bookings);
  const user = useSelector((state) => state.auth.current);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // The booking being edited (if any)
  const editing = bookings.find((b) => b.ref === editRef && b.user === user);
  const [selected, setSelected] = useState(editing && editing.time === time ? editing.seats : []);

  if (!film) return <Navigate to="/" />;

  // Seats already booked for this session: seat => owner
  const taken = {};
  bookings
    .filter((b) => b.filmId === id && b.time === time && b !== editing)
    .forEach((b) => b.seats.forEach((s) => { taken[s] = b.user; }));

  // Remove from the selection any seat booked by someone else
  const seats = selected.filter((s) => !taken[s]);
  const total = seats.length * film.price;

  const toggle = (seat) =>
    setSelected(seats.includes(seat) ? seats.filter((s) => s !== seat) : [...seats, seat]);

  // Confirm the booking
  const book = () => {
    if (!user) return navigate('/login');
    const booking = {
      ref: editing ? editing.ref : 'CP-' + Date.now().toString(36).toUpperCase(),
      user, filmId: id, title: film.title, time, seats, price: total,
    };
    dispatch(editing ? updateBooking(booking) : addBooking(booking));
    // "fresh" tells the tickets page which ticket must be animated
    navigate('/tickets', { state: { fresh: booking.ref } });
  };

  const openTime = (t) => navigate(`/film/${id}/${t}${editRef ? `?ref=${editRef}` : ''}`, { replace: true });

  return (
    <section id="booking" className="on enter">
      <div className="booking-head">
        <img src={getPoster(film.img)} alt="" style={{ viewTransitionName: 'poster' }} />
        <div>
          <h1>{film.title}</h1>
          <p className="meta">{film.category} · {film.price} DH la place</p>
        </div>
      </div>
      <div className="booking-grid">
        <SeatMap taken={taken} selected={seats} user={user} onToggle={toggle} poster={getPoster(film.img)} />

        {/* Booking summary */}
        <aside className="summary">
          <div>
            <span className="field-label">Séance</span>
            <div className="times">
              {film.times.map((t) => (
                <button key={t} className={t === time ? 'on' : ''} onClick={() => openTime(t)}>{t}</button>
              ))}
            </div>
          </div>
          <div className="sum-live">
            <div className="sum-row">
              <span className="field-label">Vos places</span>
              <p className="sum-places">{seats.join(', ') || 'Aucune'}</p>
            </div>
            <div className="sum-total">
              <span className="sum-note">
                {seats.length ? `${seats.length} place${seats.length > 1 ? 's' : ''} × ${film.price} DH` : 'Choisissez sur le plan'}
              </span>
              <Total value={total} />
            </div>
          </div>
          <button className="btn primary" disabled={!seats.length} onClick={book}>
            {editing ? 'Enregistrer la modification' : 'Réserver'}
          </button>
        </aside>
      </div>
    </section>
  );
}
