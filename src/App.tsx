import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import TouristApp from './components/TouristApp';
import PoliceApp from './components/PoliceApp';
import RegistrationKiosk from './components/RegistrationKiosk';
import EmergencyInterface from './components/EmergencyInterface';
import LandingPage from './components/LandingPage';
import { mockData } from './services/mockData';
import { MockDataProvider } from './contexts/MockDataContext';

function App() {
  return (
    <MockDataProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/tourist/*" element={<TouristApp />} />
            <Route path="/police/*" element={<PoliceApp />} />
            <Route path="/registration/*" element={<RegistrationKiosk />} />
            <Route path="/emergency/*" element={<EmergencyInterface />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </MockDataProvider>
  );
}

export default App;