import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import PoliceDashboard from './police/PoliceDashboard';
import QRScanner from './police/QRScanner';
import EnhancedAnalytics from './police/EnhancedAnalytics';

const PoliceApp: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900">
      <Routes>
        <Route path="/dashboard" element={<PoliceDashboard />} />
        <Route path="/scanner" element={<QRScanner />} />
        <Route path="/analytics" element={<EnhancedAnalytics />} />
        <Route path="*" element={<Navigate to="/police/dashboard" replace />} />
      </Routes>
    </div>
  );
};

export default PoliceApp;