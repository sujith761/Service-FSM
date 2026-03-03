import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import { useAuth } from './context/AuthContext';
import LoadingSkeleton from '@shared/components/LoadingSkeleton';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Categories = lazy(() => import('./pages/Categories'));
const SubCategories = lazy(() => import('./pages/SubCategories'));
const Services = lazy(() => import('./pages/Services'));
const Technicians = lazy(() => import('./pages/Technicians'));
const Bookings = lazy(() => import('./pages/Bookings'));
const Reports = lazy(() => import('./pages/Reports'));
const Login = lazy(() => import('./pages/Login'));

function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <LoadingSkeleton type="card" count={2} />;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <Suspense fallback={<LoadingSkeleton type="grid" count={4} />}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Protected><Layout /></Protected>}>
          <Route index element={<Dashboard />} />
          <Route path="categories" element={<Categories />} />
          <Route path="subcategories" element={<SubCategories />} />
          <Route path="services" element={<Services />} />
          <Route path="technicians" element={<Technicians />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="booking/:bookingId" element={<Bookings />} />
          <Route path="reports" element={<Reports />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
