// This file protects the admin page
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { ADMIN_EMAIL } from '../features/auth/authSlice';

export default function AdminRoute({ children }) {
  const current = useSelector((state) => state.auth.current);
  // If the user is not the admin, redirect to the login page
  return current === ADMIN_EMAIL ? children : <Navigate to="/login" />;
}
