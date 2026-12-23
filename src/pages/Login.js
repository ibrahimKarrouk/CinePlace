// هذا الملف مسؤول عن تسجيل الدخول
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { ADMIN_EMAIL, login } from '../features/auth/authSlice';

export default function Login() {
  const users = useSelector((state) => state.auth.users);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // الجزء المسؤول عن التحقق من البريد وكلمة السر
  const handleSubmit = (e) => {
    e.preventDefault();
    const mail = email.trim();
    if (!password || users[mail] !== password) {
      setError('E-mail ou mot de passe incorrect.');
      return;
    }
    dispatch(login(mail));
    navigate(mail === ADMIN_EMAIL ? '/admin' : '/');
  };

  // الجزء المسؤول عن شكل الاستمارة
  return (
    <section id="login" className="on enter">
      <div className="box">
        <h1>Connexion</h1>
        <form className="form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="email">E-mail</label>
            <input id="email" type="email" placeholder="vous@exemple.ma" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="password">Mot de passe</label>
            <input id="password" type="password" placeholder="Votre mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <button className="btn primary">Se connecter</button>
        </form>
        <p className="hint" role="alert">{error || 'Démo : client1@cine.ma / 1111, client2@cine.ma / 2222, admin@cine.ma / admin123'}</p>
        {/* روابط التسجيل ونسيان كلمة السر */}
        <div className="box-links">
          <Link className="link" to="/register">Créer un compte</Link>
          <Link className="link" to="/forgot">Mot de passe oublié ?</Link>
        </div>
      </div>
    </section>
  );
}
