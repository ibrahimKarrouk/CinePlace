// This file handles the top navigation bar
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { ADMIN_EMAIL, logout } from '../features/auth/authSlice';

export default function Navbar() {
  const current = useSelector((state) => state.auth.current);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Highlight the button of the current page
  const active = (...paths) => (paths.includes(pathname) ? 'on' : '');

  // Login / logout button
  const handleAuth = () => {
    if (current) {
      dispatch(logout());
      navigate('/');
    } else {
      navigate('/login');
    }
  };

  return (
    <header>
      <div className="top">
        <button className="brand" onClick={() => navigate('/')}>CinéPlace</button>
        <nav aria-label="Navigation principale">
          <button className={pathname.startsWith('/film/') ? 'on' : active('/')} onClick={() => navigate('/')}>Accueil</button>
          <button className={active('/tickets')} onClick={() => navigate('/tickets')}>Mes billets</button>
          <button className={active('/about')} onClick={() => navigate('/about')}>À propos</button>
          <button className={active('/contact')} onClick={() => navigate('/contact')}>Contact</button>
          {current === ADMIN_EMAIL && (
            <button className={active('/admin')} onClick={() => navigate('/admin')}>Admin</button>
          )}
          <button className={`nav-cta ${current ? '' : active('/login', '/register', '/forgot')}`} onClick={handleAuth}>
            {current ? 'Déconnexion' : 'Connexion'}
          </button>
        </nav>
      </div>
    </header>
  );
}
