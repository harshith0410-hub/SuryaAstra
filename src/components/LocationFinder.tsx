/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, Battery, Compass, ShieldAlert, Navigation, Star, Clock, Filter, RefreshCw, Layers, Globe, ExternalLink } from 'lucide-react';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import { BENCH_LOCATIONS } from '../data/benches';
import { BenchLocation } from '../types';

export default function LocationFinder() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBench, setSelectedBench] = useState<BenchLocation>(BENCH_LOCATIONS[2]); // Cubbon Park default
  const [selectedLocality, setSelectedLocality] = useState<string>('Cubbon Park');
  const [filterType, setFilterType] = useState<'all' | 'park' | 'metro' | 'high-battery'>('all');
  const [showSatellite, setShowSatellite] = useState(true);

  const apiKey = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';

  // List of all valid localities
  const localities = [
    'Bengaluru', 'Rajajinagar', 'Malleswaram', 'Jayanagar', 'Sadashivanagar',
    'Majestic', 'Cubbon Park', 'Indiranagar', 'Yeshwanthpur', 'Whitefield',
    'Electronic City', 'Vijayanagar', 'Banashankari', 'JP Nagar', 'Hebbal', 'KR Puram'
  ];

  // Autocomplete filtered list based on search
  const suggestions = useMemo(() => {
    if (!searchQuery) return [];
    return localities.filter(loc =>
      loc.toLowerCase().includes(searchQuery.toLowerCase()) && loc !== 'Bengaluru'
    );
  }, [searchQuery]);

  // Handle selecting a locality
  const handleSelectLocality = (locality: string) => {
    setSelectedLocality(locality);
    setSearchQuery('');

    // Find the bench corresponding to this locality
    const match = BENCH_LOCATIONS.find(b => b.locality.toLowerCase() === locality.toLowerCase());
    if (match) {
      setSelectedBench(match);
    } else {
      const majesticBench = BENCH_LOCATIONS.find(b => b.locality === 'Majestic');
      if (majesticBench) setSelectedBench(majesticBench);
    }
  };

  // Filter benches based on filter tabs
  const filteredBenches = useMemo(() => {
    return BENCH_LOCATIONS.filter(bench => {
      if (filterType === 'park') {
        return bench.name.toLowerCase().includes('park') || bench.name.toLowerCase().includes('garden') || bench.name.toLowerCase().includes('gazebo');
      }
      if (filterType === 'metro') {
        return bench.metroStation.toLowerCase().includes('metro');
      }
      if (filterType === 'high-battery') {
        return bench.batteryStatus >= 90;
      }
      return true;
    });
  }, [filterType]);

  // Reset search and filters
  const handleReset = () => {
    setSelectedLocality('Cubbon Park');
    setSelectedBench(BENCH_LOCATIONS[2]);
    setFilterType('all');
    setSearchQuery('');
  };

  // Google Maps embed URL as high-fidelity fallback when API key is pending
  const googleMapsEmbedUrl = `https://maps.google.com/maps?q=${selectedBench.latLng.lat},${selectedBench.latLng.lng}&t=${showSatellite ? 'k' : 'm'}&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="nearby-bench" className="py-24 bg-brand-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-brand-light border border-brand-text/10 px-4 py-2 rounded-full">
            <MapPin className="w-4 h-4 text-brand-accent" />
            <span className="text-[10px] font-black text-brand-text uppercase tracking-widest font-mono">
              02. LIVE GOOGLE MAPS TRACKER
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-brand-text tracking-tight leading-tight">
            Find Your SuryaAstra Bench
          </h2>
          <p className="text-sm sm:text-base text-brand-text/70 font-sans max-w-xl mx-auto">
            Trace active civil solar assets directly on Google Maps with real satellite imagery, real-time power metrics, battery status, and precise navigation coordinates across Bengaluru.
          </p>
        </div>

        {/* Map Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white/70 backdrop-blur-md p-6 rounded-3xl border border-white shadow-xl">
          
          {/* Left Column: Interactive Search Panel (4 cols) */}
          <div className="lg:col-span-4 flex flex-col space-y-5 border-r border-brand-text/5 pr-0 lg:pr-6">
            
            {/* Search Input Box */}
            <div className="relative">
              <label className="block text-[10px] font-black text-brand-text uppercase tracking-widest font-mono mb-2">
                Search Neighborhood Zones
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter e.g. Rajajinagar, Jayanagar..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-brand-light/50 border border-brand-text/10 focus:border-brand-accent focus:bg-white rounded-2xl text-sm text-brand-text focus:outline-none transition-all placeholder-brand-text/40"
                />
                <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-brand-text/40" />
              </div>

              {/* Suggestions Dropdown */}
              <AnimatePresence>
                {suggestions.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="absolute left-0 right-0 z-30 mt-2 bg-white rounded-2xl border border-brand-text/10 shadow-2xl overflow-hidden divide-y divide-brand-text/5"
                  >
                    {suggestions.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => handleSelectLocality(loc)}
                        className="w-full px-4 py-3 text-left text-sm text-brand-text hover:bg-brand-light transition-colors flex items-center space-x-2 cursor-pointer"
                      >
                        <MapPin className="w-4 h-4 text-brand-accent shrink-0" />
                        <span>{loc}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quick Suggestions Chips */}
            <div className="space-y-2">
              <span className="block text-[10px] font-black text-brand-text/60 uppercase tracking-widest font-mono">
                Popular Search Zones
              </span>
              <div className="flex flex-wrap gap-1.5">
                {['Malleswaram', 'Rajajinagar', 'Cubbon Park', 'Jayanagar', 'Sadashivanagar', 'Majestic'].map((zone) => (
                  <button
                    key={zone}
                    onClick={() => handleSelectLocality(zone)}
                    className={`text-[11px] px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                      selectedLocality.toLowerCase() === zone.toLowerCase()
                        ? 'bg-brand-accent border-brand-accent text-white font-bold shadow-md shadow-brand-accent/20'
                        : 'bg-brand-light border-brand-text/10 text-brand-text/80 hover:border-brand-text/30'
                    }`}
                  >
                    {zone}
                  </button>
                ))}
              </div>
            </div>

            {/* Filters */}
            <div className="space-y-2 pt-2 border-t border-brand-text/10">
              <span className="text-[10px] font-black text-brand-text/60 uppercase tracking-widest font-mono flex items-center space-x-1.5">
                <Filter className="w-3.5 h-3.5 text-brand-accent" />
                <span>Filter Map Layers</span>
              </span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'all', label: 'All Benches' },
                  { id: 'park', label: 'Parks & Gardens' },
                  { id: 'metro', label: 'Metro Stations' },
                  { id: 'high-battery', label: 'High Charge 🔋' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setFilterType(item.id as any)}
                    className={`px-3 py-2.5 text-[11px] rounded-xl border text-left font-bold transition-all cursor-pointer ${
                      filterType === item.id
                        ? 'bg-brand-accent border-brand-accent text-white font-black shadow-md shadow-brand-accent/15'
                        : 'bg-brand-light border-brand-text/10 text-brand-text hover:bg-brand-muted'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Bench List */}
            <div className="flex-1 overflow-y-auto max-h-[280px] space-y-2.5 pr-2 scrollbar-thin scrollbar-thumb-brand-light">
              <span className="block text-[10px] font-black text-brand-text/60 uppercase tracking-widest font-mono">
                Active Benches nearby ({filteredBenches.length})
              </span>
              {filteredBenches.map((bench) => {
                const isSelected = selectedBench.id === bench.id;
                return (
                  <div
                    key={bench.id}
                    onClick={() => {
                      setSelectedBench(bench);
                      setSelectedLocality(bench.locality);
                    }}
                    className={`p-4 rounded-2xl border cursor-pointer text-left transition-all ${
                      isSelected
                        ? 'bg-[#1a1a1a] text-white border-[#1a1a1a] shadow-lg scale-[0.99]'
                        : 'bg-white/60 border-brand-text/5 hover:bg-brand-light/40 text-brand-text'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <h4 className={`font-sans font-black text-sm truncate max-w-[170px] ${isSelected ? 'text-white' : 'text-brand-text'}`}>
                        {bench.name}
                      </h4>
                      <span className={`text-[9px] px-2 py-0.5 rounded-md font-mono font-bold uppercase shrink-0 ${isSelected ? 'bg-white/10 text-brand-yellow' : 'bg-brand-light text-brand-text'}`}>
                        {bench.distance} km
                      </span>
                    </div>
                    <p className={`text-[11px] font-sans mt-1 line-clamp-1 ${isSelected ? 'text-white/60' : 'text-brand-text/70'}`}>
                      📍 {bench.metroStation}
                    </p>
                    <div className={`flex justify-between items-center mt-3 border-t pt-2 text-[10px] ${isSelected ? 'border-white/10 text-white/50' : 'border-brand-text/5 text-brand-text/60'}`}>
                      <span className="flex items-center space-x-1 font-mono font-bold">
                        <Battery className={`w-3.5 h-3.5 ${isSelected ? 'text-brand-yellow' : 'text-brand-accent'}`} />
                        <span>{bench.batteryStatus}%</span>
                      </span>
                      <span className={`font-mono font-bold ${isSelected ? 'text-brand-yellow' : 'text-brand-text'}`}>
                        {bench.availablePorts} Ports Available
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Reset Tracker Button */}
            <button
              onClick={handleReset}
              className="w-full mt-auto py-3 rounded-xl border border-dashed border-brand-text/15 text-brand-text font-black text-xs hover:bg-brand-light transition-colors flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset Map View</span>
            </button>
          </div>

          {/* Right Column: Google Maps Interactive Canvas (8 cols) */}
          <div className="lg:col-span-8 relative flex flex-col min-h-[520px] bg-slate-900 rounded-2xl overflow-hidden border border-brand-text/10 shadow-inner">
            
            {/* Map Canvas Header Controls */}
            <div className="absolute top-4 left-4 right-4 z-20 flex justify-between items-center pointer-events-none">
              <div className="flex items-center space-x-2 bg-slate-950/90 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-lg border border-white/10 pointer-events-auto">
                <Globe className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold text-white font-mono">
                  Google Maps {showSatellite ? 'Satellite View' : 'Roadmap View'}
                </span>
                <button
                  onClick={() => setShowSatellite(!showSatellite)}
                  className="ml-2 px-2.5 py-1 rounded-md bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-[10px] font-mono font-black uppercase tracking-wider cursor-pointer transition-colors"
                >
                  {showSatellite ? 'SWITCH TO MAP' : 'SWITCH TO SATELLITE'}
                </button>
              </div>

              <div className="flex space-x-2 pointer-events-auto">
                <a
                  href={selectedBench.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full bg-slate-950/90 text-emerald-400 hover:text-white border border-white/10 text-xs font-mono font-bold flex items-center space-x-1 shadow-lg transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Google Maps Container */}
            <div className="flex-1 relative w-full h-full min-h-[500px]">
              {apiKey ? (
                <APIProvider apiKey={apiKey}>
                  <Map
                    style={{ width: '100%', height: '100%', minHeight: '500px' }}
                    defaultCenter={{ lat: 12.9763, lng: 77.5929 }}
                    center={selectedBench.latLng}
                    defaultZoom={13}
                    zoom={15}
                    mapTypeId={showSatellite ? 'hybrid' : 'roadmap'}
                    gestureHandling="greedy"
                    disableDefaultUI={false}
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                  >
                    {filteredBenches.map((bench) => {
                      const isSelected = selectedBench.id === bench.id;
                      return (
                        <AdvancedMarker
                          key={bench.id}
                          position={bench.latLng}
                          onClick={() => {
                            setSelectedBench(bench);
                            setSelectedLocality(bench.locality);
                          }}
                          title={bench.name}
                        >
                          <Pin
                            background={isSelected ? '#16a34a' : '#0284c7'}
                            glyphColor="#ffffff"
                            borderColor="#ffffff"
                            scale={isSelected ? 1.3 : 1.0}
                          />
                        </AdvancedMarker>
                      );
                    })}
                  </Map>
                </APIProvider>
              ) : (
                /* Google Maps Satellite / Hybrid Embed fallback ensuring official Google Maps imagery is always rendered */
                <iframe
                  key={`${selectedBench.id}-${showSatellite ? 'sat' : 'map'}`}
                  title="Google Maps SuryaAstra Charging Bench Locations"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '500px' }}
                  loading="lazy"
                  allowFullScreen
                  src={googleMapsEmbedUrl}
                  className="w-full h-full min-h-[500px] object-cover"
                />
              )}
            </div>

            {/* Floating Info Drawer for Selected Bench (Bottom Overlay) */}
            <AnimatePresence>
              {selectedBench && (
                <motion.div
                  initial={{ y: 80, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 80, opacity: 0 }}
                  transition={{ type: 'spring', damping: 20 }}
                  className="absolute bottom-4 left-4 right-4 z-30 bg-[#1a1a1a] text-white rounded-3xl shadow-2xl border border-white/10 p-5 pointer-events-auto"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                    
                    {/* Left Column: Core bench specs (8 cols) */}
                    <div className="md:col-span-8 text-left space-y-2">
                      <div className="flex items-center space-x-2">
                        <span className="inline-flex items-center px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[9px] font-bold font-mono uppercase tracking-widest border border-emerald-500/30">
                          02. GOOGLE MAPS NODE
                        </span>
                        <span className="text-xs text-brand-yellow font-bold font-mono">
                          Dist: {selectedBench.distance} km away
                        </span>
                      </div>
                      <h3 className="font-display font-black text-lg text-white flex items-center space-x-2">
                        <Star className="w-4.5 h-4.5 text-brand-yellow fill-current" />
                        <span>{selectedBench.name}</span>
                      </h3>
                      <p className="text-xs text-white/70 font-sans leading-relaxed">
                        <strong className="text-white">Nearest Transit:</strong> {selectedBench.metroStation}
                        <br />
                        <strong className="text-white">Google Maps Address:</strong> {selectedBench.address}
                      </p>
                    </div>

                    {/* Right Column: Live Telemetry status & navigation (4 cols) */}
                    <div className="md:col-span-4 bg-white/5 rounded-2xl p-4 border border-white/5 grid grid-cols-2 gap-3 text-left">
                      <div>
                        <span className="text-[9px] text-white/50 block font-bold uppercase tracking-wider">
                          Battery
                        </span>
                        <span className="text-sm font-black font-mono flex items-center space-x-1 text-white">
                          <Battery className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>{selectedBench.batteryStatus}%</span>
                        </span>
                      </div>
                      
                      <div>
                        <span className="text-[9px] text-white/50 block font-bold uppercase tracking-wider">
                          Transit Walk
                        </span>
                        <span className="text-sm font-black font-mono flex items-center space-x-1 text-white">
                          <Clock className="w-4 h-4 text-brand-yellow shrink-0" />
                          <span>{selectedBench.walkingTime} min</span>
                        </span>
                      </div>

                      <div>
                        <span className="text-[9px] text-white/50 block font-bold uppercase tracking-wider">
                          Port Hub
                        </span>
                        <span className="text-xs font-bold font-mono text-white">
                          {selectedBench.availablePorts} free / {selectedBench.totalPorts}
                        </span>
                      </div>

                      <div>
                        <span className="text-[9px] text-white/50 block font-bold uppercase tracking-wider">
                          Solar Output
                        </span>
                        <span className="text-xs font-bold font-mono text-emerald-400">
                          ⚡ {selectedBench.solarOutputWatts}W
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex flex-col sm:flex-row justify-between items-center mt-4 pt-3 border-t border-white/10 gap-3">
                    <span className="text-[10px] font-mono text-white/40 flex items-center space-x-1.5">
                      <ShieldAlert className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                      <span>Google Maps coordinates synced ({selectedBench.latLng.lat.toFixed(4)}, {selectedBench.latLng.lng.toFixed(4)})</span>
                    </span>
                    <a
                      href={selectedBench.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black text-xs uppercase tracking-widest px-5 py-2.5 rounded-xl shadow-lg transition-all cursor-pointer"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Get Directions on Google Maps</span>
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
