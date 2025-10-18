import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  AlertTriangle, 
  UserCheck, 
  MapPin, 
  Wifi, 
  Battery, 
  Signal, 
  Eye,
  Bell,
  Navigation,
  Sun,
  Layers,
  Search,
  Users,
  Menu,
  Lock
} from 'lucide-react';
import '../InteractivePhoneDemo.css'; // Reuse the same CSS

interface EnhancedMobileAppMockupProps {
  darkMode?: boolean;
  safetyScore?: number;
  onReport?: () => void;
  onViewMap?: () => void;
  className?: string;
  userMode?: 'tourist' | 'authority';
}

const EnhancedMobileAppMockup: React.FC<EnhancedMobileAppMockupProps> = ({
  safetyScore = 99.8,
  onReport,
  onViewMap,
  className = '',
  userMode = 'tourist'
}) => {
  const [activeView, setActiveView] = useState<'map' | 'panic' | 'id' | 'alerts'>('map');
  const [isLoaded, setIsLoaded] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  // Initialize demo
  useEffect(() => {
    setIsLoaded(true);
    
    // Show tooltip briefly
    setShowTooltip(true);
    const timer = setTimeout(() => setShowTooltip(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleViewChange = (view: 'map' | 'panic' | 'id' | 'alerts') => {
    setActiveView(view);
    setShowTooltip(false);
    
    // Call appropriate callback based on view
    if (view === 'panic' && onReport) {
      onReport();
    } else if (view === 'map' && onViewMap) {
      onViewMap();
    }
  };

  const renderMapView = () => (
    <div className="absolute inset-0 bg-gray-950">
      {/* App Header - Different design for authority vs tourist */}
      <div className="absolute top-10 left-0 right-0 z-[100] backdrop-blur-xl px-4 py-3 flex justify-between items-center border-b shadow-lg"
           style={{
             background: userMode === 'authority' 
               ? 'linear-gradient(135deg, rgba(15, 23, 42, 0.9), rgba(30, 41, 59, 0.9))'
               : 'rgba(0, 0, 0, 0.9)',
             borderColor: userMode === 'authority' ? 'rgba(148, 163, 184, 0.5)' : 'rgba(75, 85, 99, 0.5)'
           }}>
        <div className="flex items-center">
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-lg ${
            userMode === 'authority' 
              ? 'bg-gradient-to-br from-slate-600 to-slate-800'
              : 'bg-gradient-to-br from-emerald-500 to-cyan-500'
          }`}>
            <Shield className="w-4 h-4 text-white" />
          </div>
          <div className="ml-2">
            <h3 className="text-white font-semibold text-sm">
              {userMode === 'authority' ? 'YatraKavach Command' : 'YatraKavach'}
            </h3>
            <p className={`text-[10px] leading-tight ${
              userMode === 'authority' ? 'text-slate-400' : 'text-emerald-400'
            }`}>
              {userMode === 'authority' ? 'Monitoring active' : 'Protection active'}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          {userMode === 'authority' && (
            <>
              <button className="w-7 h-7 rounded-full bg-red-500/20 flex items-center justify-center hover:bg-red-500/30 transition-colors border border-red-500/40">
                <AlertTriangle className="w-4 h-4 text-red-400" />
              </button>
              <button className="w-7 h-7 rounded-full bg-blue-500/20 flex items-center justify-center hover:bg-blue-500/30 transition-colors border border-blue-500/40">
                <Users className="w-4 h-4 text-blue-400" />
              </button>
            </>
          )}
          <button className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
            <Search className="w-4 h-4 text-white/70" />
          </button>
          <button className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
            <Menu className="w-4 h-4 text-white/70" />
          </button>
        </div>
      </div>

      <div className="h-full relative pt-0">
        {/* Safety score card */}
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="absolute top-14 left-4 right-4 bg-gradient-to-br from-emerald-950/60 to-emerald-900/40 backdrop-blur-lg rounded-xl p-3 z-[70] border border-emerald-600/30 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <p className="text-emerald-300 text-xs font-medium">Real-time Safety Assessment</p>
              </div>
              <p className="text-white text-lg font-bold mt-1">{safetyScore}<span className="text-sm text-white/70">%</span></p>
            </div>
            <div className="relative w-12 h-12">
              <div className="absolute inset-0 rounded-full border-2 border-gray-700/50"></div>
              <svg className="absolute inset-0 w-full h-full -rotate-90">
                <circle
                  cx="50%"
                  cy="50%"
                  r="45%"
                  fill="none" 
                  stroke={safetyScore > 90 ? "#10b981" : safetyScore > 70 ? "#f59e0b" : "#dc2626"}
                  strokeWidth="3"
                  strokeDasharray="100"
                  strokeDashoffset={100 - safetyScore}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <Shield className="w-5 h-5 text-emerald-400" />
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-2 mt-3">
            <div className="bg-white/5 backdrop-blur-sm rounded-lg p-2 text-center border border-white/10">
              <p className="text-white/60 text-xs mb-0.5">Location</p>
              <p className="text-white text-xs font-medium">Shillong</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-lg p-2 text-center border border-white/10">
              <p className="text-white/60 text-xs mb-0.5">Nearby</p>
              <p className="text-white text-xs font-medium">4 Tourists</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-lg p-2 text-center border border-white/10">
              <p className="text-white/60 text-xs mb-0.5">Alerts</p>
              <p className="text-emerald-400 text-xs font-medium">None</p>
            </div>
          </div>
        </motion.div>

        <div className="h-full pt-28 flex flex-col"> 
          {/* Map placeholder - stylized to look like a map */}
          <div className="flex-1 bg-gray-900 relative">
            <div className="absolute inset-0 opacity-40">
              {/* Map grid pattern */}
              <div className="h-full w-full" style={{ 
                backgroundImage: `
                  linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), 
                  linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
                backgroundSize: '20px 20px'
              }}></div>
            </div>
            
            {/* User location marker */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="w-4 h-4 bg-blue-500 rounded-full animate-pulse"></div>
                <div className="absolute -inset-2 bg-blue-500/30 rounded-full animate-ping opacity-75"></div>
              </div>
            </div>
            
            {/* Safe zone */}
            <div className="absolute top-[40%] left-[45%] w-32 h-32 rounded-full border-2 border-green-500/50 border-dashed bg-green-500/10"></div>
            
            {/* Risk zone */}
            <div className="absolute bottom-[35%] right-[40%] w-24 h-24 rounded-full border-2 border-red-500/50 border-dashed bg-red-500/10"></div>
            
            {/* Controls */}
            <div className="absolute bottom-4 right-4 z-[1000] flex flex-col space-y-2">
              <motion.div 
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 bg-black/70 backdrop-blur-lg rounded-full flex items-center justify-center border border-white/20 shadow-lg"
              >
                <Layers className="w-5 h-5 text-white" />
              </motion.div>
              <motion.div 
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 bg-black/70 backdrop-blur-lg rounded-full flex items-center justify-center border border-white/20 shadow-lg"
              >
                <Navigation className="w-5 h-5 text-white" />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPanicView = () => (
    <div className="absolute inset-0 bg-gradient-to-br from-red-950 to-red-900 flex flex-col items-center justify-center p-6">
      {/* Animated background for emergency state */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-gradient-radial from-red-500/30 to-transparent rounded-full transform scale-150"
          style={{ transformOrigin: 'center' }}
        />
        {Array.from({ length: 3 }).map((_, i) => (
          <motion.div 
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: [0, 1.5, 2], 
              opacity: [0, 0.5, 0]
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              delay: i * 0.6,
              ease: "easeOut" 
            }}
            className="absolute top-1/2 left-1/2 w-40 h-40 bg-red-500/20 rounded-full"
            style={{ x: '-50%', y: '-50%' }}
          />
        ))}
      </div>

      <motion.div 
        className="flex flex-col items-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-8 text-center">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-red-500 to-red-700 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-red-900/50 border-2 border-red-400/50">
            <AlertTriangle className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-white font-bold text-2xl mb-3">Emergency SOS</h3>
          <p className="text-red-200/90 text-base mb-2">Press and hold for 3 seconds</p>
          <p className="text-red-300/70 text-xs">Authorities will be dispatched to your location</p>
        </div>
        
        <div className="w-full max-w-xs">
          {/* Main panic button */}
          <button
            className="panic-button mx-auto mb-8 w-28 h-28 bg-gradient-to-br from-red-500 to-red-700 rounded-full flex items-center justify-center shadow-xl transition-all"
            aria-label="Emergency panic button - press and hold for 3 seconds"
          >
            <div className="absolute inset-1 rounded-full bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center">
              <AlertTriangle className="w-12 h-12 text-white" />
            </div>
          </button>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20 mb-4">
            <div className="flex items-center gap-3">
              <Lock className="w-5 h-5 text-white/70" />
              <div>
                <p className="text-white font-medium text-sm">Privacy Protected</p>
                <p className="text-white/70 text-xs">Your data stays on device</p>
              </div>
            </div>
          </div>
          
          <p className="text-red-300/80 text-xs text-center bg-red-950/50 rounded-lg py-2 px-4 border border-red-800/30">
            Demo Mode - No actual emergency services will be contacted
          </p>
        </div>
      </motion.div>
    </div>
  );

  const renderIDView = () => (
    <div className="absolute inset-0 bg-gradient-to-br from-blue-950 to-indigo-900 p-4">
      {/* Enhanced header with wave pattern */}
      <div className="relative mb-6 rounded-xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-80"></div>
        <div className="absolute inset-0">
          <svg viewBox="0 0 400 100" preserveAspectRatio="none" className="w-full h-full">
            <path d="M0,50 C150,120 250,0 400,60 L400,0 L0,0 Z" fill="rgba(255,255,255,0.1)"></path>
            <path d="M0,50 C150,120 250,0 400,60 L400,100 L0,100 Z" fill="rgba(0,0,0,0.1)" transform="translate(0,20)"></path>
          </svg>
        </div>
        
        <div className="relative p-6 pt-7 pb-5 text-center">
          <div className="flex items-center justify-center mb-3">
            <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-xl flex items-center justify-center mr-2">
              <UserCheck className="w-6 h-6 text-white" />
            </div>
            <div className="h-8 w-[1px] bg-white/20 mx-3"></div>
            <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-xl flex items-center justify-center ml-2">
              <Shield className="w-6 h-6 text-white" />
            </div>
          </div>
          
          <h3 className="text-white font-bold text-xl mb-1">Digital Travel ID</h3>
          <div className="flex items-center justify-center gap-2">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
            <p className="text-blue-100 text-xs">Blockchain Verified • Secure</p>
          </div>
        </div>
      </div>

      {/* Enhanced ID Card */}
      <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl p-5 border border-white/10 shadow-lg mb-5">
        <div className="flex items-start mb-4">
          {/* User avatar */}
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-lg overflow-hidden mr-4 border border-white/20 flex items-center justify-center">
            <Users className="w-10 h-10 text-indigo-300/70" />
          </div>
          
          {/* User info */}
          <div className="flex-1">
            <h4 className="text-white font-bold text-lg">Demo User</h4>
            <p className="text-blue-300/80 text-xs mb-2">Tourist • English Speaker</p>
            <div className="flex items-center gap-1.5">
              <div className="px-2 py-0.5 bg-emerald-500/20 rounded text-xs text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
                Verified
              </div>
              <div className="px-2 py-0.5 bg-blue-500/20 rounded text-xs text-blue-300 border border-blue-500/30">
                Premium
              </div>
            </div>
          </div>
        </div>
        
        {/* ID details with enhanced styling */}
        <div className="space-y-3 text-sm bg-black/20 rounded-xl p-3 border border-white/10">
          <div className="flex justify-between">
            <span className="text-blue-200/70">ID Number:</span>
            <span className="text-white font-mono">YK-2425-392</span>
          </div>
          <div className="flex justify-between">
            <span className="text-blue-200/70">Issued:</span>
            <span className="text-white">Sep 15, 2025</span>
          </div>
          <div className="flex justify-between">
            <span className="text-blue-200/70">Expires:</span>
            <span className="text-white">Dec 31, 2025</span>
          </div>
          <div className="flex justify-between">
            <span className="text-blue-200/70">Emergency:</span>
            <span className="text-white font-mono text-xs">+91-8XXXXXXX42</span>
          </div>
        </div>
      </div>

      {/* QR Code section with tap animation */}
      <motion.div 
        className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl p-4 border border-white/10 text-center relative overflow-hidden"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" className="absolute inset-0">
            <pattern id="pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect x="0" y="0" width="4" height="4" fill="currentColor" />
            </pattern>
            <rect x="0" y="0" width="100%" height="100%" fill="url(#pattern)" />
          </svg>
        </div>
        
        <div className="relative">
          <div className="w-28 h-28 bg-white rounded-lg mx-auto mb-3 p-2 shadow-inner flex items-center justify-center">
            <div className="w-full h-full bg-gradient-to-br from-blue-100 to-white rounded grid grid-cols-5 grid-rows-5 gap-0.5">
              {Array.from({ length: 25 }).map((_, i) => (
                <div 
                  key={i} 
                  className={`${Math.random() > 0.7 ? 'bg-blue-900' : 'bg-transparent'}`}
                ></div>
              ))}
            </div>
          </div>
          <h4 className="text-white font-bold text-sm mb-1">YatraKavach Secure ID</h4>
          <p className="text-blue-200/80 text-xs mb-2">Tap to share with authorities</p>
          <div className="flex justify-center items-center gap-3 mt-2">
            <div className="px-2 py-0.5 bg-indigo-500/20 rounded-full text-xs text-indigo-300 flex items-center gap-1.5">
              <Lock className="w-3 h-3" />
              <span>End-to-End Encrypted</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );

  const renderAlertsView = () => (
    <div className="absolute inset-0 bg-gradient-to-br from-amber-950 to-orange-950 p-5">
      {/* Enhanced header with notification icon */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-white font-bold text-xl">Safety Alerts</h3>
          <p className="text-amber-200/80 text-xs">Real-time safety updates</p>
        </div>
        <div className="relative">
          <div className="w-10 h-10 bg-gradient-to-br from-amber-500/30 to-orange-500/30 rounded-full flex items-center justify-center backdrop-blur-lg border border-amber-500/40">
            <Bell className="w-5 h-5 text-amber-300" />
          </div>
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border border-emerald-700 flex items-center justify-center">
            <span className="text-white text-[8px] font-bold">2</span>
          </div>
        </div>
      </div>

      {/* Notification filter tabs */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-1 no-scrollbar">
        <div className="px-3 py-1 bg-amber-500/30 backdrop-blur-sm rounded-full border border-amber-500/40 text-white text-xs whitespace-nowrap">
          All Alerts
        </div>
        <div className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white/70 text-xs whitespace-nowrap">
          Safety
        </div>
        <div className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white/70 text-xs whitespace-nowrap">
          Weather
        </div>
        <div className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white/70 text-xs whitespace-nowrap">
          Traffic
        </div>
      </div>

      {/* Alert cards with enhanced styling */}
      <div className="space-y-4 overflow-y-auto pb-4 max-h-[340px] pr-1 custom-scrollbar">
        {/* Safety alert - good status */}
        <motion.div 
          className="bg-gradient-to-br from-emerald-900/40 to-emerald-800/30 backdrop-blur-xl rounded-xl overflow-hidden shadow-lg border border-emerald-500/30"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="p-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center">
                <Shield className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></div>
                  <p className="text-emerald-300 text-xs font-medium">SAFETY STATUS</p>
                </div>
                <p className="text-white font-bold text-base">Area Clear & Safe</p>
              </div>
            </div>
            <div className="mt-2 border-t border-emerald-500/20 pt-2">
              <p className="text-white/90 text-xs">No active safety concerns in your current location. Safe zones have been updated on your map.</p>
            </div>
          </div>
          <div className="bg-emerald-900/50 px-3 py-1.5 flex justify-between items-center">
            <p className="text-emerald-200/80 text-xs">Updated 5 minutes ago</p>
            <span className="text-xs text-white/60">YatraKavach AI</span>
          </div>
        </motion.div>

        {/* Weather alert - warning */}
        <motion.div 
          className="bg-gradient-to-br from-amber-900/40 to-amber-800/30 backdrop-blur-xl rounded-xl overflow-hidden shadow-lg border border-amber-500/30"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="p-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-500/20 rounded-full flex items-center justify-center">
                <Sun className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse"></div>
                  <p className="text-amber-300 text-xs font-medium">WEATHER ADVISORY</p>
                </div>
                <p className="text-white font-bold text-base">Rain Expected</p>
              </div>
            </div>
            <div className="mt-2 border-t border-amber-500/20 pt-2 space-y-2">
              <p className="text-white/90 text-xs">Light to moderate rainfall expected this evening (6-9 PM). Plan indoor activities during this time.</p>
            </div>
          </div>
          <div className="bg-amber-900/50 px-3 py-1.5 flex justify-between items-center">
            <p className="text-amber-200/80 text-xs">Updated 20 minutes ago</p>
            <span className="text-xs text-white/60">MET Department</span>
          </div>
        </motion.div>
      </div>

      {/* Enhanced footer with settings button */}
      <div className="mt-4 flex justify-between items-center">
        <p className="text-white/60 text-xs">Location-based alerts enabled</p>
        <div className="px-2.5 py-1.5 bg-white/10 backdrop-blur-sm rounded-full flex items-center gap-1.5 border border-white/20">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
          <p className="text-white text-xs">Active</p>
        </div>
      </div>
    </div>
  );

  const renderCurrentView = () => {
    switch (activeView) {
      case 'panic': return renderPanicView();
      case 'id': return renderIDView();
      case 'alerts': return renderAlertsView();
      default: return renderMapView();
    }
  };

  return (
    <div className={`relative flex justify-center ${className}`}>
      {/* Interactive tooltip */}
      {showTooltip && isLoaded && (
        <div className="demo-tooltip absolute -top-16 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-blue-500 text-white rounded-xl px-5 py-2.5 shadow-xl border border-white/20 z-[100]">
          <div className="flex items-center gap-2">
            <Eye className="w-5 h-5 text-white animate-pulse" />
            <span className="text-white text-sm font-medium">Interactive Mockup</span>
          </div>
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-emerald-500 rotate-45"></div>
        </div>
      )}

      {/* Enhanced iPhone 15 Pro Frame */}
      <div className="relative">
        {/* Dynamic light reflections */}
        <div className="absolute -inset-10 bg-gradient-to-br from-blue-500/20 via-transparent to-emerald-500/20 blur-3xl opacity-50 animate-pulse-slow rounded-full -z-10"></div>
        
        {/* Phone bezel and frame - enhanced with more realistic details */}
        <div className="phone-frame relative w-[300px] h-[620px] bg-[#1A1A1A] rounded-[2.8rem] p-3 overflow-visible">
          {/* Side buttons */}
          <div className="absolute -left-[2px] top-28 w-[4px] h-12 bg-[#0F0F0F] rounded-l-xl"></div>
          <div className="absolute -left-[2px] top-44 w-[4px] h-16 bg-[#0F0F0F] rounded-l-xl"></div>
          <div className="absolute -right-[2px] top-32 w-[4px] h-10 bg-[#0F0F0F] rounded-r-xl"></div>
          
          {/* Dynamic Island */}
          <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-[80px] h-[12px] bg-black rounded-full z-[60]">
            <div className="absolute left-[15px] top-1/2 transform -translate-y-1/2 w-[4px] h-[4px] bg-[#252525] rounded-full"></div>
            <div className="absolute right-[12px] top-1/2 transform -translate-y-1/2 w-[8px] h-[8px] bg-[#252525] rounded-full"></div>
          </div>
          
          {/* Screen container with better border radius and inner shadow */}
          <div className="phone-screen w-full h-full bg-black rounded-[2.5rem] overflow-hidden relative shadow-inner">
            {/* Status bar with blur effect */}
            <div className="status-bar absolute top-0 left-0 right-0 bg-black/70 backdrop-blur-md z-[50] px-6 pt-3 pb-1">
              <div className="flex justify-between items-center text-white text-xs">
                <span className="font-semibold">9:41</span>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 flex items-center justify-center">
                    <Signal className="w-full h-full" />
                  </div>
                  <div className="w-4 h-4 flex items-center justify-center">
                    <Wifi className="w-full h-full" />
                  </div>
                  <div className="w-5 h-4 flex items-center justify-center">
                    <Battery className="w-full h-full" />
                  </div>
                </div>
              </div>
            </div>

            {/* Main content area with improved padding */}
            <div className="pt-10 pb-24 h-full relative">
              {/* Dynamic content with improved transitions */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeView}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="h-full"
                >
                  {renderCurrentView()}
                </motion.div>
              </AnimatePresence>

              {/* Enhanced demo mode indicator */}
              <div className="demo-indicator absolute top-2 left-2 right-2 bg-gradient-to-r from-yellow-600/30 to-amber-500/30 backdrop-blur-md rounded-lg p-2 border border-yellow-400/30 z-40">
                <div className="flex items-center justify-center gap-2">
                  <div className="w-3 h-3 bg-amber-400 rounded-full animate-pulse"></div>
                  <span className="text-amber-200 text-xs font-medium">Interactive Experience</span>
                </div>
              </div>
            </div>

            {/* Enhanced bottom navigation with glass morphism */}
            <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-xl border-t border-white/10 shadow-lg z-[50] rounded-b-[2.5rem]">
              <div className="flex justify-around p-4">
                <button
                  onClick={() => handleViewChange('map')}
                  className={`nav-button ${activeView === 'map' ? 'active' : ''}`}
                  aria-label="View safety map"
                >
                  <div className="flex flex-col items-center">
                    <MapPin className={`w-6 h-6 mb-1 ${activeView === 'map' ? 'text-emerald-400' : 'text-gray-400'}`} />
                    <span className={`text-xs ${activeView === 'map' ? 'text-emerald-400' : 'text-gray-400'}`}>Map</span>
                    
                    {activeView === 'map' && (
                      <motion.div 
                        layoutId="indicator" 
                        className="absolute bottom-0 w-10 h-1 bg-emerald-500 rounded-t-full"
                        initial={false}
                      />
                    )}
                  </div>
                </button>

                <button
                  onClick={() => handleViewChange('panic')}
                  className={`nav-button ${activeView === 'panic' ? 'active' : ''}`}
                  aria-label="Emergency SOS"
                >
                  <div className="flex flex-col items-center">
                    <AlertTriangle className={`w-6 h-6 mb-1 ${activeView === 'panic' ? 'text-red-500' : 'text-gray-400'}`} />
                    <span className={`text-xs ${activeView === 'panic' ? 'text-red-500' : 'text-gray-400'}`}>SOS</span>
                    
                    {activeView === 'panic' && (
                      <motion.div 
                        layoutId="indicator" 
                        className="absolute bottom-0 w-10 h-1 bg-red-500 rounded-t-full"
                        initial={false}
                      />
                    )}
                  </div>
                </button>

                <button
                  onClick={() => handleViewChange('id')}
                  className={`nav-button ${activeView === 'id' ? 'active' : ''}`}
                  aria-label="View digital ID"
                >
                  <div className="flex flex-col items-center">
                    <UserCheck className={`w-6 h-6 mb-1 ${activeView === 'id' ? 'text-blue-400' : 'text-gray-400'}`} />
                    <span className={`text-xs ${activeView === 'id' ? 'text-blue-400' : 'text-gray-400'}`}>ID</span>
                    
                    {activeView === 'id' && (
                      <motion.div 
                        layoutId="indicator" 
                        className="absolute bottom-0 w-10 h-1 bg-blue-400 rounded-t-full"
                        initial={false}
                      />
                    )}
                  </div>
                </button>

                <button
                  onClick={() => handleViewChange('alerts')}
                  className={`nav-button ${activeView === 'alerts' ? 'active' : ''}`}
                  aria-label="View safety alerts"
                >
                  <div className="flex flex-col items-center">
                    <Shield className={`w-6 h-6 mb-1 ${activeView === 'alerts' ? 'text-amber-400' : 'text-gray-400'}`} />
                    <span className={`text-xs ${activeView === 'alerts' ? 'text-amber-400' : 'text-gray-400'}`}>Alerts</span>
                    
                    {activeView === 'alerts' && (
                      <motion.div 
                        layoutId="indicator" 
                        className="absolute bottom-0 w-10 h-1 bg-amber-400 rounded-t-full"
                        initial={false}
                      />
                    )}
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Improved home indicator */}
          <div className="absolute bottom-[10px] left-1/2 transform -translate-x-1/2 w-36 h-[5px] bg-white/30 rounded-full"></div>
        </div>

        {/* Enhanced floating elements */}
        <div className="floating-badge top-right">
          <Shield className="w-5 h-5 text-white" />
        </div>

        <div className="floating-badge bottom-left">
          <MapPin className="w-5 h-5 text-white" />
        </div>
        
        {/* New UI highlight elements */}
        <div className="absolute -right-12 top-1/3 w-28 h-28 bg-gradient-to-br from-emerald-500/20 to-blue-500/20 rounded-full blur-xl"></div>
        <div className="absolute -left-12 bottom-1/3 w-28 h-28 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full blur-xl"></div>
      </div>

      {/* Enhanced loading state */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-lg rounded-[2.8rem] z-50">
          <div className="text-center">
            <div className="relative w-16 h-16 mx-auto mb-4">
              <div className="absolute inset-0 rounded-full border-4 border-gray-700"></div>
              <motion.div 
                className="absolute inset-0 rounded-full border-4 border-t-emerald-500 border-r-transparent border-b-transparent border-l-transparent"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              ></motion.div>
              <Shield className="absolute inset-0 w-8 h-8 m-auto text-emerald-500 opacity-80" />
            </div>
            <p className="text-base font-medium text-emerald-400 mb-2">Loading Secure Demo</p>
            <p className="text-xs text-white/60">Initializing YatraKavach AI</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnhancedMobileAppMockup;