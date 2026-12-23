// This file handles category management by the admin (add, edit, delete)
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addCategory, renameCategory, deleteCategory } from '../features/categories/categoriesSlice';
import { updateFilm } from '../features/films/filmsSlice';

export default function CategoryManager() {
  const categories = useSelector((state) => state.categories);
  const films = useSelector((state) => state.films);
  const dispatch = useDispatch();
  const [name, setName] = useState('');
  const [oldName, setOldName] = useState(null); // the category being edited
  const [message, setMessage] = useState('');

  // Add or edit a category
  const save = (e) => {
    e.preventDefault();
    const value = name.trim();
    if (!value || categories.includes(value)) {
      setMessage('Nom vide ou déjà utilisé.');
      return;
    }
    if (oldName) {
      dispatch(renameCategory({ oldName, newName: value }));
      // Also rename the category in the films
      films.filter((f) => f.category === oldName)
        .forEach((f) => dispatch(updateFilm({ id: f.id, category: value })));
    } else {
      dispatch(addCategory(value));
    }
    setName('');
    setOldName(null);
    setMessage('Catégorie enregistrée.');
  };

  // A category that contains films cannot be deleted
  const remove = (category) => {
    if (films.some((f) => f.category === category)) {
      setMessage('Impossible : des films utilisent cette catégorie.');
      return;
    }
    dispatch(deleteCategory(category));
    if (category === oldName) { setOldName(null); setName(''); }
    setMessage('Catégorie supprimée.');
  };

  return (
    <>
      <div className="page-head" style={{ marginTop: 40 }}>
        <h1>Gestion des catégories</h1>
      </div>
      <form className="panel" onSubmit={save}>
        <div className="field">
          <label htmlFor="cname">Nom de la catégorie</label>
          <input id="cname" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="admin-actions">
          <button className="btn primary">Enregistrer la catégorie</button>
        </div>
      </form>
      {message && <p className="msg" role="alert">{message}</p>}
      <div className="admin-rows">
        {categories.map((c) => (
          <article key={c} className="admin-row">
            <h3>{c}</h3>
            <div className="admin-row-actions">
              <button className="btn small" onClick={() => { setOldName(c); setName(c); }}>Modifier</button>
              <button className="btn small" onClick={() => remove(c)}>Supprimer</button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
