import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import PublicLayout from './components/PublicLayout';
import AdminLayout from './components/AdminLayout';
import LandingPage from './pages/LandingPage';
import StudentHubPage from './pages/StudentHubPage';
import EventDetailsPage from './pages/EventDetailsPage';
import AboutPage from './pages/AboutPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import CreateEvent from './pages/admin/CreateEvent';
import PollsPage from './pages/admin/PollsPage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/hub" element={<StudentHubPage />} />
          <Route path="/events/:id" element={<EventDetailsPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="create-event" element={<CreateEvent />} />
          <Route path="polls" element={<PollsPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;