import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useParams } from 'react-router-dom';
import Layout from './components/Layout';
import { useAuth } from './context/AuthContext';
import LoadingSkeleton from '@shared/components/LoadingSkeleton';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const JobDetails = lazy(() => import('./pages/JobDetails'));
const ActiveJob = lazy(() => import('./pages/ActiveJob'));
const InspectionVisit = lazy(() => import('./pages/InspectionVisit'));
const OTPVerification = lazy(() => import('./pages/OTPVerification'));
const PaymentCollection = lazy(() => import('./pages/PaymentCollection'));
const JobHistory = lazy(() => import('./pages/JobHistory'));
const Login = lazy(() => import('./pages/Login'));

function JobRedirect() {
  const { bookingId } = useParams();
  return <Navigate to={`/booking/${bookingId}`} replace />;
}

function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <LoadingSkeleton type="card" count={2} />;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <Suspense fallback={<div className="p-6"><LoadingSkeleton type="grid" count={4} /></div>}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Protected><Layout /></Protected>}>
          <Route index element={<Dashboard />} />
          <Route path="booking/:bookingId" element={<JobDetails />} />
          <Route path="job/:bookingId" element={<JobRedirect />} />
          <Route path="active-job" element={<ActiveJob />} />
          <Route path="inspection-visit" element={<InspectionVisit />} />
          <Route path="otp/:bookingId" element={<OTPVerification />} />
          <Route path="payment/:bookingId" element={<PaymentCollection />} />
          <Route path="job-history" element={<JobHistory />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
