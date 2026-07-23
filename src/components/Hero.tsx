/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Battery, Zap, Users, Play, Pause, Volume2, VolumeX, ArrowRight, Wind } from 'lucide-react';

export default function Hero() {
  const [sunIntensity, setSunIntensity] = useState(85); // percentage
  const [isPlayingFlow, setIsPlayingFlow] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState('');

  // Update current time clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Compute live values based on sunIntensity
  const solarOutputWatts = Math.round((sunIntensity / 100) * 320);
  const voltage = (14.5 + (sunIntensity / 100) * 4).toFixed(1);
  const currentAmp = ((solarOutputWatts) / parseFloat(voltage)).toFixed(1);
  const cleanAirSavedKg = (0.42 * (solarOutputWatts / 1000)).toFixed(4); // clean air estimation per second in use

  const scrollToBenches = () => {
    const el = document.getElementById('nearby-bench');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen pt-20 flex items-center justify-center overflow-hidden bg-brand-bg">
      {/* Background Image of SuryaAstra Bench in Park */}
      <div className="absolute inset-0 z-0 opacity-15">
        <img
          src="/src/assets/images/suryaastra_bench_1784016324038.jpg"
          alt="SuryaAstra solar-powered smart charging bench in park"
          className="w-full h-full object-cover object-center transform scale-105 filter grayscale contrast-125"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Artistic Flair Background overlays */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {/* Sky gradient to warm sand */}
        <div className="absolute top-0 left-0 w-full h-[450px] bg-gradient-to-b from-brand-sky/40 via-brand-light/60 to-transparent" />
        
        {/* Abstract Minimalist Tree Canopies in the background */}
        <div className="absolute bottom-10 left-0 w-full h-[320px] flex items-end justify-around px-20 opacity-[0.12]">
          <div className="w-32 h-64 bg-brand-text rounded-t-full"></div>
          <div className="w-48 h-80 bg-brand-text rounded-t-full"></div>
          <div className="w-24 h-48 bg-brand-text rounded-t-full"></div>
          <div className="w-56 h-72 bg-brand-text rounded-t-full"></div>
        </div>

        {/* Soft Sunshine Glow */}
        <div className="absolute top-10 right-20 w-32 h-32 bg-brand-yellow rounded-full blur-3xl opacity-40"></div>

        {/* Floating Clouds */}
        <motion.div
          initial={{ x: '-10%' }}
          animate={{ x: '110%' }}
          transition={{ duration: 180, repeat: Infinity, ease: 'linear' }}
          className="absolute top-12 left-0 w-44 h-16 bg-white/50 blur-xl rounded-full"
        />
        <motion.div
          initial={{ x: '10%' }}
          animate={{ x: '120%' }}
          transition={{ duration: 240, repeat: Infinity, ease: 'linear' }}
          className="absolute top-24 left-0 w-64 h-20 bg-white/40 blur-2xl rounded-full"
        />

        {/* Soaring Birds */}
        <AnimatePresence>
          {isPlayingFlow && (
            <>
              {/* Bird 1 */}
              <motion.div
                initial={{ x: '-10%', y: '15%', scale: 0.6, opacity: 0 }}
                animate={{
                  x: '110%',
                  y: ['15%', '10%', '18%', '15%'],
                  opacity: [0, 0.8, 0.8, 0],
                }}
                transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute text-brand-text"
              >
                <svg className="w-6 h-6 fill-current opacity-40" viewBox="0 0 24 24">
                  <path d="M12 2C11.5 5 9.5 7.5 6 8.5C9.5 9.5 11.5 12 12 15C12.5 12 14.5 9.5 18 8.5C14.5 7.5 12.5 5 12 2Z" />
                </svg>
              </motion.div>
              {/* Bird 2 */}
              <motion.div
                initial={{ x: '-20%', y: '25%', scale: 0.4, opacity: 0 }}
                animate={{
                  x: '115%',
                  y: ['25%', '22%', '27%', '25%'],
                  opacity: [0, 0.7, 0.7, 0],
                }}
                transition={{ duration: 32, delay: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute text-brand-text"
              >
                <svg className="w-4 h-4 fill-current opacity-30" viewBox="0 0 24 24">
                  <path d="M12 2C11.5 5 9.5 7.5 6 8.5C9.5 9.5 11.5 12 12 15C12.5 12 14.5 9.5 18 8.5C14.5 7.5 12.5 5 12 2Z" />
                </svg>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Interactive Glowing Energy Paths Overlay */}
        {isPlayingFlow && (
          <div className="absolute inset-0">
            {/* Sunlight rays casting down from Top Right (Sun source) towards Center Left (Solar Canopy) */}
            <svg className="absolute top-0 right-0 w-full h-full opacity-40" viewBox="0 0 1000 600" preserveAspectRatio="none">
              <defs>
                <linearGradient id="sunRayGrad" x1="1" y1="0" x2="0.3" y2="0.7">
                  <stop offset="0%" stopColor="#FFD700" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#4CAF50" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#87CEEB" stopOpacity="0" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>
              {/* Sunlight Rays */}
              <polygon points="1000,0 800,0 350,320 480,320" fill="url(#sunRayGrad)" />
              <polygon points="1000,0 950,0 520,320 620,320" fill="url(#sunRayGrad)" />
              <polygon points="1000,0 650,0 200,320 320,320" fill="url(#sunRayGrad)" />

              {/* Glowing Photons moving from sky to panel */}
              <circle r="4" fill="#FFD700" filter="url(#glow)">
                <animateMotion
                  path="M 900 50 Q 650 180 420 300"
                  begin="0s"
                  dur="4s"
                  repeatCount="indefinite"
                />
              </circle>
              <circle r="3" fill="#4CAF50" filter="url(#glow)">
                <animateMotion
                  path="M 950 100 Q 700 220 480 300"
                  begin="1s"
                  dur="5s"
                  repeatCount="indefinite"
                />
              </circle>
              <circle r="4" fill="#fff" filter="url(#glow)">
                <animateMotion
                  path="M 850 0 Q 550 150 350 300"
                  begin="2s"
                  dur="3.5s"
                  repeatCount="indefinite"
                />
              </circle>

              {/* Electricity flowing down the curved frame into the wooden bench chassis (Battery/USB) */}
              <path
                id="framePath"
                d="M 400 310 C 360 380, 360 480, 380 540"
                fill="none"
                stroke="rgba(76, 175, 80, 0.3)"
                strokeWidth="4"
              />
              {/* Pulse 1 */}
              <circle r="5" fill="#4CAF50" filter="url(#glow)">
                <animateMotion dur={`${6 - (sunIntensity / 20)}s`} repeatCount="indefinite">
                  <mpath href="#framePath" />
                </animateMotion>
              </circle>
              {/* Pulse 2 */}
              <circle r="3.5" fill="#FFD700" filter="url(#glow)">
                <animateMotion dur={`${6 - (sunIntensity / 20)}s`} begin="1.5s" repeatCount="indefinite">
                  <mpath href="#framePath" />
                </animateMotion>
              </circle>
            </svg>
          </div>
        )}
      </div>

      {/* Main Hero Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Brand Content */}
        <div className="lg:col-span-7 space-y-6 text-left">
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full border border-brand-text/10 shadow-sm"
          >
            <span className="flex h-2.5 w-2.5 rounded-full bg-brand-accent animate-pulse" />
            <span className="text-[10px] font-black text-brand-text uppercase tracking-widest font-mono">
              01. LIVE PUBLIC POWER INFRASTRUCTURE
            </span>
          </motion.div>

          {/* Title and Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-3"
          >
            <h1 className="font-display font-black text-6xl sm:text-7xl lg:text-8xl tracking-tighter text-brand-text leading-none">
              Surya<span className="text-brand-accent">Astra</span>
            </h1>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-brand-text/80 tracking-tight leading-tight">
              Sustainable Power.<br />Public Spaces.
            </h2>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-sm sm:text-base text-brand-text/80 max-w-2xl font-sans leading-relaxed bg-white/60 backdrop-blur-md p-6 rounded-3xl border border-white shadow-lg"
          >
            SuryaAstra reimagines civil public assets with state-of-the-art off-grid solar benches. Combining elegant design with cozy organic teak seating, high-output photovoltaic shelters, and ultra-safe fast-charging, we deliver free sustainable electricity to local transit stations, botanical gardens, and community plazas.
          </motion.p>

          {/* Interactive Flow Controls (Sun intensity dashboard) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="p-6 rounded-3xl bg-white/80 backdrop-blur-md shadow-xl border border-white max-w-xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-brand-text flex items-center space-x-2">
                <Wind className="w-4 h-4 text-brand-accent animate-pulse" />
                <span>Solar Simulation controls</span>
              </span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsPlayingFlow(!isPlayingFlow)}
                  className="p-2 rounded-xl bg-brand-light text-brand-text hover:bg-brand-muted transition-all"
                  title={isPlayingFlow ? 'Pause Particle Animation' : 'Start Particle Animation'}
                >
                  {isPlayingFlow ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 rounded-xl bg-brand-light text-brand-text hover:bg-brand-muted transition-all"
                  title={isMuted ? 'Unmute Ambient Park sound' : 'Mute Sound'}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Sunlight Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-brand-text">
                <span className="flex items-center space-x-1.5">
                  <Sun className="w-4 h-4 text-brand-yellow animate-spin-slow" />
                  <span>Ambient Sunlight Intensity</span>
                </span>
                <span className="font-mono">{sunIntensity}% ({solarOutputWatts}W Gen)</span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                value={sunIntensity}
                onChange={(e) => setSunIntensity(parseInt(e.target.value))}
                className="w-full accent-brand-accent h-2 bg-brand-light rounded-xl appearance-none cursor-pointer"
              />
              <p className="text-[10px] text-brand-text/60 italic font-mono">
                💡 Drag slider to live-simulate battery charging and panel watt outputs!
              </p>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 pt-2"
          >
            <button
              onClick={scrollToBenches}
              className="inline-flex items-center justify-center space-x-2 bg-brand-accent hover:opacity-90 text-white font-bold px-7 py-4 rounded-2xl shadow-xl shadow-brand-accent/20 transition-all cursor-pointer text-sm"
            >
              <span>Locate Nearest Bench</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </button>
            <button
              onClick={() => {
                const el = document.getElementById('bench-architecture');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center space-x-2 bg-white/80 hover:bg-brand-light text-brand-text font-bold px-7 py-4 rounded-2xl border border-brand-text/10 shadow-sm transition-all cursor-pointer text-sm"
            >
              <span>Explore Bench Tech Specs</span>
            </button>
          </motion.div>
        </div>

        {/* Right Column: Live Telemetry Widget styled as High Contrast Dark Energy Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 flex flex-col space-y-4"
        >
          {/* Energy Pulse high-contrast dark telemetry container */}
          <div className="p-6 rounded-3xl bg-[#1a1a1a] text-white shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] text-brand-yellow font-mono font-bold uppercase tracking-widest">
                  03. ENERGY PULSE
                </span>
                <h3 className="font-sans font-black text-lg text-white">
                  Telemetry Monitor
                </h3>
              </div>
              <div className="px-3 py-1 rounded-lg bg-white/10 text-[10px] font-mono font-bold text-brand-yellow">
                {currentTime || '12:00:00 PM'}
              </div>
            </div>

            {/* Simulated Live Gauges */}
            <div className="grid grid-cols-2 gap-4 text-left">
              {/* Solar power output */}
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                <div className="flex items-center space-x-1.5 text-brand-yellow mb-2">
                  <Sun className="w-4 h-4 animate-spin-slow" />
                  <span className="text-[10px] uppercase font-bold tracking-wider opacity-60">Solar Output</span>
                </div>
                <div className="flex items-baseline space-x-1">
                  <span className="text-2xl font-black font-mono">
                    {solarOutputWatts}W
                  </span>
                </div>
                <span className="text-[10px] text-white/40 font-mono block mt-1.5 border-t border-white/5 pt-1">
                  {voltage}V @ {currentAmp}A
                </span>
              </div>

              {/* Carbon saved */}
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                <div className="flex items-center space-x-1.5 text-brand-accent mb-2">
                  <Zap className="w-4 h-4" />
                  <span className="text-[10px] uppercase font-bold tracking-wider opacity-60">CO₂ Prevented</span>
                </div>
                <div className="flex items-baseline space-x-1">
                  <span className="text-xl font-black font-mono">
                    {cleanAirSavedKg}
                  </span>
                  <span className="text-[9px] opacity-60 font-semibold">kg/s</span>
                </div>
                <span className="text-[10px] text-white/40 font-mono block mt-1.5 border-t border-white/5 pt-1">
                  Monitored Live
                </span>
              </div>

              {/* Battery Charge level */}
              <div className="col-span-2 bg-white/5 p-4 rounded-2xl border border-white/5 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="flex items-center space-x-1.5 font-bold text-white/80">
                    <Battery className="w-4 h-4 text-brand-accent animate-pulse" />
                    <span>Battery State of Charge</span>
                  </span>
                  <span className="text-xl font-black text-brand-yellow font-mono">
                    {Math.max(20, sunIntensity)}%
                  </span>
                </div>
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                  <motion.div
                    className="bg-brand-yellow h-full"
                    animate={{ width: `${Math.max(20, sunIntensity)}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <span className="text-[10px] text-white/40 font-mono block border-t border-white/5 pt-1">
                  Safe LiFePO4 Chemistry Vault
                </span>
              </div>

              {/* Active User Sessions */}
              <div className="col-span-2 bg-white/5 p-4 rounded-2xl border border-white/5 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="flex -space-x-2">
                    <div className="w-7 h-7 rounded-full bg-blue-500 border border-[#1a1a1a] flex items-center justify-center text-[8px] font-bold">S</div>
                    <div className="w-7 h-7 rounded-full bg-brand-accent border border-[#1a1a1a] flex items-center justify-center text-[8px] font-bold">P</div>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-white/80">
                    {sunIntensity > 50 ? '3 Active Devices' : '1 Active Device'}
                  </span>
                </div>
                <span className="text-xs text-brand-yellow font-mono">Ports Active</span>
              </div>
            </div>

            {/* Smart Grid Connected Badge */}
            <div className="bg-white/10 p-3.5 rounded-2xl flex items-center justify-between text-[10px] font-mono">
              <span className="flex items-center space-x-1.5 text-brand-accent">
                <span className="h-1.5 w-1.5 bg-brand-accent rounded-full animate-ping" />
                <span className="font-bold">STATUS: SEAMLESS</span>
              </span>
              <span className="text-white/40">SA-REV.3 GRID</span>
            </div>
          </div>

          {/* Sound effect notice */}
          {!isMuted && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="p-3 bg-brand-light border border-brand-text/10 rounded-2xl flex items-center space-x-2 text-xs text-brand-text font-sans"
            >
              <span className="animate-bounce">🌳</span>
              <span>Ambient natural garden audio simulation activated...</span>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
