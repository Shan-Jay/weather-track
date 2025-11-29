import React, { useState, useEffect } from 'react';
import { Cloud, CloudRain, Droplets, Wind, AlertTriangle, MapPin, RefreshCw, Activity } from 'lucide-react';

export default function FloodWeatherTracker() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [loading, setLoading] = useState(false);

  // Sri Lankan districts with simulated real-time data
  const [districts, setDistricts] = useState([
    { 
      id: 1, 
      name: 'Colombo', 
      province: 'Western',
      rainfall: 45, 
      floodLevel: 'moderate', 
      waterLevel: 2.3,
      temperature: 28,
      humidity: 78,
      windSpeed: 15,
      alerts: ['Heavy rain expected'],
      lat: 6.9271,
      lon: 79.8612
    },
    { 
      id: 2, 
      name: 'Gampaha', 
      province: 'Western',
      rainfall: 38, 
      floodLevel: 'low', 
      waterLevel: 1.8,
      temperature: 27,
      humidity: 75,
      windSpeed: 12,
      alerts: [],
      lat: 7.0873,
      lon: 80.0142
    },
    { 
      id: 3, 
      name: 'Kalutara', 
      province: 'Western',
      rainfall: 52, 
      floodLevel: 'high', 
      waterLevel: 3.5,
      temperature: 26,
      humidity: 82,
      windSpeed: 18,
      alerts: ['Flood warning', 'Evacuation advised'],
      lat: 6.5854,
      lon: 79.9607
    },
    { 
      id: 4, 
      name: 'Kandy', 
      province: 'Central',
      rainfall: 65, 
      floodLevel: 'high', 
      waterLevel: 3.2,
      temperature: 24,
      humidity: 85,
      windSpeed: 20,
      alerts: ['Heavy rainfall alert'],
      lat: 7.2906,
      lon: 80.6337
    },
    { 
      id: 5, 
      name: 'Matale', 
      province: 'Central',
      rainfall: 48, 
      floodLevel: 'moderate', 
      waterLevel: 2.5,
      temperature: 25,
      humidity: 80,
      windSpeed: 16,
      alerts: [],
      lat: 7.4675,
      lon: 80.6234
    },
    { 
      id: 6, 
      name: 'Galle', 
      province: 'Southern',
      rainfall: 42, 
      floodLevel: 'moderate', 
      waterLevel: 2.1,
      temperature: 29,
      humidity: 76,
      windSpeed: 14,
      alerts: ['Moderate rain expected'],
      lat: 6.0535,
      lon: 80.2210
    },
    { 
      id: 7, 
      name: 'Matara', 
      province: 'Southern',
      rainfall: 55, 
      floodLevel: 'high', 
      waterLevel: 3.0,
      temperature: 28,
      humidity: 79,
      windSpeed: 17,
      alerts: ['Flood watch'],
      lat: 5.9549,
      lon: 80.5550
    },
    { 
      id: 8, 
      name: 'Ratnapura', 
      province: 'Sabaragamuwa',
      rainfall: 78, 
      floodLevel: 'critical', 
      waterLevel: 4.2,
      temperature: 25,
      humidity: 88,
      windSpeed: 22,
      alerts: ['Critical flood warning', 'Landslide risk', 'Immediate evacuation'],
      lat: 6.6828,
      lon: 80.4036
    },
    { 
      id: 9, 
      name: 'Badulla', 
      province: 'Uva',
      rainfall: 58, 
      floodLevel: 'moderate', 
      waterLevel: 2.6,
      temperature: 23,
      humidity: 81,
      windSpeed: 19,
      alerts: [],
      lat: 6.9934,
      lon: 81.0550
    },
    { 
      id: 10, 
      name: 'Trincomalee', 
      province: 'Eastern',
      rainfall: 25, 
      floodLevel: 'low', 
      waterLevel: 1.2,
      temperature: 30,
      humidity: 70,
      windSpeed: 10,
      alerts: [],
      lat: 8.5874,
      lon: 81.2152
    }
  ]);

  const getFloodColor = (level:string) => {
    switch(level) {
      case 'critical': return 'bg-red-600';
      case 'high': return 'bg-orange-500';
      case 'moderate': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getFloodTextColor = (level:string) => {
    switch(level) {
      case 'critical': return 'text-red-600';
      case 'high': return 'text-orange-500';
      case 'moderate': return 'text-yellow-600';
      case 'low': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  const simulateDataUpdate = () => {
    setLoading(true);
    setTimeout(() => {
      setDistricts(prev => prev.map(d => ({
        ...d,
        rainfall: Math.max(0, d.rainfall + (Math.random() - 0.5) * 10),
        waterLevel: Math.max(0, d.waterLevel + (Math.random() - 0.5) * 0.3),
        temperature: d.temperature + (Math.random() - 0.5) * 2,
        humidity: Math.min(100, Math.max(50, d.humidity + (Math.random() - 0.5) * 5)),
        windSpeed: Math.max(0, d.windSpeed + (Math.random() - 0.5) * 3)
      })));
      setLastUpdated(new Date());
      setLoading(false);
    }, 1000);
  };

  useEffect(() => {
    const interval = setInterval(simulateDataUpdate, 30000);
    return () => clearInterval(interval);
  }, []);

  const criticalDistricts = districts.filter(d => d.floodLevel === 'critical' || d.floodLevel === 'high');
  const avgRainfall = (districts.reduce((sum, d) => sum + d.rainfall, 0) / districts.length).toFixed(1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-900 text-white">
      {/* Header */}
      <div className="bg-blue-950/50 backdrop-blur-md border-b border-blue-700/30 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Activity className="w-8 h-8 text-cyan-400" />
              <div>
                <h1 className="text-2xl font-bold">Sri Lanka Flood & Weather Tracker</h1>
                <p className="text-sm text-cyan-300">Real-time monitoring system</p>
              </div>
            </div>
            <button 
              onClick={simulateDataUpdate}
              disabled={loading}
              className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 px-4 py-2 rounded-lg transition disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
          <div className="text-xs text-cyan-300 mt-2">
            Last updated: {lastUpdated.toLocaleTimeString()}
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex gap-2 bg-blue-950/50 p-2 rounded-lg">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-md transition flex-1 ${activeTab === 'overview' ? 'bg-cyan-600' : 'hover:bg-blue-800/50'}`}
          >
            Overview
          </button>
          <button 
            onClick={() => setActiveTab('districts')}
            className={`px-4 py-2 rounded-md transition flex-1 ${activeTab === 'districts' ? 'bg-cyan-600' : 'hover:bg-blue-800/50'}`}
          >
            Districts
          </button>
          <button 
            onClick={() => setActiveTab('alerts')}
            className={`px-4 py-2 rounded-md transition flex-1 ${activeTab === 'alerts' ? 'bg-cyan-600' : 'hover:bg-blue-800/50'}`}
          >
            Alerts
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-8">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-blue-950/50 backdrop-blur-md rounded-xl p-6 border border-blue-700/30">
                <div className="flex items-center gap-3 mb-2">
                  <AlertTriangle className="w-6 h-6 text-red-400" />
                  <h3 className="font-semibold">Critical Areas</h3>
                </div>
                <p className="text-3xl font-bold">{criticalDistricts.length}</p>
                <p className="text-sm text-cyan-300">Districts at risk</p>
              </div>

              <div className="bg-blue-950/50 backdrop-blur-md rounded-xl p-6 border border-blue-700/30">
                <div className="flex items-center gap-3 mb-2">
                  <CloudRain className="w-6 h-6 text-blue-400" />
                  <h3 className="font-semibold">Avg Rainfall</h3>
                </div>
                <p className="text-3xl font-bold">{avgRainfall} mm</p>
                <p className="text-sm text-cyan-300">Last 24 hours</p>
              </div>

              <div className="bg-blue-950/50 backdrop-blur-md rounded-xl p-6 border border-blue-700/30">
                <div className="flex items-center gap-3 mb-2">
                  <MapPin className="w-6 h-6 text-green-400" />
                  <h3 className="font-semibold">Monitored</h3>
                </div>
                <p className="text-3xl font-bold">{districts.length}</p>
                <p className="text-sm text-cyan-300">Districts tracked</p>
              </div>

              <div className="bg-blue-950/50 backdrop-blur-md rounded-xl p-6 border border-blue-700/30">
                <div className="flex items-center gap-3 mb-2">
                  <Activity className="w-6 h-6 text-yellow-400" />
                  <h3 className="font-semibold">Active Alerts</h3>
                </div>
                <p className="text-3xl font-bold">
                  {districts.reduce((sum, d) => sum + d.alerts.length, 0)}
                </p>
                <p className="text-sm text-cyan-300">Current warnings</p>
              </div>
            </div>

            {/* Map Visualization */}
            <div className="bg-blue-950/50 backdrop-blur-md rounded-xl p-6 border border-blue-700/30">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                District Status Map
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {districts.map(district => (
                  <div 
                    key={district.id}
                    onClick={() => {
                      //@ts-ignore
                      setSelectedDistrict(district);
                      setActiveTab('districts');
                    }}
                    className={`${getFloodColor(district.floodLevel)} rounded-lg p-4 cursor-pointer hover:opacity-80 transition`}
                  >
                    <div className="font-semibold text-sm mb-1">{district.name}</div>
                    <div className="text-xs opacity-90">{district.province}</div>
                    <div className="text-xs mt-2 font-bold uppercase">{district.floodLevel}</div>
                    <div className="text-xs mt-1">{district.rainfall.toFixed(1)} mm</div>
                  </div>
                ))}
              </div>
              <div className="flex gap-4 mt-4 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-600 rounded"></div>
                  <span>Critical</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-orange-500 rounded"></div>
                  <span>High</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                  <span>Moderate</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-500 rounded"></div>
                  <span>Low</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Districts Tab */}
        {activeTab === 'districts' && (
          <div className="space-y-4">
            {districts.map(district => (
              <div key={district.id} className="bg-blue-950/50 backdrop-blur-md rounded-xl p-6 border border-blue-700/30">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      {district.name}
                      <span className={`text-sm px-2 py-1 rounded ${getFloodColor(district.floodLevel)}`}>
                        {district.floodLevel.toUpperCase()}
                      </span>
                    </h3>
                    <p className="text-cyan-300">{district.province} Province</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <CloudRain className="w-5 h-5 text-blue-400" />
                    <div>
                      <div className="text-xs text-cyan-300">Rainfall</div>
                      <div className="font-bold">{district.rainfall.toFixed(1)} mm</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Droplets className="w-5 h-5 text-cyan-400" />
                    <div>
                      <div className="text-xs text-cyan-300">Water Level</div>
                      <div className="font-bold">{district.waterLevel.toFixed(1)} m</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Cloud className="w-5 h-5 text-gray-400" />
                    <div>
                      <div className="text-xs text-cyan-300">Temperature</div>
                      <div className="font-bold">{district.temperature.toFixed(1)}°C</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Droplets className="w-5 h-5 text-blue-300" />
                    <div>
                      <div className="text-xs text-cyan-300">Humidity</div>
                      <div className="font-bold">{district.humidity.toFixed(0)}%</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Wind className="w-5 h-5 text-gray-300" />
                    <div>
                      <div className="text-xs text-cyan-300">Wind Speed</div>
                      <div className="font-bold">{district.windSpeed.toFixed(1)} km/h</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-green-400" />
                    <div>
                      <div className="text-xs text-cyan-300">Location</div>
                      <div className="text-xs font-mono">{district.lat.toFixed(2)}, {district.lon.toFixed(2)}</div>
                    </div>
                  </div>
                </div>

                {district.alerts.length > 0 && (
                  <div className="bg-red-900/30 border border-red-500/50 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-4 h-4 text-red-400" />
                      <span className="font-semibold text-sm">Active Alerts</span>
                    </div>
                    <ul className="space-y-1">
                      {district.alerts.map((alert, idx) => (
                        <li key={idx} className="text-sm">• {alert}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Alerts Tab */}
        {activeTab === 'alerts' && (
          <div className="space-y-4">
            <div className="bg-blue-950/50 backdrop-blur-md rounded-xl p-6 border border-blue-700/30">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                Active Warnings & Alerts
              </h2>
              
              {districts.filter(d => d.alerts.length > 0).length === 0 ? (
                <p className="text-cyan-300">No active alerts at this time.</p>
              ) : (
                <div className="space-y-3">
                  {districts.filter(d => d.alerts.length > 0).map(district => (
                    <div key={district.id} className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-bold text-lg">{district.name}</h3>
                          <p className="text-sm text-cyan-300">{district.province} Province</p>
                        </div>
                        <span className={`text-xs px-3 py-1 rounded-full ${getFloodColor(district.floodLevel)}`}>
                          {district.floodLevel.toUpperCase()}
                        </span>
                      </div>
                      <div className="space-y-1">
                        {district.alerts.map((alert, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-sm">
                            <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                            <span>{alert}</span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-3 pt-3 border-t border-red-500/30 text-sm grid grid-cols-3 gap-2">
                        <div>
                          <span className="text-cyan-300">Rainfall: </span>
                          <span className="font-bold">{district.rainfall.toFixed(1)} mm</span>
                        </div>
                        <div>
                          <span className="text-cyan-300">Water Level: </span>
                          <span className="font-bold">{district.waterLevel.toFixed(1)} m</span>
                        </div>
                        <div>
                          <span className="text-cyan-300">Wind: </span>
                          <span className="font-bold">{district.windSpeed.toFixed(1)} km/h</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Safety Information */}
            <div className="bg-blue-950/50 backdrop-blur-md rounded-xl p-6 border border-blue-700/30">
              <h3 className="text-lg font-bold mb-3">Emergency Contacts</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="bg-blue-900/30 rounded p-3">
                  <div className="font-semibold">Disaster Management Centre</div>
                  <div className="text-cyan-300">117 (Emergency Hotline)</div>
                </div>
                <div className="bg-blue-900/30 rounded p-3">
                  <div className="font-semibold">Meteorology Department</div>
                  <div className="text-cyan-300">+94 11 269 4846</div>
                </div>
                <div className="bg-blue-900/30 rounded p-3">
                  <div className="font-semibold">Police Emergency</div>
                  <div className="text-cyan-300">119</div>
                </div>
                <div className="bg-blue-900/30 rounded p-3">
                  <div className="font-semibold">Ambulance Service</div>
                  <div className="text-cyan-300">1990</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-blue-950/50 backdrop-blur-md border-t border-blue-700/30 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-center">
            <p className="text-sm text-cyan-300">Powered By D3 Solutions</p>
          </div>
        </div>
      </div>
    </div>
  );
}
