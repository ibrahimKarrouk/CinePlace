// This file handles creating a new account
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { register } from '../features/auth/authSlice';

export default function Register() {
  const users = useSelector((state) => state.auth.users);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // This part validates the fields then creates the account
  const handleSubmit = (e) => {
    e.preventDefault();
    const email = form.email.trim();
    if (!form.name.trim() || !email.includes('@') || !form.password) return setError('Remplissez tous les champs.');
    if (users[email]) return setError('Ce compte existe déjà.');
    dispatch(register({ email, password: form.password }));
    navigate('/login');
  };

  return (
    <section id="register" className="on enter">
      <div className="box">
        <h1>Inscription</h1>
        <form className="form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="name">Nom</label>
            <input id="name" name="name" placeholder="Votre nom" value={form.name} onChange={change} />
          </div>
          <div className="field">
            <label htmlFor="email">E-mail</label>
            <input id="email" name="email" type="email" placeholder="vous@exemple.ma" value={form.email} onChange={change} />
          </div>
          <div className="field">
            <label htmlFor="password">Mot de passe</label>
            <input id="password" name="password" type="password" placeholder="Choisissez un mot de passe" value={form.password} onChange={change} />
          </div>
          {error && <p className="hint" role="alert">{error}</p>}
          <button className="btn primary">Créer le compte</button>
        </form>
      </div>
    </section>
  );
}
