// This file handles film management by the admin (add, edit, delete)
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addFilm, updateFilm, deleteFilm } from '../features/films/filmsSlice';
import { getPoster } from '../utils/posters';
import { DAY_NAMES, dayOf } from '../utils/dates';
import { assignHalls, conflictLabel, endTimeFor, screeningRange, keepsAssignments } from '../utils/halls';
import { resizeImage } from '../utils/resizeImage';

const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0')); 
const MINUTES = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0')); 

const EMPTY = { title: '', category: '', price: '', times: [], endTimes: {}, img: '', days: [] };

export default function FilmManager() {
  const films = useSelector((state) => state.films);
  const bookings = useSelector((state) => state.bookings).filter(b => !b.refundedAt);
  const categories = useSelector((state) => state.categories);
  const dispatch = useDispatch();
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null); // null = adding, otherwise = editing
  const [message, setMessage] = useState('');
  const [start, setStart] = useState('12:00');
  const [end, setEnd] = useState('14:00');
  const [timeMessage, setTimeMessage] = useState('');

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const addTime = () => {
    if (end <= start) {
      setTimeMessage('L’heure de fin doit être après l’heure de début, le même jour.');
      return;
    }
    if (form.times.includes(start)) {
      setTimeMessage('Une séance commence déjà à cette heure.');
      return;
    }
    setForm((old) => ({
      ...old, times: [...old.times, start].sort(), endTimes: { ...old.endTimes, [start]: end },
    }));
    setTimeMessage('');
  };

  const removeTime = (time) => {
    setForm((old) => {
      const endTimes = { ...old.endTimes };
      delete endTimes[time];
      return { ...old, times: old.times.filter((item) => item !== time), endTimes };
    });
    setTimeMessage('');
  };
  // Check or uncheck a weekly day
  const toggleDay = (d) =>
    setForm({ ...form, days: form.days.includes(d) ? form.days.filter((x) => x !== d) : [...form.days, d].sort() });

  // This part handles the film poster upload
  const upload = async (e) => {
    const input = e.target;
    const file = input.files[0];
    if (!file) return;
    try {
      const img = await resizeImage(file);
      setForm((old) => ({ ...old, img }));
      setMessage('');
    } catch {
      setMessage('Fichier non valide : choisissez une image.');
    }
    input.value = ''; // allows choosing the same file again
  };

  // Validate the fields then save the film
  const save = (e) => {
    e.preventDefault();
    const times = [...new Set(form.times)].sort();
    const validTimes = times.length > 0 && times.every((t) => /^([01]\d|2[0-3]):[0-5]\d$/.test(t) && form.endTimes[t] > t);
    if (!form.title.trim() || !form.category || !(Number(form.price) > 0) || !validTimes || !form.days.length) {
      setMessage('Remplissez tous les champs, ajoutez au moins un horaire et cochez au moins un jour.');
      return;
    }
    const film = { title: form.title.trim(), category: form.category, price: Number(form.price), times, endTimes: form.endTimes, days: form.days };
    // Keep booked screenings available when editing the weekly schedule.
    const futureBookings = bookings.filter((b) => b.filmId === editId && new Date(b.date + 'T' + b.time) > new Date());
    const original = films.find((f) => f.id === editId);
    if (futureBookings.some((b) => !film.days.includes(dayOf(b.date)) || !times.includes(b.time) ||
      form.endTimes[b.time] !== (b.endTime || endTimeFor(original, b.time)))) {
      setMessage('Impossible de modifier une séance qui possède des réservations à venir.');
      return;
    }
    const current = assignHalls(films).films;
    const candidate = editId ? current.map((f) => f.id === editId ? { ...f, ...film } : f)
      : [...current, { ...film, id: -1 }];
    const scheduled = assignHalls(candidate);
    const conflicts = scheduled.conflicts;
    if (conflicts.length) {
      setMessage('Les 3 salles sont occupées : ' + conflictLabel(conflicts[0]) + '. Choisissez un autre horaire ou jour.');
      return;
    }
    if (!keepsAssignments(current, scheduled.films)) {
      setMessage('Cette plage déplacerait une séance déjà affectée à une salle. Choisissez une autre plage.');
      return;
    }
    if (form.img) film.img = form.img; // if no image was uploaded, the old one is kept
    dispatch(editId ? updateFilm({ ...film, id: editId }) : addFilm(film));
    setForm(EMPTY);
    setEditId(null);
    setMessage('Film enregistré.');
  };

  // Fill the form with the film to edit
  const edit = (film) => {
    setEditId(film.id);
    setTimeMessage('');
    setForm({ title: film.title, category: film.category, price: film.price, times: [...film.times], endTimes: Object.fromEntries(film.times.map((t) => [t, endTimeFor(film, t)])), img: film.img || '', days: film.days });
    window.scrollTo(0, 0);
  };

  const remove = (id) => {
    if (bookings.some((b) => b.filmId === id && new Date(b.date + 'T' + b.time) > new Date())) {
      setMessage('Impossible de supprimer un film avec des réservations à venir.');
      return;
    }
    dispatch(deleteFilm(id));
    if (id === editId) { setEditId(null); setForm(EMPTY); }
  };

  return (
    <>
      <div className="page-head">
        <h1>Gestion des films</h1>
        <p className="meta">{films.length} films</p>
      </div>

      {/* Add and edit form */}
      <form className="panel" onSubmit={save}>
        <div className="admin-fields">
          <div className="field af-t">
            <label htmlFor="title">Titre</label>
            <input id="title" name="title" placeholder="Titre du film" value={form.title} onChange={change} />
          </div>
          <div className="field">
            <label htmlFor="category">Catégorie</label>
            <select id="category" name="category" value={form.category} onChange={change}>
              <option value="">Choisir</option>
              {categories.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="price">Prix (DH)</label>
            <input id="price" name="price" type="number" min="1" placeholder="40" value={form.price} onChange={change} />
          </div>
          <div className="field" style={{ gridColumn: '1 / -1' }} role="group" aria-labelledby="schedule-label">
            <span id="schedule-label" className="flabel">Horaires</span>
            <div className="range-pickers">
              <TimePicker label="De" value={start} onChange={(value) => { setStart(value); setTimeMessage(''); }} />
              <TimePicker label="À" value={end} allowMidnight onChange={(value) => { setEnd(value); setTimeMessage(''); }} />
              <button type="button" className="btn" style={{ minHeight: 44 }} onClick={addTime}>Ajouter la plage</button>
            </div>
            {timeMessage && <p className="meta" role="status">{timeMessage}</p>}
            <div className="times-list" aria-label="Horaires ajoutés">
              {form.times.map((time) => (
                <button key={time} type="button" className="chip on" aria-label={'Retirer ' + time}
                  onClick={() => removeTime(time)}>{screeningRange(form, time)} ×</button>
              ))}
            </div>
          </div>
          <p className="meta" style={{ gridColumn: '1 / -1' }}>3 salles maximum. Les plages qui se chevauchent utilisent des salles différentes.</p>
          {/* Weekly days */}
          <div className="field" style={{ gridColumn: '1 / -1' }}>
            <span className="flabel">Jours (chaque semaine)</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {DAY_NAMES.map((name, d) => (
                <button type="button" key={name} className={`chip ${form.days.includes(d) ? 'on' : ''}`}
                  aria-pressed={form.days.includes(d)} onClick={() => toggleDay(d)}>{name}</button>
              ))}
            </div>
          </div>

          {/* Poster upload and preview */}
          <div className="field" style={{ gridColumn: '1 / -1' }}>
            <label htmlFor="poster">Affiche (image)</label>
            <input id="poster" type="file" accept="image/*" onChange={upload} style={{ paddingTop: 9 }} />
            {form.img && (
              <div className="poster" style={{ width: 100 }}>
                <img src={getPoster(form.img)} alt="Aperçu de l’affiche" />
              </div>
            )}
          </div>
        </div>
        <div className="admin-actions">
          <button className="btn primary">Enregistrer le film</button>
        </div>
      </form>
      {message && <p className="msg" role="alert">{message}</p>}

      {/* Film list */}
      <div className="admin-rows">
        {films.map((film) => (
          <article key={film.id} className="admin-row">
            <div>
              <h3>{film.title}</h3>
              <p className="admin-row-meta">{film.category} · {film.price} DH · {film.times.map((t) => screeningRange(film, t)).join(', ')} · {film.days.map((d) => DAY_NAMES[d]).join(', ')}</p>
            </div>
            <div className="admin-row-actions">
              <Link className="btn small" to={'/film/' + film.id + '/' + film.times[0]}>Guichet</Link>
              <button className="btn small" onClick={() => edit(film)}>Modifier</button>
              <button className="btn small" onClick={() => remove(film.id)}>Supprimer</button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

function TimePicker({ label, value, onChange, allowMidnight = false }) {
  const hour = value.slice(0, 2);
  const minute = value.slice(3, 5);
  const hours = allowMidnight ? [...HOURS, '24'] : HOURS;
  return (
    <div className="range-picker">
      <span className="flabel">{label}</span>
      <div className="two">
        <div className="field" style={{ flex: 1 }}>
          <label htmlFor={'range-' + label + '-hour'}>Heure</label>
          <select id={'range-' + label + '-hour'} value={hour}
            onChange={(e) => onChange(e.target.value + ':' + (e.target.value === '24' ? '00' : minute))}>
            {hours.map((h) => <option key={h} value={h}>{h} h</option>)}
          </select>
        </div>
        <div className="field" style={{ flex: 1 }}>
          <label htmlFor={'range-' + label + '-minute'}>Minutes</label>
          <select id={'range-' + label + '-minute'} value={minute} disabled={hour === '24'}
            onChange={(e) => onChange(hour + ':' + e.target.value)}>
            {MINUTES.map((m) => <option key={m} value={m}>{m} min</option>)}
          </select>
        </div>
      </div>
    </div>
  );
}