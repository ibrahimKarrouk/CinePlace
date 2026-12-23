// الملف المسؤول عن حماية صفحة الأدمن
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { ADMIN_EMAIL } from '../features/auth/authSlice';

export default function AdminRoute({ children }) {
  const current = useSelector((state) => state.auth.current);
  // إذا لم يكن المستخدم هو الأدمن نرسله إلى صفحة الدخول
  return current === ADMIN_EMAIL ? children : <Navigate to="/login" />;
}
