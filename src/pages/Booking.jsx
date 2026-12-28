// Booking page: choose the time and the seats
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import SeatMap from '../components/SeatMap';
import DemoPayment from '../components/DemoPayment';
import { getPoster } from '../utils/posters';
import { useCountUp } from '../utils/motion';
import { reserve } from '../features/bookings/bookingsSlice';
import { dayOf, formatDate, nextDates } from '../utils/dates';
import { hallFor, screeningRange } from '../utils/halls';

import { ADMIN_EMAIL } from '../features/auth/authSlice';
import { amount, available, isVip, limit, reference, refundable, refundPolicy, VIP } from '../utils/tickets';

// When the URL changes, the selected seats are cleared (thanks to key)
export default function Booking() {
  const { id, time } = useParams();
  const [params] = useSearchParams();
  const date = params.get('date') || '';
  const film = useSelector(state => state.films.find(f => f.id === Number(id)));
  const first = film && nextDates().find(d => film.days.includes(dayOf(d)) && Date.parse(d + 'T' + time) > Date.now());
  if (!date && first) {
    params.set('date', first);
    return <Navigate replace to={'/film/' + id + '/' + time + '?' + params} />;
  }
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
  const admin = user === ADMIN_EMAIL;
  const [checkout, setCheckout] = useState(null);
  const [name, setName] = useState(editing?.name || '');
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(editing && editing.time === time && editing.date === date ? editing.seats : []);

  if (editRef && (!editing || editing.filmId !== id || !refundable(editing))) return <Navigate to="/tickets" />;
  if (!film) return <Navigate to="/" />;

  // Days of the coming week when this film is shown (past sessions are hidden)
  const dates = nextDates().filter((d) => film.days.includes(dayOf(d)) && new Date(`${d}T${time}`) > new Date());
  const hall = hallFor(films, id, date, time);
  const validDate = dates.includes(date) && film.times.includes(time) && Boolean(hall);

  const taken = available(bookings, { filmId: id, date, time }, editing);
  const max = limit(taken, admin && date === nextDates()[0]);
  const seats = selected.filter(s => !taken[s]);
  const total = amount(seats, film.price);
  const vip = seats.filter(isVip).length;

  const toggle = seat => {
    setError('');
    setSelected(seats.includes(seat) ? seats.filter(s => s !== seat) : [...seats, seat]);
  };

  const book = details => {
    setCheckout(null);
    const message = dispatch(reserve({
      ...details, filmId: id, date, time, seats: checkout?.seats || seats, price: checkout?.total ?? total,
    }, editRef));
    if (message) return setError(message);
    navigate('/tickets', { state: { fresh: details.ref } });
  };

  function startCheckout() {
    if (!user) return navigate('/login');
    if (editing) return book({ ref: editRef, name: admin ? name : editing.name || user });
    if (admin) return book({ ref: reference(), name });
    setCheckout({ seats, total });
  }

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
        <SeatMap taken={taken} selected={seats} user={user} admin={admin} blocked={!validDate || seats.length >= max} onToggle={toggle} poster={getPoster(film.img)} />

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
                {seats.length ? `${seats.length} place${seats.length > 1 ? 's' : ''} × ${film.price} DH${vip ? " + " + vip * VIP + " DH VIP" : ""}` : validDate ? 'Choisissez sur le plan' : 'Choisissez d’abord un jour'}
              </span>
              <Total value={total} />
            </div>
          </div>
          {admin && <div className="field">
            <label htmlFor="guest">Guichet · Nom du spectateur</label>
            <input id="guest" value={name} maxLength={80} onChange={e => setName(e.target.value)} />
          </div>}
          <p className="policy">Les 5 dernières places se vendent uniquement au guichet le jour de la séance.</p>
          {editing && <p className="policy">Échange à prix égal ({editing.price} DH) sans prolongation du délai de remboursement.</p>}
          {admin && <p className="policy">{refundPolicy}</p>}
          {error && <p role="alert">{error}</p>}
          <button className="btn primary" disabled={!validDate || !seats.length || seats.length > max || (admin && !name.trim()) || (editing && total !== editing.price)} onClick={startCheckout}>
            {editing ? 'Enregistrer la modification' : admin ? 'Réserver au guichet' : 'Réserver'}
          </button>
        </aside>
      </div>
      {checkout && <DemoPayment total={checkout.total} onCancel={() => setCheckout(null)} onConfirm={book} />}
    </section>
  );
}

function Total({ value }) { const amount = useCountUp(value); return <output className="sum-figure" aria-label={value + ' DH'}>{amount} DH</output>; }
