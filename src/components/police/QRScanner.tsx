import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Camera, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle,
  Scan,
  Shield,
  Clock,
  MapPin,
  FileText,
  Loader2
} from 'lucide-react';

interface ScanResult {
  id: string;
  name: string;
  nationality: string;
  passportNumber: string;
  registrationStatus: 'verified' | 'pending' | 'flagged';
  timestamp: string;
  location: string;
  verificationScore: number;
}

const QRScanner: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [scanHistory, setScanHistory] = useState<ScanResult[]>([]);
  const [systemStatus] = useState({
    database: 'online',
    blockchain: 'synced',
    scanner: 'ready'
  });

  // Simulate QR scan
  const simulateScan = () => {
    setIsScanning(true);
    setScanResult(null);

    setTimeout(() => {
      const mockResult: ScanResult = {
        id: `TRS${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        name: ['John Smith', 'Maria Garcia', 'Ahmed Hassan', 'Li Wei'][Math.floor(Math.random() * 4)],
        nationality: ['USA', 'Spain', 'Egypt', 'China'][Math.floor(Math.random() * 4)],
        passportNumber: `P${Math.random().toString(36).substr(2, 8).toUpperCase()}`,
        registrationStatus: ['verified', 'verified', 'pending', 'flagged'][Math.floor(Math.random() * 4)] as any,
        timestamp: new Date().toISOString(),
        location: 'Taj Mahal Security Checkpoint',
        verificationScore: Math.floor(Math.random() * 30) + 70
      };

      setScanResult(mockResult);
      setScanHistory(prev => [mockResult, ...prev.slice(0, 9)]);
      setIsScanning(false);
    }, 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'text-green-500';
      case 'pending': return 'text-yellow-500';
      case 'flagged': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified': return CheckCircle2;
      case 'pending': return Clock;
      case 'flagged': return AlertTriangle;
      default: return XCircle;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">QR Scanner</h1>
        <p className="text-gray-600">Verify tourist identity and registration status</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Scanner Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-2"
        >
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            {/* System Status Bar */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4">
              <div className="flex items-center justify-between text-white">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-sm">Database: {systemStatus.database}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-sm">Blockchain: {systemStatus.blockchain}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-sm">Scanner: {systemStatus.scanner}</span>
                  </div>
                </div>
                <Shield className="w-5 h-5" />
              </div>
            </div>

            {/* Scanner Area */}
            <div className="p-8">
              <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-12 mb-6">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDIwIEwgMjAgMCBNIDAgMCBMIDIwIDIwIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-50" />
                
                <div className="relative">
                  <div className="flex flex-col items-center justify-center">
                    {isScanning ? (
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-center"
                      >
                        <Loader2 className="w-24 h-24 text-blue-400 mx-auto mb-6 animate-spin" />
                        <p className="text-white text-xl mb-2">Scanning QR Code...</p>
                        <p className="text-gray-400">Verifying with blockchain</p>
                        
                        {/* Scanning Animation */}
                        <motion.div
                          animate={{ y: [0, 200, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="w-64 h-1 bg-blue-400 mx-auto mt-8 rounded-full shadow-lg shadow-blue-400/50"
                        />
                      </motion.div>
                    ) : (
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-center"
                      >
                        <Camera className="w-24 h-24 text-gray-400 mx-auto mb-6" />
                        <p className="text-white text-xl mb-2">Ready to Scan</p>
                        <p className="text-gray-400">Position QR code within frame</p>
                      </motion.div>
                    )}
                  </div>

                  {/* Scanner Frame Corners */}
                  <div className="absolute top-0 left-0 w-16 h-16 border-l-4 border-t-4 border-blue-400 rounded-tl-2xl" />
                  <div className="absolute top-0 right-0 w-16 h-16 border-r-4 border-t-4 border-blue-400 rounded-tr-2xl" />
                  <div className="absolute bottom-0 left-0 w-16 h-16 border-l-4 border-b-4 border-blue-400 rounded-bl-2xl" />
                  <div className="absolute bottom-0 right-0 w-16 h-16 border-r-4 border-b-4 border-blue-400 rounded-br-2xl" />
                </div>
              </div>

              {/* Scan Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={simulateScan}
                disabled={isScanning}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-shadow disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Scan className="w-6 h-6" />
                {isScanning ? 'Scanning...' : 'Start Scan'}
              </motion.button>

              {/* Scan Result */}
              <AnimatePresence mode="wait">
                {scanResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="mt-6"
                  >
                    <div className={`border-2 rounded-2xl p-6 ${
                      scanResult.registrationStatus === 'verified' ? 'border-green-200 bg-green-50' :
                      scanResult.registrationStatus === 'pending' ? 'border-yellow-200 bg-yellow-50' :
                      'border-red-200 bg-red-50'
                    }`}>
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-1">{scanResult.name}</h3>
                          <p className="text-gray-600">{scanResult.nationality}</p>
                        </div>
                        {React.createElement(getStatusIcon(scanResult.registrationStatus), {
                          className: `w-12 h-12 ${getStatusColor(scanResult.registrationStatus)}`
                        })}
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Tourist ID</p>
                          <p className="font-mono text-sm font-semibold">{scanResult.id}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Passport</p>
                          <p className="font-mono text-sm font-semibold">{scanResult.passportNumber}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Status</p>
                          <p className={`text-sm font-semibold capitalize ${getStatusColor(scanResult.registrationStatus)}`}>
                            {scanResult.registrationStatus}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Verification Score</p>
                          <p className="text-sm font-semibold">{scanResult.verificationScore}%</p>
                        </div>
                      </div>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-600">{scanResult.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-600">{new Date(scanResult.timestamp).toLocaleString()}</span>
                        </div>
                      </div>

                      {scanResult.registrationStatus === 'verified' && (
                        <div className="flex gap-2">
                          <button className="flex-1 bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors">
                            Grant Access
                          </button>
                          <button className="px-4 bg-gray-200 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-colors">
                            <FileText className="w-5 h-5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Scan History Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1"
        >
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Recent Scans
            </h2>

            <div className="space-y-3">
              {scanHistory.length === 0 ? (
                <p className="text-gray-500 text-sm text-center py-8">No scans yet</p>
              ) : (
                scanHistory.map((scan, index) => (
                  <motion.div
                    key={scan.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-900 truncate">{scan.name}</p>
                        <p className="text-xs text-gray-500">{scan.nationality}</p>
                      </div>
                      {React.createElement(getStatusIcon(scan.registrationStatus), {
                        className: `w-5 h-5 flex-shrink-0 ${getStatusColor(scan.registrationStatus)}`
                      })}
                    </div>
                    <p className="text-xs text-gray-600 font-mono">{scan.id}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {new Date(scan.timestamp).toLocaleTimeString()}
                    </p>
                  </motion.div>
                ))
              )}
            </div>
          </div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl shadow-xl p-6 text-white"
          >
            <h3 className="text-lg font-bold mb-4">Today's Statistics</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Total Scans</span>
                <span className="text-2xl font-bold">{scanHistory.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Verified</span>
                <span className="text-xl font-bold text-green-300">
                  {scanHistory.filter(s => s.registrationStatus === 'verified').length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Pending</span>
                <span className="text-xl font-bold text-yellow-300">
                  {scanHistory.filter(s => s.registrationStatus === 'pending').length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Flagged</span>
                <span className="text-xl font-bold text-red-300">
                  {scanHistory.filter(s => s.registrationStatus === 'flagged').length}
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default QRScanner;
