import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  Smartphone, 
  Monitor, 
  UserCheck, 
  AlertTriangle, 
  Users, 
  MapPin, 
  Zap, 
  Globe, 
  Brain, 
  Lock,
  ArrowRight, 
  TrendingUp, 
  WifiOff,
  X, 
  Download, 
  QrCode, 
  BarChart3,
  Clock,
  MessageCircle,
  CheckCircle,
  Star,
  Play,
  ExternalLink,
  Mail,
  Phone,
  Award,
  Building2 as Government,
  Building
} from 'lucide-react';

import QRCode from 'qrcode';
import Button from './ui/Button';
import Card from './ui/Card';
// import EnhancedMobileAppMockup from './common/EnhancedMobileAppMockup';
import FloatingChatWidget from './common/FloatingChatWidget';
import StatsSection from './common/StatsSection';
import InteractivePhoneDemo from './InteractivePhoneDemo';
import 'leaflet/dist/leaflet.css';
import './InteractivePhoneDemo.css';

// Fix Leaflet default icon issue when using real maps
import L from 'leaflet';

// Fix Leaflet default icon paths (use CDN or local paths as needed)
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const LandingPage: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 300], [0, -25]);
  const y2 = useTransform(scrollY, [0, 300], [0, -50]);

  // Add custom styles for enhanced progress section
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      .bg-gradient-radial {
        background: radial-gradient(circle at center, var(--tw-gradient-from), var(--tw-gradient-to));
      }
      
      @keyframes flowPulse {
        0%, 100% { opacity: 0.6; transform: scale(1); }
        50% { opacity: 1; transform: scale(1.2); }
      }
      
      .flow-pulse {
        animation: flowPulse 2s ease-in-out infinite;
      }
      
      @keyframes progressGlow {
        0%, 100% { box-shadow: 0 0 20px rgba(16, 185, 129, 0.3); }
        50% { box-shadow: 0 0 40px rgba(16, 185, 129, 0.6); }
      }
      
      .progress-glow {
        animation: progressGlow 3s ease-in-out infinite;
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  // Enhanced state for production-ready features
  const [mockupState, setMockupState] = useState({
    activeFeature: 'map' as 'map' | 'sos' | 'stats' | 'id',
    userMode: 'tourist' as 'tourist' | 'authority',
    sosCountdown: null as number | null,
    isOnline: true,
    threatLevel: 'LOW' as 'LOW' | 'MODERATE' | 'HIGH',
    safetyScore: 87,
    isEmergencyActive: false,
    showQRModal: false,
    showChatbot: false,
    showMapControls: false,
    selectedMarker: null as string | null,
    currentLanguage: 'en' as 'en' | 'hi' | 'as' | 'bn',
    mapView: 'street' as 'street' | 'satellite' | 'terrain',
    chatMessages: [] as Array<{id: string, text: string, sender: 'user' | 'bot', timestamp: Date}>,
    mapMarkers: [
      { id: 1, position: [25.5788, 91.8933] as [number, number], type: 'tourist', name: 'Rahul Sharma', status: 'safe' },
      { id: 2, position: [25.5698, 91.8853] as [number, number], type: 'authority', name: 'Police Station', status: 'active' },
      { id: 3, position: [25.5678, 91.8823] as [number, number], type: 'emergency', name: 'Medical Center', status: 'standby' }
    ],
    userName: 'Rohit Sharma',
    userPhone: '+91-98765-43210',
    userEmergencyContact: 'Amit Patel (+91-98765-43211)',
    isDemoMounted: false,
    hasInteractedWithDemo: false,
    showPilotForm: false
  });

  // Pilot request form state
  const [pilotForm, setPilotForm] = useState({
    name: '',
    organization: '',
    region: '',
    email: '',
    message: '',
    isSubmitting: false,
    isSubmitted: false
  });

  // Analytics tracking (anonymized)
  const trackEvent = (eventName: string, properties?: Record<string, unknown>) => {
    // In production, integrate with analytics service
    console.log('Analytics Event:', eventName, properties);
    
    // Example: gtag('event', eventName, properties);
    // Example: analytics.track(eventName, properties);
  };

  // Track demo interactions
  useEffect(() => {
    if (mockupState.isDemoMounted && !mockupState.hasInteractedWithDemo) {
      trackEvent('demo_mounted');
    }
  }, [mockupState.isDemoMounted, mockupState.hasInteractedWithDemo]);

  useEffect(() => {
    if (mockupState.hasInteractedWithDemo) {
      trackEvent('demo_interaction', { 
        feature: mockupState.activeFeature,
        userMode: mockupState.userMode 
      });
    }
  }, [mockupState.hasInteractedWithDemo, mockupState.activeFeature, mockupState.userMode]);

  // QR Code state
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');

  // Language options
  const languages = {
    en: { name: 'English', flag: '🇬🇧', nativeName: 'English' },
    hi: { name: 'हिंदी', flag: '🇮🇳', nativeName: 'हिंदी' },
    as: { name: 'অসমীয়া', flag: '🇮🇳', nativeName: 'অসমীয়া' },
    bn: { name: 'বাংলা', flag: '🇧🇩', nativeName: 'বাংলা' }
  };

  // Chatbot responses by language - use useMemo to prevent recreation on each render
  const chatbotResponses = useMemo(() => ({
    en: {
      greeting: "Hi! I'm your AI safety assistant. How can I help you today?",
      emergency: "I've detected an emergency situation. Help is on the way. Stay calm.",
      safety: "Your current safety score is excellent. Enjoy your trip!",
      weather: "Weather conditions are favorable for outdoor activities."
    },
    hi: {
      greeting: "नमस्ते! मैं आपका AI सुरक्षा सहायक हूं। आज मैं आपकी कैसे सहायता कर सकता हूं?",
      emergency: "मैंने आपातकालीन स्थिति का पता लगाया है। सहायता आ रही है। शांत रहें।",
      safety: "आपका वर्तमान सुरक्षा स्कोर उत्कृष्ट है। अपनी यात्रा का आनंद लें!",
      weather: "मौसमी स्थितियां बाहरी गतिविधियों के लिए अनुकूल हैं।"
    },
    as: {
      greeting: "নমস্কাৰ! মই আপোনাৰ AI সুৰক্ষা সহায়ক। আজি মই আপোনাক কেনেকৈ সহায় কৰিব পাৰোঁ?",
      emergency: "মই এক জৰুৰীকালীন অৱস্থা চিনাক্ত কৰিছো। সহায় আহি আছে। শান্ত থাকক।",
      safety: "আপোনাৰ বৰ্তমান সুৰক্ষা স্ক'ৰ উৎকৃষ্ট। আপোনাৰ যাত্ৰা উপভোগ কৰক!",
      weather: "বতৰৰ অৱস্থা বাহিৰৰ কাৰ্যকলাপৰ বাবে অনুকূল।"
    },
    bn: {
      greeting: "নমস্কার! আমি আপনার AI নিরাপত্তা সহায়ক। আজ আমি আপনাকে কিভাবে সাহায্য করতে পারি?",
      emergency: "আমি একটি জরুরি অবস্থা শনাক্ত করেছি। সাহায্য আসছে। শান্ত থাকুন।",
      safety: "আপনার বর্তমান নিরাপত্তা স্কোর চমৎকার। আপনার ভ্রমণ উপভোগ করুন!",
      weather: "আবহাওয়া পরিস্থিতি বহিরঙ্গন কার্যক্রমের জন্য অনুকূল।"
    }
  }), []);

  // Generate QR Code
  useEffect(() => {
    const generateQR = async () => {
      try {
        const appUrl = 'https://yatrakavach.app/download';
        const url = await QRCode.toDataURL(appUrl, {
          width: 200,
          margin: 2,
          color: {
            dark: '#10b981',
            light: '#ffffff'
          }
        });
        setQrCodeUrl(url);
      } catch (err) {
        console.error('QR Code generation failed:', err);
      }
    };
    generateQR();
  }, []);

  // Add initial chatbot message
  useEffect(() => {
    if (mockupState.showChatbot && mockupState.chatMessages.length === 0) {
      const welcomeMessage = {
        id: 'welcome-' + Date.now(),
        text: chatbotResponses[mockupState.currentLanguage].greeting,
        sender: 'bot' as const,
        timestamp: new Date()
      };
      setMockupState(prev => ({
        ...prev,
        chatMessages: [welcomeMessage]
      }));
    }
  }, [mockupState.showChatbot, mockupState.currentLanguage, mockupState.chatMessages.length, chatbotResponses]);

  // Simulate new message for demo purposes
  const [hasNewMessage, setHasNewMessage] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setHasNewMessage(true);
    }, 10000); // Show new message indicator after 10 seconds
    
    return () => clearTimeout(timer);
  }, []);

  // SOS Countdown Effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (mockupState.sosCountdown !== null && mockupState.sosCountdown > 0) {
      interval = setInterval(() => {
        setMockupState(prev => ({
          ...prev,
          sosCountdown: prev.sosCountdown! - 1
        }));
      }, 1000);
    } else if (mockupState.sosCountdown === 0) {
      setMockupState(prev => ({
        ...prev,
        isEmergencyActive: true,
        sosCountdown: null
      }));
    }
    return () => clearInterval(interval);
  }, [mockupState.sosCountdown]);

  const handleFeatureClick = (feature: 'map' | 'sos' | 'stats' | 'id') => {
    // Track interaction for conversion analytics
    if (!mockupState.hasInteractedWithDemo) {
      setMockupState(prev => ({ ...prev, hasInteractedWithDemo: true }));
    }
    
    trackEvent('demo_feature_clicked', { feature, userMode: mockupState.userMode });

    if (feature === 'sos' && mockupState.userMode === 'tourist') {
      // Start SOS countdown (sandboxed demo)
      setMockupState(prev => ({ 
        ...prev, 
        activeFeature: feature,
        sosCountdown: 3,
        isEmergencyActive: false
      }));
      trackEvent('demo_sos_activated');
    } else {
      setMockupState(prev => ({ 
        ...prev, 
        activeFeature: feature,
        sosCountdown: null,
        isEmergencyActive: false
      }));
    }
  };

  const handleModeToggle = (mode: 'tourist' | 'authority') => {
    trackEvent('demo_mode_toggle', { mode });
    setMockupState(prev => ({ 
      ...prev, 
      userMode: mode,
      activeFeature: 'map',
      sosCountdown: null,
      isEmergencyActive: false
    }));
  };

  const handleDemoMount = () => {
    setMockupState(prev => ({ ...prev, isDemoMounted: true }));
  };

  const handlePilotRequest = () => {
    trackEvent('pilot_request_clicked');
    setMockupState(prev => ({ ...prev, showPilotForm: true }));
  };

  const handlePilotFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPilotForm(prev => ({ ...prev, isSubmitting: true }));
    
    try {
      // In production, submit to backend
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      
      trackEvent('pilot_request_submitted', {
        organization: pilotForm.organization,
        region: pilotForm.region
      });
      
      setPilotForm(prev => ({ ...prev, isSubmitted: true, isSubmitting: false }));
    } catch (error) {
      setPilotForm(prev => ({ ...prev, isSubmitting: false }));
      console.error('Guard form submission failed:', error);
    }
  };

  // QR Modal Component
  const renderQRModal = () => {
    if (!mockupState.showQRModal) return null;

    return (
      <motion.div
        className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setMockupState(prev => ({ ...prev, showQRModal: false }))}
      >
        <motion.div
          className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 text-center max-w-sm w-full relative"
          initial={{ scale: 0.8, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.8, y: 20 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            className="absolute top-4 right-4 w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-400"
            onClick={() => setMockupState(prev => ({ ...prev, showQRModal: false }))}
            aria-label="Close modal"
          >
            <X className="w-4 h-4 text-white" />
          </button>

          <div className="mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <QrCode className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-white font-bold text-xl mb-2">YatraKavach App</h3>
            <p className="text-white/70 text-sm">Download for complete protection</p>
          </div>

          <div className="bg-white rounded-2xl p-6 mb-6">
            {qrCodeUrl ? (
              <img src={qrCodeUrl} alt="Download QR Code" className="w-32 h-32 mx-auto" />
            ) : (
              <div className="w-32 h-32 bg-gray-200 rounded-lg mx-auto flex items-center justify-center">
                <QrCode className="w-16 h-16 text-gray-400" />
              </div>
            )}
          </div>

          <div className="space-y-3 mb-6">
            <motion.a
              href="https://apps.apple.com/app/yatrakavach"
              className="flex items-center justify-center gap-3 bg-black/50 rounded-xl p-3 text-white hover:bg-black/70 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => trackEvent('app_store_clicked')}
            >
              <Download className="w-5 h-5" />
              <span className="font-medium">Download for iOS</span>
            </motion.a>
            <motion.a
              href="https://play.google.com/store/apps/details?id=com.yatrakavach"
              className="flex items-center justify-center gap-3 bg-emerald-600 rounded-xl p-3 text-white hover:bg-emerald-700 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => trackEvent('play_store_clicked')}
            >
              <Download className="w-5 h-5" />
              <span className="font-medium">Download for Android</span>
            </motion.a>
          </div>

          <div className="text-left space-y-2">
            <div className="flex items-center gap-2 text-sm text-white/80">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>24/7 AI Protection</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/80">
              <MapPin className="w-4 h-4 text-primary-400" />
              <span>Real-time Location Tracking</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/80">
              <AlertTriangle className="w-4 h-4 text-golden-400" />
              <span>Instant Emergency Response</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  };

  // Pilot Request Modal Component
  const renderPilotModal = () => {
    if (!mockupState.showPilotForm) return null;

    return (
      <motion.div
        className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setMockupState(prev => ({ ...prev, showPilotForm: false }))}
      >
        <motion.div
          className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 max-w-md w-full relative"
          initial={{ scale: 0.8, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.8, y: 20 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            className="absolute top-4 right-4 w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-400"
            onClick={() => setMockupState(prev => ({ ...prev, showPilotForm: false }))}
            aria-label="Close modal"
          >
            <X className="w-4 h-4 text-white" />
          </button>

          <div className="mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Building className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-white font-bold text-xl mb-2">Request Guard Program</h3>
            <p className="text-white/70 text-sm">Let's discuss how YatraKavach can protect your region</p>
          </div>

          {pilotForm.isSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <CheckCircle className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
              <h4 className="text-xl font-bold text-white mb-2">Request Submitted!</h4>
              <p className="text-primary-300">Our team will contact you within 24 hours to discuss your guard program.</p>
            </motion.div>
          ) : (
            <form onSubmit={handlePilotFormSubmit} className="space-y-4">
              <div>
                <label htmlFor="modal-name" className="block text-white text-sm font-medium mb-2">Name *</label>
                <input
                  type="text"
                  id="modal-name"
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent"
                  placeholder="Your full name"
                  value={pilotForm.name}
                  onChange={(e) => setPilotForm(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div>
                <label htmlFor="modal-organization" className="block text-white text-sm font-medium mb-2">Organization *</label>
                <input
                  type="text"
                  id="modal-organization"
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent"
                  placeholder="Tourism board, government agency, etc."
                  value={pilotForm.organization}
                  onChange={(e) => setPilotForm(prev => ({ ...prev, organization: e.target.value }))}
                />
              </div>
              <div>
                <label htmlFor="modal-region" className="block text-white text-sm font-medium mb-2">Region *</label>
                <input
                  type="text"
                  id="modal-region"
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent"
                  placeholder="State, district, or coverage area"
                  value={pilotForm.region}
                  onChange={(e) => setPilotForm(prev => ({ ...prev, region: e.target.value }))}
                />
              </div>
              <div>
                <label htmlFor="modal-email" className="block text-white text-sm font-medium mb-2">Email *</label>
                <input
                  type="email"
                  id="modal-email"
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent"
                  placeholder="your.email@organization.gov"
                  value={pilotForm.email}
                  onChange={(e) => setPilotForm(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700"
                disabled={pilotForm.isSubmitting}
              >
                {pilotForm.isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Submitting...
                  </>
                ) : (
                  <>
                    <Mail className="mr-2 w-4 h-4" />
                    Submit Request
                  </>
                )}
              </Button>
            </form>
          )}
        </motion.div>
      </motion.div>
    );
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },

  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-900 to-primary-800 relative overflow-hidden">
      {/* SEO Meta Tags - In production, move to Head component */}
      <div style={{ display: 'none' }}>
        <meta name="title" content="YatraKavach — Privacy-first Tourist Safety for Northeast India" />
        <meta name="description" content="Real-time safety, time-limited digital IDs, and AI geo-fencing for safer tourism. Protecting 50,000+ travelers with blockchain security and instant emergency response." />
        <meta property="og:title" content="YatraKavach — AI-Powered Tourist Safety Platform" />
        <meta property="og:description" content="Privacy-first safety solution with real-time monitoring, emergency response, and blockchain-secured digital IDs for Northeast India tourism." />
        <meta property="og:image" content="/og-image-yatrakavach.png" />
        <meta property="og:url" content="https://yatrakavach.com" />
        <meta name="twitter:card" content="summary_large_image" />
      </div>

      {/* Subtle Background Element */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-8 md:px-6 md:py-12 lg:px-8 lg:py-16 relative z-10">
        
        {/* HERO SECTION - Conversion Optimized */}
        <section className="min-h-[680px] lg:min-h-[760px] grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          {/* Left Column - Compelling Copy & CTAs */}
          <motion.div
            className="text-left space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Trust Badges - Government & Privacy */}
            <motion.div
              className="flex flex-wrap items-center gap-3"
              variants={itemVariants}
            >
              <div className="flex items-center gap-2 bg-emerald-500/10 backdrop-blur-xl px-4 py-2 rounded-full border border-emerald-500/20 shadow-lg">
                <Government className="w-4 h-4 text-emerald-400" />
                <span className="text-sm text-emerald-300 font-medium">Government Certified</span>
              </div>
              <div className="flex items-center gap-2 bg-primary-500/10 backdrop-blur-xl px-4 py-2 rounded-full border border-primary-500/20 shadow-lg">
                <Lock className="w-4 h-4 text-primary-400" />
                <span className="text-sm text-primary-300 font-medium">Privacy-First</span>
              </div>
              <div className="flex items-center gap-2 bg-golden-500/10 backdrop-blur-xl px-4 py-2 rounded-full border border-golden-500/20 shadow-lg">
                <Award className="w-4 h-4 text-golden-400" />
                <span className="text-sm text-golden-300 font-medium">Secured & Ready</span>
              </div>
            </motion.div>

            {/* Primary Headline - Clear Value Prop */}
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-tight"
              variants={itemVariants}
            >
              <span className="text-emerald-300">Privacy-First</span>
              <br />
              AI Tourist Safety
              <br />
              <span className="bg-gradient-to-r from-emerald-400 to-primary-400 bg-clip-text text-transparent text-3xl md:text-4xl lg:text-5xl">
                for Northeast India
              </span>
            </motion.h1>

            {/* Subheading - Safety, Privacy, Scale */}
            <motion.p
              className="text-xl md:text-2xl text-primary-200 max-w-2xl leading-relaxed"
              variants={itemVariants}
            >
              Real-time protection with <span className="text-emerald-300 font-semibold">blockchain-secured IDs</span>, 
              AI geo-fencing, and <span className="text-primary-300 font-semibold">&lt;90s emergency response</span> 
              — already protecting 50,000+ travelers.
            </motion.p>

            {/* Key Value Props */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              variants={itemVariants}
              role="list"
              aria-label="Key safety features"
            >
              <div className="flex items-center gap-3 bg-white/5 backdrop-blur-xl rounded-lg p-4 border border-white/10 shadow-lg hover:bg-white/10 transition-all duration-300" role="listitem">
                <div className="w-10 h-10 bg-emerald-500/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-emerald-400" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Time-Limited IDs</h4>
                  <p className="text-primary-300 text-sm">Blockchain privacy protection</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/5 backdrop-blur-xl rounded-lg p-4 border border-white/10 shadow-lg hover:bg-white/10 transition-all duration-300" role="listitem">
                <div className="w-10 h-10 bg-crimson-500/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-crimson-400" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Instant Emergency</h4>
                  <p className="text-primary-300 text-sm">One-tap dispatch system</p>
                </div>
              </div>
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              variants={itemVariants}
              role="group"
              aria-label="Main action buttons"
            >
              <Button 
                size="xl" 
                className="group bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 shadow-2xl hover:shadow-emerald-500/25 min-w-[260px] backdrop-blur-xl border border-emerald-400/20"
                aria-describedby="get-started-desc"
                onClick={() => {
                  trackEvent('cta_get_started_clicked');
                  window.location.href = '/tourist/onboarding';
                }}
              >
                <div className="flex items-center" aria-label="Try interactive demo">
                  <Play className="mr-2 w-5 h-5" aria-hidden="true" />
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </div>
              </Button>
              <span id="get-started-desc" className="sr-only">Begin your tourist onboarding process with YatraKavach safety platform</span>
              
              <Button 
                variant="outline" 
                size="xl" 
                className="text-white border-white/60 hover:bg-white/10 backdrop-blur-xl min-w-[220px] border-2 hover:border-white/80 transition-all duration-300"
                aria-describedby="pilot-desc"
                onClick={handlePilotRequest}
              >
                <div className="flex items-center" aria-label="Request Guard Program">
                  <Building className="mr-2 w-5 h-5" aria-hidden="true" />
                  Request Guard
                </div>
              </Button>
              <span id="pilot-desc" className="sr-only">Start a guard program for your tourism organization or government agency</span>
            </motion.div>

            {/* Social Proof Stats */}
            <motion.div
              className="flex flex-wrap items-center justify-start gap-6 text-sm text-primary-400"
              style={{ y: y1 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              role="region"
              aria-label="Key performance statistics"
            >
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-400" />
                <span><strong className="text-white">50,000+</strong> Travelers Protected</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span><strong className="text-white">99.8%</strong> Safety Score</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary-400" />
                <span><strong className="text-white">&lt;90s</strong> Response Time</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-400" />
                <span><strong className="text-white">24/7</strong> Support Availability</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Interactive iPhone Mockup */}
          <motion.div
            className="relative flex justify-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            onAnimationComplete={handleDemoMount}
          >
            {/* Demo Mode Toggle */}
            <motion.div 
              className="absolute -top-24 left-1/2 transform -translate-x-1/2 z-20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <div className="bg-white/10 backdrop-blur-md rounded-full p-1 border border-white/20">
                <div className="grid grid-cols-2 gap-1">
                  <button
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-emerald-400 ${
                      mockupState.userMode === 'tourist' 
                        ? 'bg-emerald-500 text-white shadow-lg' 
                        : 'text-white/70 hover:text-white hover:bg-white/5'
                    }`}
                    onClick={() => handleModeToggle('tourist')}
                    aria-label="Switch to tourist view"
                  >
                    🧳 Tourist
                  </button>
                  <button
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-primary-400 ${
                      mockupState.userMode === 'authority' 
                        ? 'bg-primary-500 text-white shadow-lg' 
                        : 'text-white/70 hover:text-white hover:bg-white/5'
                    }`}
                    onClick={() => handleModeToggle('authority')}
                    aria-label="Switch to authority view"
                  >
                    🛡️ Authority
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Interactive Phone Demo Component */}
            <div className="relative mt-10 enhanced-mockup-container" id="interactive-demo">
              <InteractivePhoneDemo
                className="enhanced-mockup-hero" 
                userMode={mockupState.userMode}
                onDemoMount={() => {
                  setMockupState(prev => ({ ...prev, isDemoMounted: true }));
                  trackEvent('demo_mounted');
                }}
                onDemoEvent={(eventName, payload) => {
                  trackEvent(eventName, payload);
                  if (!mockupState.hasInteractedWithDemo) {
                    setMockupState(prev => ({ ...prev, hasInteractedWithDemo: true }));
                  }
                }}
                //className="interactive-phone-demo"
              />
            </div>
          </motion.div>
        </section>

        {/* CORE FEATURES BAND - Production Ready */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6 leading-tight">
                Enterprise-Grade Safety Features
              </h2>
              <p className="text-lg md:text-xl text-primary-300 max-w-3xl mx-auto leading-relaxed">
                Built for scale with privacy-first architecture and government-grade security
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Clock,
                title: 'Time-Limited Blockchain IDs',
                description: 'Self-destructing digital identities that automatically expire, ensuring maximum privacy protection for travelers.',
                color: 'bg-gradient-to-br from-emerald-500 to-emerald-600',
                highlight: 'Privacy-First'
              },
              {
                icon: Brain,
                title: 'AI Geo-fencing & Anomaly Alerts',
                description: 'Machine learning algorithms detect unusual patterns and automatically alert authorities before incidents occur.',
                color: 'bg-gradient-to-br from-primary-500 to-primary-600',
                highlight: 'Predictive'
              },
              {
                icon: AlertTriangle,
                title: 'One-tap Panic & Auto-dispatch',
                description: 'Instant emergency response with automatic location sharing and real-time coordination with local authorities.',
                color: 'bg-gradient-to-br from-crimson-500 to-crimson-600',
                highlight: '<90s Response'
              },
              {
                icon: WifiOff,
                title: 'Offline Fallback (SMS/IVR)',
                description: 'Emergency services work even without internet through SMS and voice call backup systems.',
                color: 'bg-gradient-to-br from-golden-500 to-golden-600',
                highlight: 'Always On'
              },
              {
                icon: MessageCircle,
                title: 'Multilingual Voice & Chat',
                description: 'AI-powered communication in local languages including Hindi, Assamese, Bengali, and English.',
                color: 'bg-gradient-to-br from-purple-500 to-purple-600',
                highlight: '4 Languages'
              },
              {
                icon: Smartphone,
                title: 'Wearables & IoT Integration',
                description: 'Seamless integration with smartwatches, fitness trackers, and IoT devices for comprehensive monitoring.',
                color: 'bg-gradient-to-br from-blue-500 to-blue-600',
                highlight: 'IoT Ready'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -4, scale: 1.02 }}
              >
                <Card variant="glass" className="h-full p-6 group-hover:shadow-2xl transition-all duration-300">
                  <div className="text-center">
                    <div className={`${feature.color} p-4 rounded-xl w-16 h-16 flex items-center justify-center mx-auto mb-6 group-hover:shadow-glow transition-all duration-300`}>
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="mb-4">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <h3 className="text-lg font-bold text-white">{feature.title}</h3>
                        <span className="px-2 py-1 bg-emerald-500/20 text-emerald-300 text-xs rounded-full">
                          {feature.highlight}
                        </span>
                      </div>
                      <p className="text-primary-300 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS - System Flow */}
        <section className="mb-20">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6 leading-tight">
                How YatraKavach Works
              </h2>
              <p className="text-lg md:text-xl text-primary-300 max-w-3xl mx-auto leading-relaxed">
                From registration to post-trip analytics — a seamless safety ecosystem
              </p>
            </motion.div>
          </div>

          <div className="relative">
            {/* Enhanced Desktop Flow with Proper Connected Lines */}
            <div className="hidden lg:block relative px-8">
              {/* Main horizontal progress line background */}
              <div className="absolute top-24 left-0 right-0 h-2 bg-slate-800/30 rounded-full"></div>
              
              {/* Animated gradient progress line */}
              <motion.div 
                className="absolute top-24 left-0 right-0 h-2 bg-gradient-to-r from-emerald-400 via-blue-400 via-cyan-400 via-purple-400 via-red-400 via-orange-400 to-indigo-400 rounded-full opacity-80"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 3, delay: 0.5, ease: "easeInOut" }}
                viewport={{ once: true }}
                style={{ transformOrigin: 'left' }}
              />
              
              {/* Flowing data particles */}
              <motion.div
                className="absolute top-23 left-0 w-4 h-4 bg-white rounded-full shadow-lg shadow-white/50 z-30"
                animate={{ 
                  x: ['0%', '100%'],
                  scale: [1, 1.5, 1],
                  opacity: [0.8, 1, 0.8]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  repeatDelay: 2, 
                  ease: "easeInOut"
                }}
              />
              
              <div className="flex justify-between items-start relative">
                {[
                  { icon: UserCheck, title: 'Tourist Registers', desc: 'Quick biometric signup', color: 'emerald', bgColor: 'bg-emerald-500', textColor: 'text-emerald-400' },
                  { icon: QrCode, title: 'Blockchain ID', desc: 'Self-destructing identity', color: 'blue', bgColor: 'bg-blue-500', textColor: 'text-blue-400' },
                  { icon: MapPin, title: 'Opt-in Tracking', desc: 'Privacy-controlled monitoring', color: 'cyan', bgColor: 'bg-cyan-500', textColor: 'text-cyan-400' },
                  { icon: Brain, title: 'AI Detection', desc: 'Predictive threat analysis', color: 'purple', bgColor: 'bg-purple-500', textColor: 'text-purple-400' },
                  { icon: AlertTriangle, title: 'Panic Alert', desc: 'One-tap emergency', color: 'red', bgColor: 'bg-red-500', textColor: 'text-red-400' },
                  { icon: Zap, title: 'Auto Dispatch', desc: 'Instant coordination', color: 'orange', bgColor: 'bg-orange-500', textColor: 'text-orange-400' },
                  { icon: BarChart3, title: 'Analytics', desc: 'Safety insights & reports', color: 'indigo', bgColor: 'bg-indigo-500', textColor: 'text-indigo-400' }
                ].map((step, index) => (
                  <motion.div
                    key={index}
                    className="flex flex-col items-center relative group cursor-pointer"
                    initial={{ opacity: 0, y: 40, scale: 0.8 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={{ scale: 1.1, y: -8 }}
                    transition={{ 
                      duration: 0.6, 
                      delay: index * 0.2,
                      type: "spring",
                      stiffness: 120,
                      damping: 12
                    }}
                    viewport={{ once: true }}
                  >
                    {/* Connection point directly on the main line */}
                    <div className={`absolute top-16 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 ${step.bgColor} rounded-full border-4 border-slate-900 shadow-xl z-40 transition-all duration-300 group-hover:scale-125`}>
                      <div className={`absolute inset-1 ${step.bgColor}/60 rounded-full animate-pulse`}></div>
                    </div>
                    
                    {/* Vertical connector line from main line to step */}
                    <div className={`absolute top-20 left-1/2 transform -translate-x-1/2 w-1 h-8 ${step.bgColor}/60 group-hover:${step.bgColor}/90 transition-all duration-300 rounded-full`}></div>
                    
                    {/* Enhanced step indicator */}
                    <div className="relative mb-6 mt-20">
                      {/* Outer glow effect */}
                      <div className={`absolute inset-0 ${step.bgColor}/15 rounded-3xl blur-xl scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                      
                      {/* Main step container */}
                      <div className={`relative w-24 h-24 rounded-3xl flex items-center justify-center border-2 transition-all duration-500 backdrop-blur-sm ${step.bgColor}/20 border-${step.color}-500/40 group-hover:border-${step.color}-400/80 group-hover:${step.bgColor}/30 group-hover:shadow-2xl group-hover:shadow-${step.color}-500/40`}>
                        
                        {/* Icon with enhanced styling */}
                        <step.icon className={`w-12 h-12 ${step.textColor} group-hover:scale-110 transition-all duration-300 relative z-10`} />
                        
                        {/* Step number badge */}
                        <motion.div 
                          className={`absolute -top-3 -right-3 w-8 h-8 ${step.bgColor} rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg border-2 border-white/30`}
                          initial={{ scale: 0, rotate: -180 }}
                          whileInView={{ scale: 1, rotate: 0 }}
                          transition={{ delay: index * 0.2 + 0.8, type: "spring", stiffness: 200 }}
                          whileHover={{ scale: 1.3, rotate: 10 }}
                        >
                          {index + 1}
                        </motion.div>
                        
                        {/* Pulse ring animation */}
                        <div className={`absolute inset-0 rounded-3xl ${step.bgColor}/20 animate-ping opacity-0 group-hover:opacity-60`} style={{animationDuration: '2s'}}></div>
                      </div>
                    </div>
                    
                    {/* Enhanced text content */}
                    <div className="text-center max-w-32">
                      <h4 className={`text-white font-bold text-base mb-3 transition-all duration-300 group-hover:${step.textColor} group-hover:text-lg`}>
                        {step.title}
                      </h4>
                      <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors duration-300">
                        {step.desc}
                      </p>
                      
                      {/* Individual step progress indicator */}
                      <div className="mt-4 flex items-center justify-center">
                        <div className="w-20 h-1.5 bg-slate-700/50 rounded-full overflow-hidden">
                          <motion.div 
                            className={`h-full ${step.bgColor}/90 rounded-full`}
                            initial={{ width: 0 }}
                            whileInView={{ width: '100%' }}
                            transition={{ delay: index * 0.2 + 1.5, duration: 0.8 }}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              {/* Desktop completion indicator */}
              <motion.div
                className="text-center mt-20"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 3, duration: 1 }}
                viewport={{ once: true }}
              >
                <div className="inline-flex items-center gap-4 px-8 py-4 bg-gradient-to-r from-emerald-500/20 via-blue-500/20 to-indigo-500/20 rounded-full border border-emerald-400/40 backdrop-blur-xl shadow-2xl">
                  <div className="flex items-center gap-2">
                    {/* Animated completion dots */}
                    <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
                    <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                    <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                    <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" style={{animationDelay: '0.6s'}}></div>
                    <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse" style={{animationDelay: '0.8s'}}></div>
                    <div className="w-3 h-3 bg-orange-400 rounded-full animate-pulse" style={{animationDelay: '1.0s'}}></div>
                    <div className="w-3 h-3 bg-indigo-400 rounded-full animate-pulse" style={{animationDelay: '1.2s'}}></div>
                  </div>
                  <span className="text-white font-bold text-xl">Complete Safety Ecosystem</span>
                  <Shield className="w-6 h-6 text-emerald-400" />
                </div>
              </motion.div>
            </div>

            {/* Enhanced Mobile Flow with Properly Connected Timeline */}
            <div className="lg:hidden relative px-4">
              {/* Enhanced vertical connection line */}
              <div className="absolute left-12 top-8 bottom-8 w-2 bg-gradient-to-b from-emerald-400/20 via-blue-400/30 via-cyan-400/30 via-purple-400/30 via-red-400/30 via-orange-400/30 to-indigo-400/20 rounded-full shadow-lg"></div>
              
              {/* Flowing data particles on timeline */}
              <motion.div
                className="absolute left-11 top-8 w-4 h-4 bg-gradient-to-r from-emerald-300 to-blue-300 rounded-full shadow-xl z-30"
                animate={{ 
                  y: [0, 50, 100, 150, 200, 250, 300],
                  scale: [1, 1.3, 1, 1.3, 1, 1.3, 1],
                  opacity: [0.8, 1, 0.8, 1, 0.8, 1, 0.8]
                }}
                transition={{ 
                  duration: 5, 
                  repeat: Infinity, 
                  repeatDelay: 2, 
                  ease: "easeInOut",
                  times: [0, 0.16, 0.33, 0.5, 0.67, 0.83, 1]
                }}
              />
              
              <div className="space-y-6">
                {[
                  { icon: UserCheck, title: 'Tourist Registers', desc: 'Quick biometric signup with government ID verification', color: 'emerald', bgColor: 'bg-emerald-500', textColor: 'text-emerald-400' },
                  { icon: QrCode, title: 'Blockchain ID Issued', desc: 'Time-limited digital identity with privacy protection', color: 'blue', bgColor: 'bg-blue-500', textColor: 'text-blue-400' },
                  { icon: MapPin, title: 'Opt-in Tracking', desc: 'Consent-based location monitoring with user control', color: 'cyan', bgColor: 'bg-cyan-500', textColor: 'text-cyan-400' },
                  { icon: Brain, title: 'AI Anomaly Detection', desc: 'Machine learning analyzes patterns for threats', color: 'purple', bgColor: 'bg-purple-500', textColor: 'text-purple-400' },
                  { icon: AlertTriangle, title: 'Panic Alert', desc: 'One-tap emergency with automatic location sharing', color: 'red', bgColor: 'bg-red-500', textColor: 'text-red-400' },
                  { icon: Zap, title: 'Auto Dispatch', desc: 'Instant coordination with nearest response units', color: 'orange', bgColor: 'bg-orange-500', textColor: 'text-orange-400' },
                  { icon: BarChart3, title: 'Post-trip Analytics', desc: 'Safety insights and improvement recommendations', color: 'indigo', bgColor: 'bg-indigo-500', textColor: 'text-indigo-400' }
                ].map((step, index) => (
                  <motion.div
                    key={index}
                    className="relative group"
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    whileHover={{ scale: 1.03, x: 8 }}
                    transition={{ duration: 0.7, delay: index * 0.2 }}
                    viewport={{ once: true }}
                  >
                    {/* Enhanced connection node that properly connects to timeline */}
                    <div className={`absolute left-10 top-8 w-8 h-8 ${step.bgColor} rounded-full border-4 border-slate-900 shadow-2xl z-40 transition-all duration-300 group-hover:scale-125`}>
                      <div className={`absolute inset-1 ${step.bgColor}/70 rounded-full animate-pulse`}></div>
                      <div className={`absolute inset-0 ${step.bgColor}/30 rounded-full animate-ping opacity-60`} style={{animationDuration: '2s'}}></div>
                    </div>
                    
                    {/* Horizontal connector from timeline to card */}
                    <div className={`absolute left-18 top-10 w-6 h-1 ${step.bgColor}/60 group-hover:${step.bgColor}/90 transition-all duration-300 rounded-full shadow-lg`}></div>
                    
                    {/* Enhanced card */}
                    <div className={`relative flex items-center gap-5 p-6 rounded-2xl border backdrop-blur-xl transition-all duration-500 ml-20 ${step.bgColor}/10 border-${step.color}-500/20 group-hover:border-${step.color}-400/50 group-hover:${step.bgColor}/20 group-hover:shadow-2xl group-hover:shadow-${step.color}-500/20`}>
                      
                      {/* Enhanced background effects */}
                      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <div className={`absolute inset-0 bg-gradient-to-br from-${step.color}-400/8 to-transparent rounded-2xl`}></div>
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/8 to-transparent rounded-2xl"></div>
                        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-white/5 to-transparent rounded-2xl"></div>
                      </div>
                      
                      {/* Enhanced icon container */}
                      <div className="relative">
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border-2 backdrop-blur-sm transition-all duration-500 ${step.bgColor}/20 border-${step.color}-500/40 group-hover:${step.bgColor}/40 group-hover:border-${step.color}-400/80 group-hover:shadow-lg group-hover:shadow-${step.color}-500/30`}>
                          <step.icon className={`w-8 h-8 ${step.textColor} group-hover:scale-110 transition-all duration-300`} />
                        </div>
                        
                        {/* Step number badge */}
                        <motion.div 
                          className={`absolute -top-2 -right-2 w-6 h-6 ${step.bgColor} rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg border-2 border-white/20`}
                          initial={{ scale: 0, rotate: -180 }}
                          whileInView={{ scale: 1, rotate: 0 }}
                          transition={{ delay: index * 0.2 + 0.3, type: "spring", stiffness: 200 }}
                          whileHover={{ scale: 1.2, rotate: 5 }}
                        >
                          {index + 1}
                        </motion.div>
                      </div>
                      
                      {/* Enhanced content */}
                      <div className="flex-1 relative z-10">
                        <h4 className={`text-white font-bold text-lg mb-3 transition-all duration-300 group-hover:${step.textColor} group-hover:text-xl`}>
                          {step.title}
                        </h4>
                        <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors duration-300 mb-4">
                          {step.desc}
                        </p>
                        
                        {/* Enhanced progress bar for each step */}
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-2 bg-slate-700/30 rounded-full overflow-hidden shadow-inner">
                            <motion.div 
                              className={`h-full ${step.bgColor}/90 rounded-full shadow-lg`}
                              initial={{ width: 0 }}
                              whileInView={{ width: '100%' }}
                              transition={{ delay: index * 0.2 + 1, duration: 1.2, ease: "easeOut" }}
                            />
                          </div>
                          <span className={`text-sm font-mono ${step.textColor} font-bold px-2 py-1 bg-black/20 rounded-full`}>
                            {Math.round((index + 1) * 14.3)}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              {/* Enhanced mobile completion indicator */}
              <motion.div
                className="text-center mt-16"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2.5, duration: 1 }}
                viewport={{ once: true }}
              >
                <div className="inline-flex items-center gap-4 px-8 py-5 bg-gradient-to-r from-emerald-500/25 via-blue-500/20 to-indigo-500/25 rounded-2xl border border-emerald-400/40 backdrop-blur-xl shadow-2xl">
                  <div className="flex items-center gap-2">
                    <motion.div 
                      className="w-4 h-4 bg-emerald-400 rounded-full"
                      animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <motion.div 
                      className="w-4 h-4 bg-blue-400 rounded-full"
                      animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                    />
                    <motion.div 
                      className="w-4 h-4 bg-indigo-400 rounded-full"
                      animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                    />
                  </div>
                  <span className="text-white font-bold text-xl">Complete Safety Ecosystem</span>
                  <Shield className="w-7 h-7 text-emerald-400" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* IMPACT / KPIS - Bold Numbers */}
        <section className="mb-20">
          <Card variant="glass" className="p-12">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6 leading-tight">
                  Proven Impact Across Northeast India
                </h2>
                <p className="text-lg md:text-xl text-primary-300 max-w-3xl mx-auto leading-relaxed">
                  Real numbers from real deployments — demonstrating the power of AI-driven safety
                </p>
              </motion.div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
              {[
                { number: '50,000+', label: 'Travelers Protected', icon: Users, color: 'text-emerald-400' },
                { number: '97.8%', label: 'Safety Score', icon: Shield, color: 'text-emerald-400' },
                { number: '<90s', label: 'Avg Response Time', icon: Zap, color: 'text-primary-400' },
                { number: '247', label: 'Coverage Areas', icon: MapPin, color: 'text-primary-400' },
                { number: '24/7', label: 'AI Monitoring', icon: Brain, color: 'text-purple-400' },
                { number: '94.9%', label: 'Uptime SLA', icon: CheckCircle, color: 'text-emerald-400' },
                { number: '4+', label: 'Languages', icon: MessageCircle, color: 'text-golden-400' },
                { number: '15+', label: 'Gov Partners', icon: Government, color: 'text-primary-400' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className="text-center group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="mb-4">
                    <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-2 group-hover:scale-110 transition-transform`} />
                    <div className={`text-3xl md:text-4xl font-bold ${stat.color} mb-1`}>{stat.number}</div>
                    <div className="text-primary-300 text-sm md:text-base font-medium">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Testimonial */}
            <motion.div
              className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-golden-400 fill-current" />
                ))}
              </div>
              <blockquote className="text-xl md:text-2xl text-white italic mb-6 leading-relaxed">
                "YatraKavach has transformed how we ensure tourist safety in Meghalaya. The real-time insights and instant response capabilities have given us unprecedented visibility and control."
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center">
                  <Government className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <div className="text-white font-semibold">Dr. Sarah Kumar</div>
                  <div className="text-primary-400 text-sm">Director of Tourism, Government of Meghalaya</div>
                </div>
              </div>
            </motion.div>
          </Card>
        </section>
        <motion.div
          className="mb-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 leading-tight">
              Multi-Platform Ecosystem
            </h2>
            <p className="text-lg md:text-xl text-primary-300 max-w-3xl mx-auto leading-relaxed">
              Seamlessly integrated interfaces for tourists, law enforcement, and emergency responders
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Link to="/tourist/onboarding">
                <Card variant="glass" className="h-full group cursor-pointer">
                  <div className="text-center">
                    <div className="bg-gradient-emerald p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:shadow-glow transition-all duration-300">
                      <Smartphone className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-3">Tourist App</h3>
                    <p className="text-primary-300 mb-4 text-sm md:text-base">
                      AI-powered safety companion with real-time monitoring and predictive alerts
                    </p>
                    <div className="flex items-center justify-center text-emerald-400 group-hover:translate-x-2 transition-transform">
                      <span className="font-medium">Launch App</span>
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Link to="/police/dashboard">
                <Card variant="glass" className="h-full group cursor-pointer">
                  <div className="text-center">
                    <div className="bg-gradient-primary p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:shadow-glow transition-all duration-300">
                      <Monitor className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-3">Command Center</h3>
                    <p className="text-primary-300 mb-4 text-sm md:text-base">
                      Mission-critical dashboard for real-time monitoring and rapid response coordination
                    </p>
                    <div className="flex items-center justify-center text-primary-400 group-hover:translate-x-2 transition-transform">
                      <span className="font-medium">Access Dashboard</span>
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Link to="/police/scanner">
                <Card variant="glass" className="h-full group cursor-pointer">
                  <div className="text-center">
                    <div className="bg-gradient-primary p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:shadow-glow transition-all duration-300">
                      <QrCode className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-3">QR Identity Scanner</h3>
                    <p className="text-primary-300 mb-4 text-sm md:text-base">
                      Blockchain-secured identity verification with real-time tourist authentication
                    </p>
                    <div className="flex items-center justify-center text-primary-400 group-hover:translate-x-2 transition-transform">
                      <span className="font-medium">Access Scanner</span>
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Link to="/police/analytics">
                <Card variant="glass" className="h-full group cursor-pointer">
                  <div className="text-center">
                    <div className="bg-gradient-emerald p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:shadow-glow transition-all duration-300">
                      <BarChart3 className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-3">Analytics Hub</h3>
                    <p className="text-primary-300 mb-4 text-sm md:text-base">
                      Advanced analytics with AI predictions and real-time safety insights
                    </p>
                    <div className="flex items-center justify-center text-emerald-400 group-hover:translate-x-2 transition-transform">
                      <span className="font-medium">View Analytics</span>
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Advanced Capabilities */}
        <motion.div
          className="mb-20"
          style={{ y: y2 }}
        >
          <Card variant="glass" className="p-12">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6 leading-tight">
                Next-Generation Safety Technology
              </h2>
              <p className="text-lg md:text-xl text-primary-300 max-w-3xl mx-auto leading-relaxed">
                Powered by artificial intelligence, blockchain security, and real-time analytics to create 
                an unprecedented safety ecosystem for Indian tourism
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {[
                {
                  icon: Brain,
                  title: 'AI Prediction Engine',
                  description: 'Machine learning algorithms predict and prevent incidents before they occur',
                  color: 'bg-gradient-emerald'
                },
                {
                  icon: Globe,
                  title: 'Real-time Tracking',
                  description: 'GPS monitoring with intelligent geo-fence alerts and route optimization',
                  color: 'bg-gradient-primary'
                },
                {
                  icon: Lock,
                  title: 'Blockchain Security',
                  description: 'Immutable digital identity and privacy-first data protection',
                  color: 'bg-gradient-emerald'
                },
                {
                  icon: TrendingUp,
                  title: 'Predictive Analytics',
                  description: 'Advanced data science for risk assessment and resource allocation',
                  color: 'bg-gradient-primary'
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  className="text-center group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -2 }}
                >
                  <div className={`${feature.color} p-3 md:p-4 rounded-full w-16 h-16 md:w-20 md:h-20 flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:shadow-glow transition-all duration-300`}>
                    <feature.icon className="w-8 h-8 md:w-10 md:h-10 text-white" />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-white mb-2 md:mb-3">{feature.title}</h3>
                  <p className="text-primary-300 text-xs md:text-sm leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Mobile App Showcase - Based on AquaShield Reference */}
        <motion.div
          className="mb-20"
          style={{ y: y2 }}
        >
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6 leading-tight">
                Safety in Your <span className="text-emerald-400">Pocket</span>
              </h2>
              <p className="text-lg md:text-xl text-primary-300 max-w-3xl mx-auto leading-relaxed">
                YatraKavach puts powerful safety features right in your hand with our intuitive mobile app
              </p>
            </motion.div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex justify-center relative enhanced-mockup-container"
            >
              <div className="relative">
                <InteractivePhoneDemo 
                  userMode={mockupState.userMode}
                  onDemoMount={() => {
                    setMockupState(prev => ({ ...prev, isDemoMounted: true }));
                    trackEvent('demo_mounted_features_section');
                  }}
                  onDemoEvent={(eventName, payload) => {
                    trackEvent(eventName, payload);
                    if (!mockupState.hasInteractedWithDemo) {
                      setMockupState(prev => ({ ...prev, hasInteractedWithDemo: true }));
                    }
                  }}
                  className="enhanced-mockup-download"
                />
                
                {/* Shadow and glow effects */}
                <div className="absolute -bottom-10 -left-10 w-64 h-32 bg-blue-500/20 blur-3xl rounded-full -z-10"></div>
                <div className="absolute -top-10 -right-10 w-64 h-32 bg-emerald-500/20 blur-3xl rounded-full -z-10"></div>
              </div>
            </motion.div>
            
            {/* Features List */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h3 className="text-2xl font-bold text-white">
                Key Mobile Features
              </h3>
              
              <div className="space-y-6">
                {[
                  {
                    title: "Real-time Safety Score",
                    icon: Shield,
                    description: "AI-powered safety analysis that updates in real-time based on your location and surroundings."
                  },
                  {
                    title: "One-Touch Emergency Response",
                    icon: AlertTriangle,
                    description: "One-tap emergency alert with automatic location sharing and emergency contact notification."
                  },
                  {
                    title: "Interactive Safety Maps",
                    icon: MapPin,
                    description: "View safety zones, find secure routes, and avoid high-risk areas with our interactive maps."
                  }
                ].map((feature, index) => (
                  <motion.div 
                    key={index} 
                    className="flex gap-4 items-start"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="bg-emerald-500/20 p-3 rounded-xl">
                      <feature.icon className="w-6 h-6 text-emerald-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg">{feature.title}</h4>
                      <p className="text-primary-300">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setMockupState(prev => ({ ...prev, showQRModal: true }));
                    trackEvent('download_app_clicked');
                  }}
                  className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-medium rounded-full shadow-lg shadow-emerald-500/30"
                >
                  Download App
                </motion.button>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Enhanced Statistics Section */}
        <StatsSection />

        {/* FOOTER - Contact & Legal */}
        <footer className="mt-20 pt-16 border-t border-white/10">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Company Info */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">YatraKavach</h3>
              </div>
              <p className="text-primary-300 mb-6 max-w-md leading-relaxed">
                Privacy-first AI tourist safety platform for Northeast India. 
                Protecting 50,000+ travelers with blockchain security and instant emergency response.
              </p>
              <div className="flex gap-4">
                <a href="mailto:hello@yatrakavach.com" className="text-primary-400 hover:text-emerald-400 transition-colors">
                  <Mail className="w-5 h-5" />
                </a>
                <a href="tel:+911234567890" className="text-primary-400 hover:text-emerald-400 transition-colors">
                  <Phone className="w-5 h-5" />
                </a>
                <a href="https://linkedin.com/company/yatrakavach" className="text-primary-400 hover:text-emerald-400 transition-colors">
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">Platform</h4>
              <div className="space-y-3">
                <Link to="/tourist/onboarding" className="block text-primary-400 hover:text-emerald-400 transition-colors">
                  Tourist App
                </Link>
                <Link to="/police/dashboard" className="block text-primary-400 hover:text-emerald-400 transition-colors">
                  Command Center
                </Link>
                <Link to="/police/scanner" className="block text-primary-400 hover:text-emerald-400 transition-colors">
                  QR Scanner
                </Link>
                <Link to="/police/analytics" className="block text-primary-400 hover:text-emerald-400 transition-colors">
                  Analytics Hub
                </Link>
              </div>
            </div>

            {/* Legal & Support */}
            <div>
              <h4 className="text-white font-semibold mb-4">Legal & Support</h4>
              <div className="space-y-3">
                <a href="/privacy" className="block text-primary-400 hover:text-emerald-400 transition-colors">
                  Privacy Policy
                </a>
                <a href="/terms" className="block text-primary-400 hover:text-emerald-400 transition-colors">
                  Terms of Service
                </a>
                <a href="/security" className="block text-primary-400 hover:text-emerald-400 transition-colors">
                  Security
                </a>
                <a href="/compliance" className="block text-primary-400 hover:text-emerald-400 transition-colors">
                  Compliance
                </a>
                <a href="/docs" className="block text-primary-400 hover:text-emerald-400 transition-colors">
                  Documentation
                </a>
              </div>
            </div>
          </div>

          {/* Newsletter & Copyright */}
          <div className="pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-primary-400 text-sm">
                © 2024 YatraKavach. All rights reserved. | Made in India 🇮🇳
              </div>
              <div className="flex items-center gap-4">
                <span className="text-primary-400 text-sm">Stay updated:</span>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-400 text-sm w-40"
                  />
                  <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600">
                    Subscribe
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>

      {/* Global Modals and Overlays */}
      <AnimatePresence>
        {renderQRModal()}
        {mockupState.showPilotForm && renderPilotModal()}
      </AnimatePresence>

      {/* Enhanced Floating Chat Widget */}
      <FloatingChatWidget
        languages={languages}
        currentLanguage={mockupState.currentLanguage}
        onLanguageChange={(lang) => {
          setMockupState(prev => ({ ...prev, currentLanguage: lang as 'en' | 'hi' | 'as' | 'bn' }));
          setHasNewMessage(false);
        }}
        onChatToggle={() => {
          setMockupState(prev => ({ ...prev, showChatbot: !prev.showChatbot }));
          setHasNewMessage(false);
        }}
        onFeatureClick={(feature) => {
          handleFeatureClick(feature);
        }}
        onQRModalOpen={() => setMockupState(prev => ({ ...prev, showQRModal: true }))}
        isOpen={mockupState.showChatbot}
        hasNewMessage={hasNewMessage && !mockupState.showChatbot}
      />
    </div>
  );
};

export default LandingPage;