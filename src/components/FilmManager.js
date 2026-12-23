// الملف المسؤول عن تسيير الأفلام من طرف الأدمن (إضافة، تعديل، حذف)
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addFilm, updateFilm, deleteFilm } from '../features/films/filmsSlice';

const EMPTY = { title: '', category: '', price: '', times: '' };

export default function FilmManager() {
  const films = useSelector((state) => state.films);
  const categories = useSelector((state) => state.categories);
  const dispatch = useDispatch();
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null); // null = إضافة، غير ذلك = تعديل
  const [message, setMessage] = useState('');

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // حفظ الفيلم بعد التحقق من المعلومات
  const save = (e) => {
    e.preventDefault();
    const times = [...new Set(form.times.split(',').map((t) => t.trim()).filter(Boolean))].sort();
    const validTimes = times.length > 0 && times.every((t) => /^([01]\d|2[0-3]):[0-5]\d$/.test(t));
    if (!form.title.trim() || !form.category || !(Number(form.price) > 0) || !validTimes) {
      setMessage('Remplissez tous les champs. Horaires au format 09:30, 20:00.');
      return;
    }
    const film = { title: form.title.trim(), category: form.category, price: Number(form.price), times };
    dispatch(editId ? updateFilm({ ...film, id: editId }) : addFilm(film));
    setForm(EMPTY);
    setEditId(null);
    setMessage('Film enregistré.');
  };

  // ملء الاستمارة بمعلومات الفيلم المراد تعديله
  const edit = (film) => {
    setEditId(film.id);
    setForm({ title: film.title, category: film.category, price: film.price, times: film.times.join(', ') });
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

      {/* استمارة الإضافة والتعديل */}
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
        </div>
        <div className="admin-actions">
          <button className="btn primary">Enregistrer le film</button>
        </div>
      </form>
      {message && <p className="msg" role="alert">{message}</p>}

      {/* لائحة الأفلام */}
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
