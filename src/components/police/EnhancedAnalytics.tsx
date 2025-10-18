import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  Users,
  AlertTriangle,
  MapPin,
  Clock,
  Activity,
  Download,
  RefreshCw,
  Target,
  Zap,
  Shield
} from 'lucide-react';

interface MetricCard {
  title: string;
  value: string;
  change: number;
  trend: 'up' | 'down';
  icon: any;
  color: string;
}

const EnhancedAnalytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState('7d');

  const metrics: MetricCard[] = [
    {
      title: 'Total Tourists',
      value: '12,847',
      change: 12.5,
      trend: 'up',
      icon: Users,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Active Alerts',
      value: '23',
      change: -8.3,
      trend: 'down',
      icon: AlertTriangle,
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'Safety Score',
      value: '94.2%',
      change: 2.1,
      trend: 'up',
      icon: Shield,
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Response Time',
      value: '2.3m',
      change: -15.2,
      trend: 'down',
      icon: Clock,
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const topLocations = [
    { name: 'Taj Mahal', visitors: 4532, risk: 'low', trend: 12 },
    { name: 'Red Fort', visitors: 3821, risk: 'medium', trend: -5 },
    { name: 'Qutub Minar', visitors: 2945, risk: 'low', trend: 8 },
    { name: 'India Gate', visitors: 2134, risk: 'low', trend: 15 },
    { name: 'Lotus Temple', visitors: 1876, risk: 'medium', trend: -3 }
  ];

  const hourlyActivity = [
    { hour: '00:00', value: 120 },
    { hour: '03:00', value: 80 },
    { hour: '06:00', value: 250 },
    { hour: '09:00', value: 680 },
    { hour: '12:00', value: 920 },
    { hour: '15:00', value: 850 },
    { hour: '18:00', value: 640 },
    { hour: '21:00', value: 380 }
  ];

  const riskDistribution = [
    { category: 'Low Risk', count: 8234, percentage: 64, color: 'bg-green-500' },
    { category: 'Medium Risk', count: 3456, percentage: 27, color: 'bg-yellow-500' },
    { category: 'High Risk', count: 1157, percentage: 9, color: 'bg-red-500' }
  ];

  const maxActivity = Math.max(...hourlyActivity.map(h => h.value));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
            <p className="text-gray-600">Real-time insights and data visualization</p>
          </div>

          <div className="flex items-center gap-3">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="24h">Last 24 Hours</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
            </select>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <RefreshCw className="w-5 h-5 text-gray-600" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-shadow flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              Export
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4 }}
            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all overflow-hidden"
          >
            <div className={`h-2 bg-gradient-to-r ${metric.color}`} />
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 bg-gradient-to-br ${metric.color} rounded-xl`}>
                  {React.createElement(metric.icon, { className: 'w-6 h-6 text-white' })}
                </div>
                <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
                  metric.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                }`}>
                  {React.createElement(metric.trend === 'up' ? TrendingUp : TrendingDown, { 
                    className: 'w-3 h-3' 
                  })}
                  {Math.abs(metric.change)}%
                </div>
              </div>
              <h3 className="text-gray-600 text-sm mb-1">{metric.title}</h3>
              <p className="text-3xl font-bold text-gray-900">{metric.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Hourly Activity Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 bg-white rounded-2xl shadow-xl p-6 border border-gray-100"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-600" />
                Tourist Activity by Hour
              </h2>
              <p className="text-sm text-gray-500 mt-1">Peak hours and traffic patterns</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm font-semibold">
                Today
              </button>
              <button className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-sm font-semibold">
                Week
              </button>
            </div>
          </div>

          {/* Bar Chart */}
          <div className="flex items-end justify-between gap-3 h-64">
            {hourlyActivity.map((item, index) => (
              <motion.div
                key={item.hour}
                initial={{ height: 0 }}
                animate={{ height: `${(item.value / maxActivity) * 100}%` }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                className="flex-1 flex flex-col items-center gap-2"
              >
                <div className="relative w-full group">
                  <div
                    className="w-full bg-gradient-to-t from-blue-600 to-purple-600 rounded-t-lg transition-all duration-300 hover:from-blue-700 hover:to-purple-700"
                    style={{ height: `${(item.value / maxActivity) * 200}px` }}
                  />
                  
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <div className="bg-gray-900 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap shadow-lg">
                      <p className="font-semibold">{item.value} visitors</p>
                      <p className="text-xs text-gray-300">{item.hour}</p>
                    </div>
                  </div>
                </div>
                <span className="text-xs text-gray-600 font-medium">{item.hour}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Risk Distribution */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100"
        >
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Target className="w-5 h-5 text-blue-600" />
            Risk Distribution
          </h2>

          <div className="space-y-4 mb-6">
            {riskDistribution.map((item, index) => (
              <motion.div
                key={item.category}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-700">{item.category}</span>
                  <span className="text-sm font-bold text-gray-900">{item.count}</span>
                </div>
                <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.percentage}%` }}
                    transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                    className={`absolute inset-y-0 left-0 ${item.color} rounded-full`}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">{item.percentage}% of total</p>
              </motion.div>
            ))}
          </div>

          {/* Pie Chart Visualization */}
          <div className="relative">
            <svg viewBox="0 0 200 200" className="w-full">
              {riskDistribution.reduce((acc, item, index) => {
                const startAngle = acc.angle;
                const angle = (item.percentage / 100) * 360;
                const endAngle = startAngle + angle;
                
                const startRad = (startAngle - 90) * (Math.PI / 180);
                const endRad = (endAngle - 90) * (Math.PI / 180);
                
                const x1 = 100 + 80 * Math.cos(startRad);
                const y1 = 100 + 80 * Math.sin(startRad);
                const x2 = 100 + 80 * Math.cos(endRad);
                const y2 = 100 + 80 * Math.sin(endRad);
                
                const largeArc = angle > 180 ? 1 : 0;
                
                const pathData = [
                  `M 100 100`,
                  `L ${x1} ${y1}`,
                  `A 80 80 0 ${largeArc} 1 ${x2} ${y2}`,
                  `Z`
                ].join(' ');

                const colors = ['#10b981', '#eab308', '#ef4444'];
                
                acc.elements.push(
                  <motion.path
                    key={item.category}
                    d={pathData}
                    fill={colors[index]}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                  />
                );
                
                acc.angle = endAngle;
                return acc;
              }, { angle: 0, elements: [] as React.ReactNode[] }).elements}
              
              <circle cx="100" cy="100" r="50" fill="white" />
              <text x="100" y="95" textAnchor="middle" className="text-2xl font-bold fill-gray-900">
                {riskDistribution.reduce((sum, item) => sum + item.count, 0)}
              </text>
              <text x="100" y="110" textAnchor="middle" className="text-xs fill-gray-500">
                Total
              </text>
            </svg>
          </div>
        </motion.div>
      </div>

      {/* Top Locations & Predictions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Locations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100"
        >
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-600" />
            Top Locations
          </h2>

          <div className="space-y-4">
            {topLocations.map((location, index) => (
              <motion.div
                key={location.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="p-4 border border-gray-200 rounded-xl hover:border-blue-300 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{location.name}</h3>
                      <p className="text-sm text-gray-500">{location.visitors} visitors</p>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    location.risk === 'low' ? 'bg-green-100 text-green-700' :
                    location.risk === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {location.risk} risk
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(location.visitors / 4532) * 100}%` }}
                      transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
                    />
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-semibold ${
                    location.trend > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {React.createElement(location.trend > 0 ? TrendingUp : TrendingDown, { 
                      className: 'w-3 h-3' 
                    })}
                    {Math.abs(location.trend)}%
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* AI Predictions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl shadow-xl p-6 text-white"
        >
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Zap className="w-5 h-5" />
            AI Predictions & Insights
          </h2>

          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 bg-yellow-400 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-yellow-900" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">Peak Traffic Alert</h3>
                  <p className="text-sm text-blue-100">
                    Expected 40% increase in tourist activity at Taj Mahal tomorrow (12-2 PM)
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-400 rounded-lg">
                  <Shield className="w-5 h-5 text-green-900" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">Safety Improvement</h3>
                  <p className="text-sm text-blue-100">
                    Overall safety score improved by 12% over last month
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.0 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-400 rounded-lg">
                  <Users className="w-5 h-5 text-blue-900" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">Registration Trend</h3>
                  <p className="text-sm text-blue-100">
                    Tourist registrations up 25% compared to last week
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 bg-purple-400 rounded-lg">
                  <Clock className="w-5 h-5 text-purple-900" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">Response Efficiency</h3>
                  <p className="text-sm text-blue-100">
                    Average emergency response time reduced to 2.3 minutes
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full mt-6 bg-white text-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors"
          >
            View Detailed Report
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default EnhancedAnalytics;
