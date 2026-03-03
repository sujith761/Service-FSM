// ============================================================
// FSM Pro — Client App Shell (Routes + Layout)
// ============================================================

import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/Layout';
import { useAuth } from './context/AuthContext';
import LoadingSkeleton from '@shared/components/LoadingSkeleton';

// Lazy-loaded pages
const Home = lazy(() => import('./pages/Home'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Categories = lazy(() => import('./pages/Categories'));
const SubCategories = lazy(() => import('./pages/SubCategories'));
const ServicesList = lazy(() => import('./pages/ServicesList'));
const ServiceDetails = lazy(() => import('./pages/ServiceDetails'));
const BookService = lazy(() => import('./pages/BookService'));
const InspectionRequest = lazy(() => import('./pages/InspectionRequest'));
const BookingStatus = lazy(() => import('./pages/BookingStatus'));
const LiveTracking = lazy(() => import('./pages/LiveTracking'));
const PaymentPage = lazy(() => import('./pages/PaymentPage'));
const MyBookings = lazy(() => import('./pages/MyBookings'));
const Profile = lazy(() => import('./pages/Profile'));

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <LoadingSkeleton type="card" count={2} />;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><LoadingSkeleton type="grid" count={6} /></div>}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="categories" element={<Categories />} />
            <Route path="categories/:categoryId" element={<SubCategories />} />
            <Route path="services/:subCategoryId" element={<ServicesList />} />
            <Route path="service/:serviceId" element={<ServiceDetails />} />
            <Route path="book/:serviceId" element={<ProtectedRoute><BookService /></ProtectedRoute>} />
            <Route path="inspect/:serviceId" element={<ProtectedRoute><InspectionRequest /></ProtectedRoute>} />
            <Route path="booking/:bookingId" element={<ProtectedRoute><BookingStatus /></ProtectedRoute>} />
            <Route path="tracking/:bookingId" element={<ProtectedRoute><LiveTracking /></ProtectedRoute>} />
            <Route path="payment/:bookingId" element={<ProtectedRoute><PaymentPage /></ProtectedRoute>} />
            <Route path="my-bookings" element={<ProtectedRoute><MyBookings /></ProtectedRoute>} />
            <Route path="profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          </Route>
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}
