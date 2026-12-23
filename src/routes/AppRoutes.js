// الملف المسؤول عن الروتينغ: كل رابط يعرض صفحة معينة
import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import AdminRoute from './AdminRoute';
import Home from '../pages/Home';
import Booking from '../pages/Booking';
import Tickets from '../pages/Tickets';
import About from '../pages/About';
import Admin from '../pages/Admin';
import Login from '../pages/Login';
import Register from '../pages/Register';
import ForgotPassword from '../pages/ForgotPassword';

export default function AppRoutes() {
  const { pathname } = useLocation();

  // الصعود إلى أعلى الصفحة عند تغيير الرابط
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Routes>
      {/* صفحات عامة */}
      <Route path="/" element={<Home />} />
      <Route path="/film/:id/:time" element={<Booking />} />
      <Route path="/tickets" element={<Tickets />} />
      <Route path="/about" element={<About />} />

      {/* صفحات المصادقة */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot" element={<ForgotPassword />} />

      {/* صفحة محمية: للأدمن فقط */}
      <Route path="/admin" element={<AdminRoute><Admin /></AdminRoute>} />

      {/* أي رابط خاطئ يرجع إلى الرئيسية */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
