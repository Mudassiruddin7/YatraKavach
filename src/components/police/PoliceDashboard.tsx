import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, AlertTriangle, Shield, Clock, MapPin, Phone, Activity, TrendingUp, QrCode, BarChart2, Bell, Settings } from 'lucide-react';
import { motion } from 'framer-motion';
import { useMockData } from '../../contexts/MockDataContext';

const PoliceDashboard: React.FC = () => {
  const { tourists, alerts, stats } = useMockData();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const activeAlerts = alerts.filter(alert => alert.status === 'active');
  const highPriorityAlerts = alerts.filter(alert => alert.severity === 'high' && alert.status === 'active');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30">
      {/* Modern Glassmorphic Header */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-gray-200/50 shadow-sm"
      >
        <div className="px-8 py-5">
          <div className="flex items-center justify-between">
            {/* Left: Logo & Title */}
            <div className="flex items-center space-x-4">
              <motion.div 
                whileHover={{ scale: 1.05, rotate: 5 }}
                className="bg-gradient-to-br from-blue-600 to-purple-600 p-3.5 rounded-2xl shadow-lg shadow-blue-500/30"
              >
                <Shield className="w-7 h-7 text-white" />
              </motion.div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  Command Center
                </h1>
                <p className="text-sm text-gray-500">Tourist Safety Monitoring</p>
              </div>
            </div>

            {/* Right: Time, Status & Actions */}
            <div className="flex items-center space-x-6">
              {/* Time Display */}
              <div className="text-right">
                <div className="font-semibold text-lg text-gray-900 tabular-nums">
                  {currentTime.toLocaleTimeString()}
                </div>
                <div className="text-xs text-gray-500">
                  {currentTime.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                </div>
              </div>

              {/* System Status */}
              <div className="flex items-center space-x-2 px-4 py-2 bg-green-50 rounded-full border border-green-200">
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-2 h-2 bg-green-500 rounded-full"
                />
                <span className="text-sm font-medium text-green-700">System Online</span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2.5 hover:bg-gray-100 rounded-xl transition-colors relative"
                >
                  <Bell className="w-5 h-5 text-gray-600" />
                  {activeAlerts.length > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
                  )}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2.5 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <Settings className="w-5 h-5 text-gray-600" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Overview - Apple-style Cards */}
      <div className="px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {/* Card 1: Active Tourists */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="group relative bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
          >
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-blue-100 rounded-2xl group-hover:scale-110 transition-transform">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex items-center gap-1 px-2.5 py-1 bg-green-50 rounded-full">
                  <TrendingUp className="w-3.5 h-3.5 text-green-600" />
                  <span className="text-xs font-semibold text-green-700">+12%</span>
                </div>
              </div>
              
              <div className="mb-1">
                <div className="text-3xl font-bold text-gray-900 tracking-tight">{tourists.length}</div>
              </div>
              <div className="text-sm text-gray-500 font-medium">Active Tourists</div>
              <div className="mt-3 text-xs text-gray-400">vs yesterday</div>
            </div>
          </motion.div>

          {/* Card 2: High Priority Alerts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="group relative bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-red-100 rounded-2xl group-hover:scale-110 transition-transform">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <div className="flex items-center gap-1 px-2.5 py-1 bg-orange-50 rounded-full">
                  <Clock className="w-3.5 h-3.5 text-orange-600" />
                  <span className="text-xs font-semibold text-orange-700">1.8m</span>
                </div>
              </div>
              
              <div className="mb-1">
                <div className="text-3xl font-bold text-gray-900 tracking-tight">{highPriorityAlerts.length}</div>
              </div>
              <div className="text-sm text-gray-500 font-medium">Priority Alerts</div>
              <div className="mt-3 text-xs text-gray-400">avg response time</div>
            </div>
          </motion.div>

          {/* Card 3: Safety Score */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="group relative bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-green-100 rounded-2xl group-hover:scale-110 transition-transform">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex items-center gap-1 px-2.5 py-1 bg-green-50 rounded-full">
                  <TrendingUp className="w-3.5 h-3.5 text-green-600" />
                  <span className="text-xs font-semibold text-green-700">Above</span>
                </div>
              </div>
              
              <div className="mb-1">
                <div className="text-3xl font-bold text-gray-900 tracking-tight">{stats.safetyScore}%</div>
              </div>
              <div className="text-sm text-gray-500 font-medium">Safety Score</div>
              <div className="mt-3 text-xs text-gray-400">target: 95%</div>
            </div>
          </motion.div>

          {/* Card 4: Incidents Resolved */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="group relative bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-purple-100 rounded-2xl group-hover:scale-110 transition-transform">
                  <Activity className="w-6 h-6 text-purple-600" />
                </div>
                <div className="flex items-center gap-1 px-2.5 py-1 bg-blue-50 rounded-full">
                  <Clock className="w-3.5 h-3.5 text-blue-600" />
                  <span className="text-xs font-semibold text-blue-700">Week</span>
                </div>
              </div>
              
              <div className="mb-1">
                <div className="text-3xl font-bold text-gray-900 tracking-tight">{stats.incidentsResolved}</div>
              </div>
              <div className="text-sm text-gray-500 font-medium">Incidents Resolved</div>
              <div className="mt-3 text-xs text-gray-400">this week</div>
            </div>
          </motion.div>
        </div>

        {/* Main Content Grid - Apple-style Layout */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Live Map - Large Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                    <div className="p-2 bg-blue-100 rounded-xl">
                      <MapPin className="w-4 h-4 text-blue-600" />
                    </div>
                    <span>Live Tourist Tracking</span>
                  </h3>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm font-medium text-gray-700 transition-colors"
                  >
                    <BarChart2 className="w-4 h-4 inline mr-2" />
                    View Stats
                  </motion.button>
                </div>
              </div>
              <div className="p-6">
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl h-96 flex items-center justify-center relative overflow-hidden">
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-30">
                    <div className="absolute inset-0" style={{
                      backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(59, 130, 246, 0.15) 1px, transparent 0)',
                      backgroundSize: '40px 40px'
                    }} />
                  </div>
                  
                  {/* Content */}
                  <div className="relative text-center z-10">
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ repeat: Infinity, duration: 3 }}
                    >
                      <MapPin className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                    </motion.div>
                    <p className="text-gray-700 font-medium mb-2">Interactive Map View</p>
                    <p className="text-sm text-gray-500 mb-6">Real-time tourist locations and geo-fence boundaries</p>
                    
                    {/* Zone Stats */}
                    <div className="mt-8 grid grid-cols-3 gap-4 max-w-lg mx-auto">
                      <motion.div 
                        whileHover={{ scale: 1.05 }}
                        className="bg-white rounded-2xl p-4 shadow-sm"
                      >
                        <div className="w-3 h-3 bg-green-500 rounded-full mx-auto mb-2" />
                        <div className="text-xs text-gray-600 font-medium mb-1">Safe Zones</div>
                        <div className="text-2xl text-green-600 font-bold">42</div>
                      </motion.div>
                      <motion.div 
                        whileHover={{ scale: 1.05 }}
                        className="bg-white rounded-2xl p-4 shadow-sm"
                      >
                        <div className="w-3 h-3 bg-yellow-500 rounded-full mx-auto mb-2" />
                        <div className="text-xs text-gray-600 font-medium mb-1">Caution</div>
                        <div className="text-2xl text-yellow-600 font-bold">8</div>
                      </motion.div>
                      <motion.div 
                        whileHover={{ scale: 1.05 }}
                        className="bg-white rounded-2xl p-4 shadow-sm"
                      >
                        <div className="w-3 h-3 bg-red-500 rounded-full mx-auto mb-2" />
                        <div className="text-xs text-gray-600 font-medium mb-1">Alert Zones</div>
                        <div className="text-2xl text-red-600 font-bold">2</div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Sidebar - Alerts & Actions */}
          <div className="space-y-6">
            {/* Active Alerts - Modern Style */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden"
            >
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                    <div className="p-2 bg-red-100 rounded-xl">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                    </div>
                    <span>Active Alerts</span>
                  </h3>
                  {activeAlerts.length > 0 && (
                    <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold">
                      {activeAlerts.length}
                    </span>
                  )}
                </div>
              </div>
              <div className="p-4 space-y-3 max-h-80 overflow-y-auto scrollbar-thin">
                {activeAlerts.slice(0, 5).map((alert, index) => (
                  <motion.div
                    key={alert.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className={`p-4 rounded-2xl border-2 transition-all ${
                      alert.severity === 'high' ? 'border-red-200 bg-red-50 hover:bg-red-100' :
                      alert.severity === 'medium' ? 'border-yellow-200 bg-yellow-50 hover:bg-yellow-100' :
                      'border-blue-200 bg-blue-50 hover:bg-blue-100'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <motion.div 
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ repeat: Infinity, duration: 2 }}
                          className={`w-2 h-2 rounded-full ${
                            alert.severity === 'high' ? 'bg-red-500' :
                            alert.severity === 'medium' ? 'bg-yellow-500' :
                            'bg-blue-500'
                          }`}
                        />
                        <span className="font-semibold text-sm text-gray-900">{alert.type}</span>
                      </div>
                      <span className="text-xs text-gray-500 font-medium">{alert.time}</span>
                    </div>
                    <p className="text-sm text-gray-700 mb-3 leading-relaxed">{alert.message}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500 font-mono bg-white px-2 py-1 rounded-lg">
                        ID: {alert.touristId}
                      </span>
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`px-4 py-1.5 rounded-xl text-xs font-semibold text-white shadow-sm ${
                          alert.severity === 'high' ? 'bg-red-600 hover:bg-red-700' :
                          'bg-blue-600 hover:bg-blue-700'
                        } transition-colors`}
                      >
                        Respond
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Quick Actions - Apple-inspired */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden"
            >
              <div className="p-6 border-b border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
              </div>
              <div className="p-4 space-y-3">
                <Link to="/police/scanner">
                  <motion.div
                    whileHover={{ scale: 1.02, x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white p-4 rounded-2xl transition-all shadow-sm hover:shadow-lg group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-white/20 rounded-xl group-hover:bg-white/30 transition-colors">
                        <QrCode className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold">QR Scanner</div>
                        <div className="text-xs text-green-100">Verify tourist identity</div>
                      </div>
                    </div>
                  </motion.div>
                </Link>

                <Link to="/police/analytics">
                  <motion.div
                    whileHover={{ scale: 1.02, x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white p-4 rounded-2xl transition-all shadow-sm hover:shadow-lg group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-white/20 rounded-xl group-hover:bg-white/30 transition-colors">
                        <Activity className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold">Analytics</div>
                        <div className="text-xs text-purple-100">View detailed insights</div>
                      </div>
                    </div>
                  </motion.div>
                </Link>

                <motion.button
                  whileHover={{ scale: 1.02, x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 text-white p-4 rounded-2xl transition-all shadow-sm hover:shadow-lg group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-white/20 rounded-xl group-hover:bg-white/30 transition-colors">
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="font-semibold">Emergency Broadcast</div>
                      <div className="text-xs text-red-100">Send alert to all tourists</div>
                    </div>
                  </div>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02, x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white p-4 rounded-2xl transition-all shadow-sm hover:shadow-lg group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-white/20 rounded-xl group-hover:bg-white/30 transition-colors">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="font-semibold">Contact Center</div>
                      <div className="text-xs text-blue-100">24/7 support hotline</div>
                    </div>
                  </div>
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PoliceDashboard;