// This file handles routing: each URL displays a page
import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import AdminRoute from './AdminRoute';
import Home from '../pages/Home';
import Booking from '../pages/Booking';
import Tickets from '../pages/Tickets';
import About from '../pages/About';
import Contact from '../pages/Contact';
import Admin from '../pages/Admin';
import Login from '../pages/Login';
import Register from '../pages/Register';
import ForgotPassword from '../pages/ForgotPassword';

export default function AppRoutes() {
  const { pathname } = useLocation();

  // Scroll to the top when the URL changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Routes>
      {/* Public pages */}
      <Route path="/" element={<Home />} />
      <Route path="/film/:id/:time" element={<Booking />} />
      <Route path="/tickets" element={<Tickets />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />

      {/* Authentication pages */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot" element={<ForgotPassword />} />

      {/* Protected page: admin only */}
      <Route path="/admin" element={<AdminRoute><Admin /></AdminRoute>} />

      {/* Any unknown URL goes back to the home page */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
