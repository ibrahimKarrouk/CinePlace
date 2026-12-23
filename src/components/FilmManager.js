// This file handles film management by the admin (add, edit, delete)
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addFilm, updateFilm, deleteFilm } from '../features/films/filmsSlice';
import { getPoster } from '../utils/posters';
import { resizeImage } from '../utils/resizeImage';

const EMPTY = { title: '', category: '', price: '', times: '', img: '' };

export default function FilmManager() {
  const films = useSelector((state) => state.films);
  const categories = useSelector((state) => state.categories);
  const dispatch = useDispatch();
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null); // null = adding, otherwise = editing
  const [message, setMessage] = useState('');

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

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
    const times = [...new Set(form.times.split(',').map((t) => t.trim()).filter(Boolean))].sort();
    const validTimes = times.length > 0 && times.every((t) => /^([01]\d|2[0-3]):[0-5]\d$/.test(t));
    if (!form.title.trim() || !form.category || !(Number(form.price) > 0) || !validTimes) {
      setMessage('Remplissez tous les champs. Horaires au format 09:30, 20:00.');
      return;
    }
    const film = { title: form.title.trim(), category: form.category, price: Number(form.price), times };
    if (form.img) film.img = form.img; // if no image was uploaded, the old one is kept
    dispatch(editId ? updateFilm({ ...film, id: editId }) : addFilm(film));
    setForm(EMPTY);
    setEditId(null);
    setMessage('Film enregistré.');
  };

  // Fill the form with the film to edit
  const edit = (film) => {
    setEditId(film.id);
    setForm({ title: film.title, category: film.category, price: film.price, times: film.times.join(', '), img: film.img || '' });
    window.scrollTo(0, 0);
  };

  const remove = (id) => {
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
          <div className="field af-h">
            <label htmlFor="times">Horaires</label>
            <input id="times" name="times" placeholder="14:00, 20:30" value={form.times} onChange={change} />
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
              <p className="admin-row-meta">{film.category} · {film.price} DH · {film.times.join(', ')}</p>
            </div>
            <div className="admin-row-actions">
              <button className="btn small" onClick={() => edit(film)}>Modifier</button>
              <button className="btn small" onClick={() => remove(film.id)}>Supprimer</button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
