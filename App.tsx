
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { UserStatus } from './types';
import LandingPage from './components/LandingPage';
import Layout from './components/Layout';
import Discover from './components/Discover';
import AllJourneys from './components/AllJourneys';
import Trips from './components/Trips';
import Community from './components/Community';
import Concierge from './components/Concierge';
import TripDetail from './components/TripDetail';
import Profile from './components/Profile';
import PaymentEscrow from './components/PaymentEscrow';

const AppContent: React.FC = () => {
  const navigate = useNavigate();
  const [userStatus, setUserStatus] = useState<UserStatus>(UserStatus.UNAUTHENTICATED);
  const [landingView, setLandingView] = useState<'hero' | 'login' | 'signup' | 'invite'>('hero');

  const handleAuthSuccess = (status: UserStatus = UserStatus.VERIFIED) => {
    setUserStatus(status);
    setLandingView('hero'); // Reset for next unauthenticated visit
    navigate('/');
  };

  const handleLogout = () => {
    setUserStatus(UserStatus.UNAUTHENTICATED);
    setLandingView('hero');
    navigate('/');
  };

  const handleGoToSignup = () => {
    setUserStatus(UserStatus.UNAUTHENTICATED);
    setLandingView('signup');
    navigate('/');
  };

  return (
    <Routes>
      {userStatus === UserStatus.UNAUTHENTICATED ? (
        <Route path="*" element={<LandingPage onAuthSuccess={handleAuthSuccess} initialView={landingView} />} />
      ) : (
        <Route element={<Layout userStatus={userStatus} />}>
          <Route path="/" element={<Discover userStatus={userStatus} onApplyAccess={handleGoToSignup} />} />
          <Route path="/journeys" element={<AllJourneys userStatus={userStatus} onApplyAccess={handleGoToSignup} />} />
          <Route path="/trips" element={<Trips userStatus={userStatus} onApplyAccess={handleGoToSignup} />} />
          <Route path="/trip/:id" element={<TripDetail />} />
          <Route path="/payment/:id" element={<PaymentEscrow />} />
          {userStatus !== UserStatus.GUEST && (
            <Route path="/community" element={<Community />} />
          )}
          <Route path="/concierge" element={<Concierge />} />
          <Route path="/profile" element={<Profile onLogout={handleLogout} />} />
          <Route path="/profile/:id" element={<Profile onLogout={handleLogout} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      )}
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

export default App;
