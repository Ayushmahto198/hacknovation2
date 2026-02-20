import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import TopBar from './components/TopBar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { useAuth } from './services/auth.jsx';
import Login from './pages/Login.jsx';
import SuperAdminDashboard from './pages/SuperAdminDashboard.jsx';
import HospitalDashboard from './pages/HospitalDashboard.jsx';
import PatientForm from './pages/PatientForm.jsx';
import PatientDetail from './pages/PatientDetail.jsx';
import PublicEmergency from './pages/PublicEmergency.jsx';
import NotFound from './pages/NotFound.jsx';

const HomeRedirect = () => {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return <Navigate to={user.role === 'super_admin' ? '/super-admin' : '/hospital'} replace />;
};

const App = () => {
  return (
    <div className="app">
      <TopBar />
      <Routes>
        <Route path="/" element={<HomeRedirect />} />
        <Route path="/login" element={<Login />} />
        <Route path="/emergency/:publicId" element={<PublicEmergency />} />

        <Route
          path="/super-admin"
          element={
            <ProtectedRoute roles={['super_admin']}>
              <SuperAdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hospital"
          element={
            <ProtectedRoute roles={['admin', 'super_admin']}>
              <HospitalDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patients/new"
          element={
            <ProtectedRoute roles={['admin', 'super_admin']}>
              <PatientForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patients/:id/edit"
          element={
            <ProtectedRoute roles={['admin', 'super_admin']}>
              <PatientForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patients/:id"
          element={
            <ProtectedRoute roles={['admin', 'super_admin']}>
              <PatientDetail />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default App;
