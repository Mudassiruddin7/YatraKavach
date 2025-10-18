import React, { useState, useEffect, useRef, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Circle, Popup } from 'react-leaflet';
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
  Clock,
  Layers,
  Search,
  Users,
  Menu,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet default marker icons
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface InteractivePhoneDemoProps {
  onDemoMount?: () => void;
  onDemoEvent?: (eventName: string, payload?: Record<string, unknown>) => void;
  className?: string;
  userMode?: 'tourist' | 'authority';
}

const InteractivePhoneDemo: React.FC<InteractivePhoneDemoProps> = ({
  onDemoMount,
  onDemoEvent,
  className = '',
  userMode = 'tourist'
}) => {
  const [activeView, setActiveView] = useState<'map' | 'panic' | 'id' | 'alerts'>('map');
  const [isLoaded, setIsLoaded] = useState(false);
  const [isPanicActive, setIsPanicActive] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const [panicCountdown, setPanicCountdown] = useState<number | null>(null);
  const [isIdShared, setIsIdShared] = useState(false);
  const [showQRCode, setShowQRCode] = useState(false);
  const [isHoldingPanic, setIsHoldingPanic] = useState(false);
  const [activeDispatch, setActiveDispatch] = useState<string | null>(null);
  // Using constants instead of state for values that don't change
  const connectedUnits = 4;
  const mapRef = useRef<L.Map | null>(null);
  const panicHoldRef = useRef<NodeJS.Timeout | null>(null);

  // Demo data - memoized to prevent unnecessary re-renders
  const userLocation = useMemo(() => [25.5788, 91.8933] as [number, number], []); // Shillong coordinates
  const safeZones = useMemo(() => [
    { center: [25.5788, 91.8933] as [number, number], radius: 500, name: 'Tourist Area' },
    { center: [25.5698, 91.8853] as [number, number], radius: 300, name: 'Police Station Vicinity' }
  ], []);
  const riskZones = useMemo(() => [
    { center: [25.5738, 91.8893] as [number, number], radius: 200, name: 'Construction Zone' }
  ], []);

  // Initialize demo
  useEffect(() => {
    setIsLoaded(true);
    onDemoMount?.();
    
    // Hide tooltip after 5 seconds
    const timer = setTimeout(() => setShowTooltip(false), 5000);
    return () => clearTimeout(timer);
  }, [onDemoMount]);

  // Panic countdown effect with improved logic
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (panicCountdown !== null && panicCountdown > 0 && isHoldingPanic) {
      interval = setInterval(() => {
        setPanicCountdown(prev => {
          if (prev !== null && prev > 1) {
            return prev - 1;
          } else if (prev === 1) {
            // Countdown complete - activate panic
            setIsPanicActive(true);
            setIsHoldingPanic(false);
            if (panicHoldRef.current) {
              clearTimeout(panicHoldRef.current);
              panicHoldRef.current = null;
            }
            onDemoEvent?.('panicPressed', { location: userLocation, timestamp: new Date() });
            return null;
          }
          return prev;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [panicCountdown, isHoldingPanic, onDemoEvent, userLocation]);

  const handleViewChange = (view: 'map' | 'panic' | 'id' | 'alerts') => {
    setActiveView(view);
    setShowTooltip(false);
    onDemoEvent?.('demo_interaction', { view, timestamp: new Date() });
  };

  const handlePanicPress = () => {
    if (!isPanicActive && !isHoldingPanic) {
      setIsHoldingPanic(true);
      setPanicCountdown(3);
      onDemoEvent?.('panic_initiated', { timestamp: new Date() });
      
      // Clear any existing timeout first
      if (panicHoldRef.current) {
        clearTimeout(panicHoldRef.current);
      }
      
      // Start countdown timer with better logic
      panicHoldRef.current = setTimeout(() => {
        if (isHoldingPanic) { // Only activate if still holding
          activatePanic();
        }
      }, 3000);
    }
  };

  const activatePanic = () => {
    setIsPanicActive(true);
    setPanicCountdown(null);
    setIsHoldingPanic(false);
    
    // Center map on user location if in map view
    if (mapRef.current && activeView === 'map') {
      mapRef.current.setView(userLocation, 16);
    }
    
    onDemoEvent?.('panic_activated', { 
      timestamp: new Date(),
      userMode,
      location: userLocation 
    });
    
    // Vibration feedback if supported by browser
    if (window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate([200, 100, 200]);
    }
  };

  const handlePanicRelease = () => {
    if (isHoldingPanic && panicCountdown !== null) {
      // Cancel panic if released early
      if (panicHoldRef.current) {
        clearTimeout(panicHoldRef.current);
        panicHoldRef.current = null;
      }
      setPanicCountdown(null);
      setIsHoldingPanic(false);
      
      // Visual feedback
      const button = document.querySelector('.panic-button');
      if (button) {
        button.classList.add('release-animation');
        setTimeout(() => {
          button.classList.remove('release-animation');
        }, 300);
      }
      
      onDemoEvent?.('panic_cancelled', { timestamp: new Date() });
    }
  };

  const handleDispatchUnit = (unitId: string) => {
    setActiveDispatch(unitId);
    onDemoEvent?.('unit_dispatched', { unitId, timestamp: new Date() });
    // Reset after demo effect
    setTimeout(() => setActiveDispatch(null), 3000);
  };

  const handleIDPress = () => {
    handleViewChange('id');
    setShowQRCode(false);
    setIsIdShared(false);
    
    // Add haptic feedback if supported
    if (window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(50);
    }
    
    onDemoEvent?.('demoRegistered', { 
      userID: 'demo-user-123', 
      timestamp: new Date(),
      userType: userMode
    });
  };

  const handleQRCodeToggle = () => {
    // Add animation effects
    setShowQRCode(!showQRCode);
    
    // Add haptic feedback if supported
    if (window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(30);
    }
    
    onDemoEvent?.('qr_code_toggled', { 
      visible: !showQRCode, 
      timestamp: new Date(),
      userMode
    });
  };

  const handleIDShare = () => {
    setIsIdShared(true);
    
    // Add haptic feedback if supported
    if (window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate([50, 30, 50]);
    }
    
    // Simulated share success with authority
    setTimeout(() => {
      // Success notification
      if (userMode === 'tourist') {
        // Would show a notification in a real app
        console.log("ID shared successfully with nearby authority");
      } else {
        // Authority receiving ID
        console.log("Tourist ID received and verified");
      }
      setIsIdShared(false);
    }, 3000);
    
    onDemoEvent?.('id_shared', { 
      timestamp: new Date(),
      success: true,
      userMode
    });
  };

  const handleAlertsPress = () => {
    handleViewChange('alerts');
    onDemoEvent?.('consentGiven', { timestamp: new Date() });
  };

  const renderMapView = () => (
    <div className="absolute inset-0 bg-gray-950">
      {/* App Header - Different design for authority vs tourist */}
      <div className="absolute top-0 left-0 right-0 z-[100] backdrop-blur-xl px-4 py-3 flex justify-between items-center border-b shadow-lg"
           style={{
             background: userMode === 'authority' 
               ? 'linear-gradient(135deg, rgba(30, 58, 138, 0.95), rgba(30, 64, 175, 0.9))'
               : 'linear-gradient(135deg, rgba(0, 0, 0, 0.9), rgba(20, 20, 20, 0.85))',
             borderColor: userMode === 'authority' ? 'rgba(96, 165, 250, 0.5)' : 'rgba(75, 85, 99, 0.5)'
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

      <div className="h-full relative">
        {/* Safety score card - Different for authority vs tourist */}
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className={`absolute top-16 left-4 right-4 backdrop-blur-lg rounded-xl p-3 z-[80] border shadow-lg ${
            userMode === 'authority'
              ? 'bg-gradient-to-br from-blue-950/80 to-blue-900/60 border-blue-600/40'
              : 'bg-gradient-to-br from-emerald-950/60 to-emerald-900/40 border-emerald-600/30'
          }`}
        >
          {userMode === 'authority' ? (
            <div>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                    <p className="text-blue-300 text-xs font-medium tracking-wider uppercase">Command Center</p>
                  </div>
                  <p className="text-white text-lg font-bold mt-1">12<span className="text-sm text-white/70"> tourists</span></p>
                </div>
                <div className="relative w-14 h-14">
                  <div className="absolute inset-0 rounded-full border-2 border-blue-500/50 shadow-lg shadow-blue-500/20"></div>
                  <svg className="absolute inset-0 w-full h-full -rotate-90">
                    <circle
                      cx="50%"
                      cy="50%"
                      r="45%"
                      fill="none" 
                      stroke="#3b82f6"
                      strokeWidth="3"
                      strokeDasharray="100"
                      strokeDashoffset="30"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-400" />
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-blue-900/40 backdrop-blur-sm rounded-lg p-2 text-center border border-blue-700/30">
                  <p className="text-blue-300 text-xs mb-0.5 uppercase tracking-wide">Active</p>
                  <p className="text-emerald-400 text-xs font-medium">8</p>
                </div>
                <div className="bg-blue-900/40 backdrop-blur-sm rounded-lg p-2 text-center border border-blue-700/30">
                  <p className="text-blue-300 text-xs mb-0.5 uppercase tracking-wide">Alerts</p>
                  <p className="text-amber-400 text-xs font-medium">2</p>
                </div>
                <div className="bg-blue-900/40 backdrop-blur-sm rounded-lg p-2 text-center border border-blue-700/30">
                  <p className="text-blue-300 text-xs mb-0.5 uppercase tracking-wide">Officers</p>
                  <p className="text-white text-xs font-medium">4</p>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    <p className="text-emerald-300 text-xs font-medium">Real-time Safety Assessment</p>
                  </div>
                  <p className="text-white text-lg font-bold mt-1">94<span className="text-sm text-white/70">%</span></p>
                </div>
                <div className="relative w-12 h-12">
                  <div className="absolute inset-0 rounded-full border-2 border-gray-700/50"></div>
                  <svg className="absolute inset-0 w-full h-full -rotate-90">
                    <circle
                      cx="50%"
                      cy="50%"
                      r="45%"
                      fill="none" 
                      stroke="#10b981"
                      strokeWidth="3"
                      strokeDasharray="100"
                      strokeDashoffset="6"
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
            </div>
          )}
        </motion.div>

        <div className="h-full pt-32"> {/* Reduced padding to make header visible */}
          <MapContainer
            center={userLocation}
            zoom={15}
            style={{ height: 'calc(100% - 80px)', width: '100%' }}
            zoomControl={false}
            attributionControl={false}
            ref={mapRef}
            className="z-10"
          >
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              attribution='© OpenStreetMap contributors, © CARTO'
            />
            
            {/* User location marker */}
            <Marker position={userLocation}>
              <Popup className="custom-popup">
                <div className="text-center py-1">
                  <p className="font-semibold text-emerald-400 mb-0.5">Your Location</p>
                  <p className="text-xs text-white">Safety Score: 94%</p>
                </div>
              </Popup>
            </Marker>

            {/* Safe zones with enhanced styling */}
            {safeZones.map((zone: { center: [number, number]; radius: number; name: string }, index: number) => (
              <Circle
                key={`safe-${index}`}
                center={zone.center}
                radius={zone.radius}
                pathOptions={{
                  color: '#10B981',
                  fillColor: '#10B981',
                  fillOpacity: 0.15,
                  weight: 2,
                  dashArray: '5, 10'
                }}
              >
                <Popup>{zone.name} - Safe Zone</Popup>
              </Circle>
            ))}

            {/* Risk zones with enhanced styling */}
            {riskZones.map((zone: { center: [number, number]; radius: number; name: string }, index: number) => (
              <Circle
                key={`risk-${index}`}
                center={zone.center}
                radius={zone.radius}
                pathOptions={{
                  color: '#EF4444',
                  fillColor: '#EF4444',
                  fillOpacity: 0.2,
                  weight: 2,
                  dashArray: '5, 5'
                }}
              >
                <Popup>{zone.name} - Caution Area</Popup>
              </Circle>
            ))}
          </MapContainer>
          
          {/* Map controls positioned in middle area between safety card and bottom nav */}
          <div className="absolute bottom-32 right-4 z-[1000] flex space-x-2">
            <motion.div 
              whileTap={{ scale: 0.95 }}
              className="w-9 h-9 bg-black/80 backdrop-blur-lg rounded-full flex items-center justify-center border border-white/20 shadow-lg hover:bg-black/90 transition-colors"
            >
              <Layers className="w-4 h-4 text-white" />
            </motion.div>
            <motion.div 
              whileTap={{ scale: 0.95 }}
              className="w-9 h-9 bg-black/80 backdrop-blur-lg rounded-full flex items-center justify-center border border-white/20 shadow-lg hover:bg-black/90 transition-colors"
            >
              <Navigation className="w-4 h-4 text-white" />
            </motion.div>
          </div>

          {/* Zone legend positioned in middle area between safety card and bottom nav */}
          <div className="absolute bottom-32 left-4 bg-black/80 backdrop-blur-lg rounded-lg px-3 py-2 text-xs text-white z-[1000] border border-white/10 shadow-lg">
            <div className="flex items-center gap-1.5 mb-1">
              <div className="w-2 h-2 rounded-full bg-emerald-400 border border-emerald-600"></div>
              <span className="text-xs">Safe Zone</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-red-400 border border-red-600"></div>
              <span className="text-xs">Risk Zone</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPanicView = () => {
    if (userMode === 'authority') {
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 to-slate-900">
          {/* Authority Command Center */}
          <div className="p-4 h-full overflow-y-auto">
            <div className="mb-4">
              <h3 className="text-white font-bold text-lg mb-2 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-400" />
                Emergency Dispatch Center
              </h3>
              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="bg-red-500/20 border border-red-500/40 rounded-lg p-2 text-center">
                  <p className="text-red-400 text-xs font-medium">ACTIVE</p>
                  <p className="text-white text-lg font-bold">{isPanicActive ? '1' : '0'}</p>
                </div>
                <div className="bg-blue-500/20 border border-blue-500/40 rounded-lg p-2 text-center">
                  <p className="text-blue-400 text-xs font-medium">UNITS</p>
                  <p className="text-white text-lg font-bold">{connectedUnits}</p>
                </div>
                <div className="bg-emerald-500/20 border border-emerald-500/40 rounded-lg p-2 text-center">
                  <p className="text-emerald-400 text-xs font-medium">READY</p>
                  <p className="text-white text-lg font-bold">3</p>
                </div>
              </div>
            </div>

            {/* Emergency Alerts */}
            <div className="space-y-3">
              {isPanicActive && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-red-500/20 border border-red-500/40 rounded-xl p-3 backdrop-blur-sm"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                      <span className="text-red-400 font-bold text-sm">EMERGENCY ACTIVE</span>
                    </div>
                    <span className="text-white text-xs">{new Date().toLocaleTimeString()}</span>
                  </div>
                  <div className="text-white text-sm">
                    <p><strong>Tourist:</strong> Demo User</p>
                    <p><strong>Location:</strong> Shillong Main Market</p>
                    <p><strong>Status:</strong> Panic Button Activated</p>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => handleDispatchUnit('UNIT-01')}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                        activeDispatch === 'UNIT-01'
                          ? 'bg-emerald-500 text-white'
                          : 'bg-blue-500/20 text-blue-400 border border-blue-500/40 hover:bg-blue-500/30'
                      }`}
                    >
                      {activeDispatch === 'UNIT-01' ? '✓ Dispatched' : 'Dispatch Unit 01'}
                    </button>
                    <button className="px-3 py-1 bg-amber-500/20 text-amber-400 border border-amber-500/40 rounded-full text-xs font-medium hover:bg-amber-500/30">
                      Call Tourist
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Simulated Other Alerts */}
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                    <span className="text-amber-400 font-medium text-sm">WEATHER ALERT</span>
                  </div>
                  <span className="text-white text-xs">15:30</span>
                </div>
                <p className="text-white text-sm">Heavy rainfall expected in Cherrapunji region</p>
                <p className="text-amber-300 text-xs mt-1">4 tourist groups affected</p>
              </div>

              <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-blue-400 font-medium text-sm">TRAFFIC UPDATE</span>
                  </div>
                  <span className="text-white text-xs">14:45</span>
                </div>
                <p className="text-white text-sm">Road closure on NH-44 near Guwahati</p>
                <p className="text-blue-300 text-xs mt-1">Alternate routes suggested</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-6">
              <h4 className="text-white font-semibold mb-3">Quick Actions</h4>
              <div className="grid grid-cols-2 gap-2">
                <button className="bg-slate-800/50 border border-slate-600/40 rounded-lg p-2 text-white text-sm hover:bg-slate-700/50 transition-colors">
                  Broadcast Alert
                </button>
                <button className="bg-slate-800/50 border border-slate-600/40 rounded-lg p-2 text-white text-sm hover:bg-slate-700/50 transition-colors">
                  Deploy Unit
                </button>
                <button className="bg-slate-800/50 border border-slate-600/40 rounded-lg p-2 text-white text-sm hover:bg-slate-700/50 transition-colors">
                  Update Status
                </button>
                <button className="bg-slate-800/50 border border-slate-600/40 rounded-lg p-2 text-white text-sm hover:bg-slate-700/50 transition-colors">
                  Generate Report
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Tourist panic view
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-red-950 to-red-900 flex flex-col items-center justify-center p-6">
      {/* Animated background for emergency state */}
      <div className="absolute inset-0 overflow-hidden">
        {isPanicActive && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 bg-gradient-radial from-red-500/30 to-transparent rounded-full transform scale-150"
            style={{ transformOrigin: 'center' }}
          />
        )}
        {isPanicActive && Array.from({ length: 5 }).map((_, i) => (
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
      
      {panicCountdown !== null ? (
        <motion.div 
          className="flex flex-col items-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="relative w-32 h-32 mb-8">
            {/* Animated countdown rings */}
            <motion.div 
              className="absolute inset-0 rounded-full border-4 border-red-500"
              animate={{ scale: [1, 1.1, 1], opacity: [1, 0.7, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            <motion.div 
              className="absolute inset-0 rounded-full border-4 border-red-400/50"
              animate={{ scale: [1.1, 1.2, 1.1], opacity: [0.5, 0.3, 0.5] }}
              transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
            />
            
            {/* Countdown number */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-5xl font-bold text-white">{panicCountdown}</span>
            </div>
          </div>
          
          <h3 className="text-white font-bold text-2xl mb-3">Emergency Activating</h3>
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md py-2 px-4 rounded-full">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            <p className="text-red-200 text-sm">Release to cancel</p>
          </div>
        </motion.div>
      ) : isPanicActive ? (
        <motion.div 
          className="flex flex-col items-center w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative w-24 h-24 mb-8">
            <motion.div 
              className="absolute inset-0 rounded-full bg-red-500 flex items-center justify-center"
              animate={{ 
                boxShadow: [
                  '0 0 0 0 rgba(239, 68, 68, 0.7)', 
                  '0 0 0 20px rgba(239, 68, 68, 0)', 
                  '0 0 0 0 rgba(239, 68, 68, 0)'
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <AlertTriangle className="w-12 h-12 text-white" />
            </motion.div>
          </div>
          
          <div className="bg-red-500/20 backdrop-blur-md rounded-xl p-4 border border-red-500/30 w-full mb-6">
            <h3 className="text-white font-bold text-xl mb-3 text-center flex items-center justify-center gap-2">
              <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
              EMERGENCY ACTIVE
            </h3>
            <p className="text-red-200 text-center mb-4">Your location is being shared with authorities</p>
            
            <div className="bg-black/30 rounded-lg p-3">
              <div className="flex items-center justify-between mb-3">
                <p className="text-white font-medium">Response Status:</p>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
                  DISPATCHED
                </span>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/80">Officer:</span>
                  <span className="text-white">Rajesh Singh</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/80">Unit ID:</span>
                  <span className="text-white">MPD-438</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/80">ETA:</span>
                  <span className="text-white">3 minutes</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-center w-full">
            <div className="text-center mb-3">
              <Clock className="w-5 h-5 text-white/80 mx-auto mb-1" />
              <p className="text-white/70 text-xs">Emergency activated at {new Date().toLocaleTimeString()}</p>
            </div>
            
            <motion.button
              onClick={() => {
                setIsPanicActive(false);
                setActiveView('map');
              }}
              className="w-full py-3 bg-white/10 hover:bg-white/20 border border-white/30 rounded-xl text-white font-medium transition-colors"
              whileTap={{ scale: 0.98 }}
            >
              Cancel Emergency
            </motion.button>
          </div>
        </motion.div>
      ) : (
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
            {/* Main panic button - mobile optimized */}
            <button
              onMouseDown={handlePanicPress}
              onMouseUp={handlePanicRelease}
              onMouseLeave={handlePanicRelease}
              onTouchStart={handlePanicPress}
              onTouchEnd={handlePanicRelease}
              className={`panic-button mx-auto mb-6 w-24 h-24 bg-gradient-to-br from-red-500 to-red-700 rounded-full flex items-center justify-center shadow-xl transition-all relative transform-gpu ${
                isHoldingPanic ? 'animate-pulse scale-110 shadow-red-500/50' : 'hover:scale-105 active:scale-95'
              }`}
              aria-label="Emergency panic button - press and hold for 3 seconds"
              disabled={isPanicActive}
              style={{
                touchAction: 'manipulation',
                WebkitTouchCallout: 'none',
                WebkitUserSelect: 'none'
              }}
            >
              <div className="absolute inset-1 rounded-full bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center">
                <AlertTriangle className="w-10 h-10 text-white" />
              </div>
              {panicCountdown !== null && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full">
                  <span className="text-white text-xl font-bold">{panicCountdown}</span>
                </div>
              )}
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
      )}
    </div>
    );
  };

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

      {/* QR Code section with enhanced tap animation */}
      <motion.div 
        className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl p-4 border border-white/10 text-center relative overflow-hidden"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleQRCodeToggle}
      >
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          <motion.div
            animate={{ 
              backgroundPosition: ['0% 0%', '100% 100%']
            }}
            transition={{ 
              duration: 20, 
              repeat: Infinity, 
              repeatType: "reverse" 
            }}
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `linear-gradient(45deg, rgba(255,255,255,0.05) 25%, transparent 25%), 
                              linear-gradient(-45deg, rgba(255,255,255,0.05) 25%, transparent 25%), 
                              linear-gradient(45deg, transparent 75%, rgba(255,255,255,0.05) 75%), 
                              linear-gradient(-45deg, transparent 75%, rgba(255,255,255,0.05) 75%)`,
              backgroundSize: '20px 20px',
              backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
            }}
          />
        </div>
        
        <div className="relative">
          <AnimatePresence mode="wait">
            {showQRCode ? (
              <motion.div
                key="qr-expanded"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-36 h-36 bg-white rounded-xl mx-auto mb-3 p-2 shadow-lg flex items-center justify-center relative">
                  {/* Scan animation */}
                  <motion.div 
                    className="absolute top-0 left-0 right-0 h-1 bg-blue-500/80"
                    animate={{ top: ['0%', '100%', '0%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  />
                  <div className="w-full h-full bg-gradient-to-br from-blue-100 to-white rounded grid grid-cols-8 grid-rows-8 gap-0.5">
                    {/* Static QR pattern that looks like a QR code */}
                    <div className="col-span-3 row-span-3 bg-blue-900 rounded-sm m-1"></div>
                    <div className="col-span-3 row-span-3 bg-blue-900 rounded-sm m-1 col-start-6"></div>
                    <div className="col-span-3 row-span-3 bg-blue-900 rounded-sm m-1 row-start-6"></div>
                    
                    {/* Dynamic QR content */}
                    {Array.from({ length: 40 }).map((_, i) => (
                      <div 
                        key={i} 
                        className={`${Math.random() > 0.6 ? 'bg-blue-900' : 'bg-transparent'} rounded-sm`}
                        style={{
                          gridColumn: `${Math.floor(Math.random() * 6) + 1} / span 1`,
                          gridRow: `${Math.floor(Math.random() * 6) + 1} / span 1`,
                        }}
                      ></div>
                    ))}
                  </div>
                </div>
                <h4 className="text-white font-bold text-sm mb-2">Secure Digital ID</h4>
                <motion.button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleIDShare();
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-4 py-2 ${isIdShared ? 'bg-emerald-500' : 'bg-blue-600'} hover:bg-opacity-90 text-white rounded-full text-xs font-medium transition-colors mb-2 shadow-lg`}
                >
                  {isIdShared ? '✓ Shared Successfully!' : 'Share with Authority'}
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="qr-collapsed"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="w-28 h-28 bg-white rounded-lg mx-auto mb-3 p-2 shadow-inner flex items-center justify-center"
                  whileHover={{ boxShadow: "0 0 15px 5px rgba(59, 130, 246, 0.3)" }}
                >
                  <div className="w-full h-full bg-gradient-to-br from-blue-100 to-white rounded grid grid-cols-5 grid-rows-5 gap-0.5">
                    <div className="col-span-2 row-span-2 bg-blue-900 rounded-sm m-0.5"></div>
                    <div className="col-span-2 row-span-2 bg-blue-900 rounded-sm m-0.5 col-start-4"></div>
                    <div className="col-span-2 row-span-2 bg-blue-900 rounded-sm m-0.5 row-start-4"></div>
                    {Array.from({ length: 10 }).map((_, i) => (
                      <div 
                        key={i} 
                        className={`${Math.random() > 0.7 ? 'bg-blue-900' : 'bg-transparent'}`}
                        style={{
                          gridColumn: `${Math.floor(Math.random() * 3) + 2} / span 1`,
                          gridRow: `${Math.floor(Math.random() * 3) + 2} / span 1`,
                        }}
                      ></div>
                    ))}
                  </div>
                </motion.div>
                <h4 className="text-white font-bold text-sm mb-1">YatraKavach Secure ID</h4>
                <p className="text-blue-200/80 text-xs mb-2">Tap to view and share your digital ID</p>
                
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
                  className="text-white opacity-70 mt-1"
                >
                  <svg className="w-5 h-5 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Clean, consistent footer with proper spacing */}
          <div className="flex justify-center items-center gap-2 mt-4 pt-2 border-t border-white/10">
            <div className="px-3 py-1.5 bg-indigo-500/20 rounded-full text-xs text-indigo-300 flex items-center gap-1.5 border border-indigo-500/30">
              <Lock className="w-3 h-3" />
              <span>End-to-End Encrypted</span>
            </div>
          </div>
          
          {isIdShared && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1"
            >
              <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
              <span>Shared</span>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );

  const renderAlertsView = () => (
    <div className="absolute inset-0 bg-gradient-to-br from-amber-950 to-orange-950 p-4 flex flex-col">
      {/* Enhanced header with notification icon - mobile optimized */}
      <div className="flex items-center justify-between mb-4 flex-shrink-0">
        <div>
          <h3 className="text-white font-bold text-lg leading-tight">Safety Alerts</h3>
          <p className="text-amber-200/80 text-xs">Real-time safety updates</p>
        </div>
        <div className="relative">
          <div className="w-9 h-9 bg-gradient-to-br from-amber-500/30 to-orange-500/30 rounded-full flex items-center justify-center backdrop-blur-lg border border-amber-500/40">
            <Bell className="w-4 h-4 text-amber-300" />
          </div>
          <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border border-emerald-700 flex items-center justify-center">
            <span className="text-white text-[7px] font-bold">2</span>
          </div>
        </div>
      </div>

      {/* Notification filter tabs - mobile optimized */}
      <div className="flex gap-1.5 mb-3 overflow-x-auto pb-1 no-scrollbar flex-shrink-0">
        <div className="px-2.5 py-1 bg-amber-500/30 backdrop-blur-sm rounded-full border border-amber-500/40 text-white text-xs whitespace-nowrap">
          All Alerts
        </div>
        <div className="px-2.5 py-1 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white/70 text-xs whitespace-nowrap">
          Safety
        </div>
        <div className="px-2.5 py-1 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white/70 text-xs whitespace-nowrap">
          Weather
        </div>
        <div className="px-2.5 py-1 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white/70 text-xs whitespace-nowrap">
          Traffic
        </div>
      </div>

      {/* Alert cards with enhanced styling - mobile responsive */}
      <div className="flex-1 overflow-y-auto pb-2 pr-1 custom-scrollbar space-y-3">
        {/* Safety alert - good status */}
        <motion.div 
          className="bg-gradient-to-br from-emerald-900/40 to-emerald-800/30 backdrop-blur-xl rounded-xl overflow-hidden shadow-lg border border-emerald-500/30"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="p-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-emerald-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Shield className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></div>
                  <p className="text-emerald-300 text-xs font-medium">SAFETY STATUS</p>
                </div>
                <p className="text-white font-bold text-sm leading-tight">Area Clear & Safe</p>
              </div>
            </div>
            <div className="mt-2.5 border-t border-emerald-500/20 pt-2">
              <p className="text-white/90 text-xs leading-relaxed">No active safety concerns in your current location. Safe zones have been updated on your map.</p>
            </div>
          </div>
          <div className="bg-emerald-900/50 px-3 py-1.5 flex justify-between items-center text-xs">
            <p className="text-emerald-200/80">Updated 5 minutes ago</p>
            <span className="text-white/60">YatraKavach AI</span>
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
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-amber-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Sun className="w-4 h-4 text-amber-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse"></div>
                  <p className="text-amber-300 text-xs font-medium">WEATHER ADVISORY</p>
                </div>
                <p className="text-white font-bold text-sm leading-tight">Rain Expected</p>
              </div>
            </div>
            <div className="mt-2.5 border-t border-amber-500/20 pt-2 space-y-2">
              <p className="text-white/90 text-xs leading-relaxed">Light to moderate rainfall expected this evening (6-9 PM). Plan indoor activities during this time.</p>
              
              <div className="flex justify-between items-center bg-black/20 rounded-lg p-2 gap-1">
                <div className="text-center flex-1">
                  <p className="text-amber-300 text-xs">4:00 PM</p>
                  <p className="text-white/80 text-xs">26°C</p>
                </div>
                <div className="text-center flex-1">
                  <p className="text-amber-300 text-xs">6:00 PM</p>
                  <p className="text-white/80 text-xs">24°C</p>
                </div>
                <div className="text-center flex-1">
                  <p className="text-amber-300 text-xs">8:00 PM</p>
                  <p className="text-white/80 text-xs">22°C</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-amber-900/50 px-3 py-1.5 flex justify-between items-center text-xs">
            <p className="text-amber-200/80">Updated 20 minutes ago</p>
            <span className="text-white/60">MET Department</span>
          </div>
        </motion.div>

        {/* Tourist info alert - mobile optimized */}
        <motion.div 
          className="bg-gradient-to-br from-blue-900/40 to-blue-800/30 backdrop-blur-xl rounded-xl overflow-hidden shadow-lg border border-blue-500/30"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="p-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Users className="w-4 h-4 text-blue-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                  <p className="text-blue-300 text-xs font-medium">TOURIST INFO</p>
                </div>
                <p className="text-white font-bold text-sm leading-tight">Important Contacts</p>
              </div>
            </div>
            <div className="mt-2.5 border-t border-blue-500/20 pt-2">
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <p className="text-white/90 text-xs">Tourist Helpline:</p>
                  <p className="text-blue-300 text-xs font-mono">1800-123-4567</p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-white/90 text-xs">Police Emergency:</p>
                  <p className="text-blue-300 text-xs font-mono">100</p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-white/90 text-xs">Medical Emergency:</p>
                  <p className="text-blue-300 text-xs font-mono">108</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-blue-900/50 px-3 py-1.5 flex justify-between items-center text-xs">
            <p className="text-blue-200/80">Updated today</p>
            <span className="text-white/60">Tourism Department</span>
          </div>
        </motion.div>
      </div>

      {/* Enhanced footer with settings button - mobile optimized */}
      <div className="mt-3 flex justify-between items-center flex-shrink-0 pt-2 border-t border-white/10">
        <p className="text-white/60 text-xs">Location-based alerts enabled</p>
        <div className="px-2 py-1 bg-white/10 backdrop-blur-sm rounded-full flex items-center gap-1.5 border border-white/20">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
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
    <div className={`interactive-phone-demo relative flex justify-center items-center min-h-screen w-full p-4 ${className}`}>
      {/* Interactive tooltip - mobile optimized */}
      {showTooltip && isLoaded && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="demo-tooltip absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-blue-500 text-white rounded-xl px-4 py-2 shadow-xl border border-white/20 z-[100] max-w-[280px]"
        >
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-white animate-pulse flex-shrink-0" />
            <span className="text-white text-xs font-medium">Tap to interact — try all features!</span>
          </div>
          <div className="absolute -bottom-1.5 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-emerald-500 rotate-45"></div>
        </motion.div>
      )}

      {/* Enhanced App Frame - Larger and cleaner */}
      <div className="relative">
        {/* Subtle background glow */}
        <div className="absolute -inset-6 bg-gradient-to-br from-blue-500/5 via-transparent to-emerald-500/5 blur-2xl opacity-70 rounded-full -z-10"></div>
        
        {/* Phone container with rounded edges but no outline */}
        <div className="relative w-[340px] h-[700px] bg-gray-900 rounded-[3rem] overflow-hidden">
          {/* Screen container with rounded edges */}
          <div className={`w-full h-full bg-black rounded-[3rem] overflow-hidden relative ${userMode === 'authority' ? 'authority-mode' : 'tourist-mode'}`}>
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
            </div>

            {/* Enhanced bottom navigation with rounded corners */}
            <div className="absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur-xl border-t border-white/10 shadow-lg z-[50] rounded-b-[3rem]">
              <div className="flex justify-around py-4 px-3">
                {userMode === 'authority' ? (
                  <>
                    <button
                      onClick={() => handleViewChange('map')}
                      className={`nav-button ${activeView === 'map' ? 'active' : ''} flex-1 max-w-[70px]`}
                      aria-label="View monitoring map"
                    >
                      <div className="flex flex-col items-center">
                        <MapPin className={`w-5 h-5 mb-1 ${activeView === 'map' ? 'text-blue-400' : 'text-gray-400'}`} />
                        <span className={`text-[10px] font-medium ${activeView === 'map' ? 'text-blue-400' : 'text-gray-400'}`}>Monitor</span>
                        
                        {activeView === 'map' && (
                          <motion.div 
                            layoutId="indicator" 
                            className="absolute bottom-0 w-8 h-0.5 bg-blue-400 rounded-t-full"
                            initial={false}
                          />
                        )}
                      </div>
                    </button>

                    <button
                      onClick={() => handleViewChange('panic')}
                      className={`nav-button ${activeView === 'panic' ? 'active' : ''} flex-1 max-w-[70px]`}
                      aria-label="Emergency dispatch"
                    >
                      <div className="flex flex-col items-center">
                        <AlertTriangle className={`w-5 h-5 mb-1 ${activeView === 'panic' ? 'text-red-500' : 'text-gray-400'}`} />
                        <span className={`text-[10px] font-medium ${activeView === 'panic' ? 'text-red-500' : 'text-gray-400'}`}>Dispatch</span>
                        
                        {activeView === 'panic' && (
                          <motion.div 
                            layoutId="indicator" 
                            className="absolute bottom-0 w-8 h-0.5 bg-red-500 rounded-t-full"
                            initial={false}
                          />
                        )}
                      </div>
                    </button>

                    <button
                      onClick={handleIDPress}
                      className={`nav-button ${activeView === 'id' ? 'active' : ''} flex-1 max-w-[70px]`}
                      aria-label="Tourist registry"
                    >
                      <div className="flex flex-col items-center">
                        <Users className={`w-5 h-5 mb-1 ${activeView === 'id' ? 'text-slate-400' : 'text-gray-400'}`} />
                        <span className={`text-[10px] font-medium ${activeView === 'id' ? 'text-slate-400' : 'text-gray-400'}`}>Registry</span>
                        
                        {activeView === 'id' && (
                          <motion.div 
                            layoutId="indicator" 
                            className="absolute bottom-0 w-8 h-0.5 bg-slate-400 rounded-t-full"
                            initial={false}
                          />
                        )}
                      </div>
                    </button>

                    <button
                      onClick={handleAlertsPress}
                      className={`nav-button ${activeView === 'alerts' ? 'active' : ''} flex-1 max-w-[70px]`}
                      aria-label="System alerts"
                    >
                      <div className="flex flex-col items-center">
                        <Bell className={`w-5 h-5 mb-1 ${activeView === 'alerts' ? 'text-amber-400' : 'text-gray-400'}`} />
                        <span className={`text-[10px] font-medium ${activeView === 'alerts' ? 'text-amber-400' : 'text-gray-400'}`}>Alerts</span>
                        
                        {activeView === 'alerts' && (
                          <motion.div 
                            layoutId="indicator" 
                            className="absolute bottom-0 w-8 h-0.5 bg-amber-400 rounded-t-full"
                            initial={false}
                          />
                        )}
                      </div>
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => handleViewChange('map')}
                      className={`nav-button ${activeView === 'map' ? 'active' : ''} flex-1 max-w-[70px]`}
                      aria-label="View safety map"
                    >
                      <div className="flex flex-col items-center">
                        <MapPin className={`w-5 h-5 mb-1 ${activeView === 'map' ? 'text-emerald-400' : 'text-gray-400'}`} />
                        <span className={`text-[10px] font-medium ${activeView === 'map' ? 'text-emerald-400' : 'text-gray-400'}`}>Map</span>
                        
                        {activeView === 'map' && (
                          <motion.div 
                            layoutId="indicator" 
                            className="absolute bottom-0 w-8 h-0.5 bg-emerald-500 rounded-t-full"
                            initial={false}
                          />
                        )}
                      </div>
                    </button>

                    <button
                      onClick={() => handleViewChange('panic')}
                      className={`nav-button ${activeView === 'panic' ? 'active' : ''} flex-1 max-w-[70px]`}
                      aria-label="Emergency SOS"
                    >
                      <div className="flex flex-col items-center">
                        <AlertTriangle className={`w-5 h-5 mb-1 ${activeView === 'panic' ? 'text-red-500' : 'text-gray-400'}`} />
                        <span className={`text-[10px] font-medium ${activeView === 'panic' ? 'text-red-500' : 'text-gray-400'}`}>SOS</span>
                        
                        {activeView === 'panic' && (
                          <motion.div 
                            layoutId="indicator" 
                            className="absolute bottom-0 w-8 h-0.5 bg-red-500 rounded-t-full"
                            initial={false}
                          />
                        )}
                      </div>
                    </button>

                    <button
                      onClick={handleIDPress}
                      className={`nav-button ${activeView === 'id' ? 'active' : ''} flex-1 max-w-[70px]`}
                      aria-label="View digital ID"
                    >
                      <div className="flex flex-col items-center">
                        <UserCheck className={`w-5 h-5 mb-1 ${activeView === 'id' ? 'text-blue-400' : 'text-gray-400'}`} />
                        <span className={`text-[10px] font-medium ${activeView === 'id' ? 'text-blue-400' : 'text-gray-400'}`}>ID</span>
                        
                        {activeView === 'id' && (
                          <motion.div 
                            layoutId="indicator" 
                            className="absolute bottom-0 w-8 h-0.5 bg-blue-400 rounded-t-full"
                            initial={false}
                          />
                        )}
                      </div>
                    </button>

                    <button
                      onClick={handleAlertsPress}
                      className={`nav-button ${activeView === 'alerts' ? 'active' : ''} flex-1 max-w-[70px]`}
                      aria-label="View safety alerts"
                    >
                      <div className="flex flex-col items-center">
                        <Shield className={`w-5 h-5 mb-1 ${activeView === 'alerts' ? 'text-amber-400' : 'text-gray-400'}`} />
                        <span className={`text-[10px] font-medium ${activeView === 'alerts' ? 'text-amber-400' : 'text-gray-400'}`}>Alerts</span>
                        
                        {activeView === 'alerts' && (
                          <motion.div 
                            layoutId="indicator" 
                            className="absolute bottom-0 w-8 h-0.5 bg-amber-400 rounded-t-full"
                            initial={false}
                          />
                        )}
                      </div>
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {/* Clean UI highlight elements */}
        <div className="absolute -right-8 top-1/3 w-20 h-20 bg-gradient-to-br from-emerald-500/10 to-blue-500/10 rounded-full blur-2xl"></div>
        <div className="absolute -left-8 bottom-1/3 w-20 h-20 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-full blur-2xl"></div>
      </div>

      {/* Enhanced loading state */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-lg rounded-[3rem] z-50">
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

export default InteractivePhoneDemo;