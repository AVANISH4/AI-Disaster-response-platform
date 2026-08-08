import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { RoleSwitcher } from './components/RoleSwitcher';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { SOSButton } from './components/SOSButton';

import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/AuthPages';
import { DashboardPage } from './pages/DashboardPage';
import { AIDetectorPage } from './pages/AIDetectorPage';
import { LiveMapPage } from './pages/LiveMapPage';
import { IncidentReportPage } from './pages/IncidentReportPage';
import { AIChatbotPage } from './pages/AIChatbotPage';
import { ResourceManagementPage } from './pages/ResourceManagementPage';
import { VolunteerPortalPage } from './pages/VolunteerPortalPage';
import { HospitalPortalPage } from './pages/HospitalPortalPage';
import { PoliceFirePortalsPage } from './pages/PoliceFirePortalsPage';
import { AdminPanelPage } from './pages/AdminPanelPage';
import { AIPredictionsPage } from './pages/AIPredictionsPage';
import { ReportsPage } from './pages/ReportsPage';
import { socketService } from './services/socket';

export const App: React.FC = () => {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  useEffect(() => {
    socketService.connect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans selection:bg-red-500 selection:text-white">
      {/* Interactive Top Role Selector Bar for instant multi-role testing */}
      <RoleSwitcher />

      {/* Main Navbar */}
      <Navbar />

      {/* Main Body */}
      {isLanding ? (
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
          </Routes>
        </main>
      ) : (
        <div className="flex flex-1">
          <Sidebar />
          <main className="flex-1 overflow-x-hidden min-h-[calc(100vh-4rem)] pb-16">
            <Routes>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/ai-detector" element={<AIDetectorPage />} />
              <Route path="/map" element={<LiveMapPage />} />
              <Route path="/report-incident" element={<IncidentReportPage />} />
              <Route path="/chatbot" element={<AIChatbotPage />} />
              <Route path="/resources" element={<ResourceManagementPage />} />
              <Route path="/portal/volunteer" element={<VolunteerPortalPage />} />
              <Route path="/portal/hospital" element={<HospitalPortalPage />} />
              <Route path="/portal/first-responders" element={<PoliceFirePortalsPage />} />
              <Route path="/admin" element={<AdminPanelPage />} />
              <Route path="/ai-predictions" element={<AIPredictionsPage />} />
              <Route path="/reports" element={<ReportsPage />} />
              <Route path="/login" element={<LoginPage />} />
            </Routes>
          </main>
        </div>
      )}

      {/* Floating Emergency SOS Action Button */}
      <SOSButton />
    </div>
  );
};

export default App;
