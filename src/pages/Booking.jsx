// Booking page: choose the time and the seats
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import SeatMap from '../components/SeatMap';
import DemoPayment from '../components/DemoPayment';
import { getPoster } from '../utils/posters';
import { useCountUp } from '../utils/motion';
import { addBooking, updateBooking } from '../features/bookings/bookingsSlice';
import { dayOf, formatDate, nextDates } from '../utils/dates';
import { hallFor, endTimeFor, screeningRange } from '../utils/halls';

// When the URL changes, the selected seats are cleared (thanks to key)
export default function Booking() {
  const { id, time } = useParams();
  const [params] = useSearchParams();
  const date = params.get('date') || '';
  const editRef = params.get('ref') || '';
  return <BookingForm key={`${id}-${time}-${date}-${editRef}`} id={Number(id)} time={time} date={date} editRef={editRef} />;
}

function BookingForm({ id, time, date, editRef }) {
  const films = useSelector((state) => state.films);
  const film = films.find((f) => f.id === id);
  const bookings = useSelector((state) => state.bookings);
  const user = useSelector((state) => state.auth.current);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // The booking being edited (if any)
  const editing = bookings.find((b) => b.ref === editRef && b.user === user);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [selected, setSelected] = useState(editing && editing.time === time && editing.date === date ? editing.seats : []);

  if (!film) return <Navigate to="/" />;

  // Days of the coming week when this film is shown (past sessions are hidden)
  const dates = nextDates().filter((d) => film.days.includes(dayOf(d)) && new Date(`${d}T${time}`) > new Date());
  const hall = hallFor(films, id, date, time);
  const validDate = dates.includes(date) && film.times.includes(time) && Boolean(hall);

  // Seats already booked for this session: seat => owner
  const taken = {};
  bookings
    .filter((b) => b.filmId === id && b.date === date && b.time === time && b !== editing)
    .forEach((b) => b.seats.forEach((s) => { taken[s] = b.user; }));

  // Remove from the selection any seat booked by someone else
  const seats = selected.filter((s) => !taken[s]);
  const total = seats.length * film.price;

  const toggle = (seat) =>
    validDate && setSelected(seats.includes(seat) ? seats.filter((s) => s !== seat) : [...seats, seat]);

  const startCheckout = () => {
    if (!validDate || !seats.length) return;
    if (!user) return navigate('/login');
    setPaymentOpen(true);
  };

  // Confirm the booking
  const book = () => {
    setPaymentOpen(false);
    if (!validDate || !seats.length) return;
    if (!user) return navigate('/login');
    const booking = {
      ref: editing ? editing.ref : 'CP-' + Date.now().toString(36).toUpperCase(),
      user, filmId: id, title: film.title, date, time, endTime: endTimeFor(film, time), hall, seats, price: total,
    };
    dispatch(editing ? updateBooking(booking) : addBooking(booking));
    navigate('/tickets', { state: { fresh: booking.ref } });
  };

  // Change the day or the time, keeping the rest in the URL
  const openSession = (t, d) => {
    const query = new URLSearchParams();
    if (d) query.set('date', d);
    if (editRef) query.set('ref', editRef);
    navigate(`/film/${id}/${t}?${query}`, { replace: true });
  };

  return (
    <section id="booking" className="on enter">
      <div className="booking-head"><img src={getPoster(film.img)} alt="" style={{ viewTransitionName: 'poster' }} /><div><h1>{film.title}</h1><p className="meta">{film.category} · {film.price} DH la place</p></div></div>
      <div className="booking-grid">
        <SeatMap taken={taken} selected={seats} user={user} onToggle={toggle} poster={getPoster(film.img)} />

        {/* Booking summary */}
        <aside className="summary">
          <div>
            <span className="field-label">Jour</span>
            <div className="times" style={{ flexWrap: 'wrap' }}>
              {dates.map((d) => (
                <button key={d} className={d === date ? 'on' : ''} onClick={() => openSession(time, d)}>{formatDate(d)}</button>
              ))}
            </div>
          </div>
          <div>
            <span className="field-label">Séance</span>
            <div className="times">
              {film.times.map((t) => (
                <button key={t} className={t === time ? 'on' : ''} onClick={() => openSession(t, date)}>{screeningRange(film, t)}</button>
              ))}
            </div>
          </div>
          <div className="sum-live">
            <div className="sum-row"><span className="field-label">Salle</span><p>{validDate ? 'Salle ' + hall : 'Choisissez un jour'}</p></div>
            <div className="sum-row">
              <span className="field-label">Vos places</span>
              <p className="sum-places">{seats.join(', ') || 'Aucune'}</p>
            </div>
            <div className="sum-total">
              <span className="sum-note">
                {seats.length ? `${seats.length} place${seats.length > 1 ? 's' : ''} × ${film.price} DH` : validDate ? 'Choisissez sur le plan' : 'Choisissez d’abord un jour'}
              </span>
              <Total value={total} />
            </div>
          </div>
          <button className="btn primary" disabled={!validDate || !seats.length} onClick={editing ? book : startCheckout}>
            {editing ? 'Enregistrer la modification' : 'Réserver'}
          </button>
        </aside>
      </div>
      {paymentOpen && <DemoPayment total={total} onCancel={() => setPaymentOpen(false)} onConfirm={book} />}
    </section>
  );
}

function Total({ value }) { const amount = useCountUp(value); return <output className="sum-figure" aria-label={value + ' DH'}>{amount} DH</output>; }
