/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, CheckCircle, Shield, Sparkles, X, Info, Zap, Settings, Eye, Camera, Layers } from 'lucide-react';
import { BENCH_COMPONENTS } from '../data/benches';
import { BenchComponent } from '../types';
import benchPhoto from '../assets/images/suryaastra_bench_photo_1784724047232.jpg';

export default function ArchitectureViewer() {
  const [activeComponent, setActiveComponent] = useState<BenchComponent | null>(BENCH_COMPONENTS[0]);
  const [hoveredComponentId, setHoveredComponentId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'photo' | 'cad'>('photo');

  // Photo mode hotspot positions (% top, % left) corresponding to the uploaded photo
  const photoHotspots: Record<string, { top: number; left: number; label: string }> = {
    'solar-panel': { top: 22, left: 52, label: '01. Solar Canopy' },
    'steel-frame': { top: 38, left: 22, label: '02. Steel Arch Frame' },
    'wooden-bench': { top: 72, left: 45, label: '03. Teak Wood Seat' },
    'usb-charging-module': { top: 62, left: 52, label: '04. 4x USB Dock Boxes' },
    'rechargeable-battery': { top: 82, left: 24, label: '05. LiFePO4 Vault' },
    'electrical-wiring': { top: 48, left: 36, label: '06. Conduit Cabling' },
    'smart-vending-node': { top: 50, left: 82, label: '07. Smart Vending Node' }
  };

  return (
    <section id="bench-architecture" className="py-24 bg-brand-bg border-y border-brand-text/5 relative overflow-hidden">
      {/* Decorative Blueprint Grid Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-brand-light border border-brand-text/10 px-4 py-2 rounded-full">
            <Cpu className="w-4 h-4 text-brand-accent" />
            <span className="text-[10px] font-black text-brand-text uppercase tracking-widest font-mono">
              03. ENGINEERING & ANATOMY
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-brand-text tracking-tight leading-tight">
            SuryaAstra Component Breakdown
          </h2>
          <p className="text-sm sm:text-base text-brand-text/70 font-sans max-w-xl mx-auto">
            Explore every engineering component of the SuryaAstra solar bench. Click any hotspot on the real product photo or technical CAD schematic to inspect its working principle and specs.
          </p>

          {/* View Mode Toggle */}
          <div className="inline-flex p-1 bg-white border border-brand-text/10 rounded-2xl shadow-sm text-xs font-mono font-bold">
            <button
              onClick={() => setViewMode('photo')}
              className={`px-5 py-2 rounded-xl flex items-center space-x-2 transition-all cursor-pointer ${
                viewMode === 'photo'
                  ? 'bg-[#1a1a1a] text-white shadow-md'
                  : 'text-brand-text/70 hover:text-brand-text'
              }`}
            >
              <Camera className="w-4 h-4 text-brand-yellow" />
              <span>Real Product Photo Mode</span>
            </button>
            <button
              onClick={() => setViewMode('cad')}
              className={`px-5 py-2 rounded-xl flex items-center space-x-2 transition-all cursor-pointer ${
                viewMode === 'cad'
                  ? 'bg-[#1a1a1a] text-white shadow-md'
                  : 'text-brand-text/70 hover:text-brand-text'
              }`}
            >
              <Layers className="w-4 h-4 text-emerald-400" />
              <span>CAD Schematic View</span>
            </button>
          </div>
        </div>

        {/* Blueprint Viewer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Interactive Product Photo or CAD Illustration (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#1a1a1a] text-white rounded-3xl p-6 shadow-2xl border border-white/5 relative overflow-hidden min-h-[480px]">
            <div className="absolute top-4 left-4 z-20 text-left pointer-events-none">
              <span className="text-[9px] text-brand-yellow font-mono font-bold tracking-widest block uppercase">
                {viewMode === 'photo' ? 'REAL PRODUCT ANATOMY' : 'CAD SCHEMATIC REV.40'}
              </span>
              <span className="text-xs text-white/70 font-sans">
                SuryaAstra Photovoltaic Solar Bench
              </span>
            </div>

            {/* Hotspots Map Legend */}
            <div className="absolute top-4 right-4 z-20 flex items-center space-x-1.5 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] text-brand-yellow font-mono border border-white/10 pointer-events-none">
              <Eye className="w-3.5 h-3.5" />
              <span>Hover & Click Component Hotspots</span>
            </div>

            {/* View Mode 1: Photorealistic Real Photo View */}
            {viewMode === 'photo' ? (
              <div className="relative my-auto w-full h-full min-h-[420px] rounded-2xl overflow-hidden flex items-center justify-center bg-black/40 border border-white/10 select-none">
                <img
                  src={benchPhoto}
                  alt="SuryaAstra Solar Charging Bench Real Product Components"
                  className="w-full h-auto max-h-[450px] object-cover rounded-2xl shadow-2xl transition-transform duration-500 hover:scale-[1.02]"
                />

                {/* Hotspot overlay on the real photo */}
                {BENCH_COMPONENTS.map((comp) => {
                  const hotspot = photoHotspots[comp.id];
                  if (!hotspot) return null;
                  const isHovered = hoveredComponentId === comp.id;
                  const isActive = activeComponent?.id === comp.id;

                  return (
                    <button
                      key={comp.id}
                      onClick={() => setActiveComponent(comp)}
                      onMouseEnter={() => setHoveredComponentId(comp.id)}
                      onMouseLeave={() => setHoveredComponentId(null)}
                      className="absolute z-30 group focus:outline-none cursor-pointer -translate-x-1/2 -translate-y-1/2"
                      style={{
                        top: `${hotspot.top}%`,
                        left: `${hotspot.left}%`,
                      }}
                    >
                      {/* Pulsing ring */}
                      <span className={`absolute -inset-3 rounded-full ${
                        isActive ? 'bg-brand-yellow/60 animate-ping' : 'bg-emerald-400/40 group-hover:bg-brand-yellow/50 group-hover:animate-ping'
                      }`} />

                      {/* Hotspot pin button */}
                      <div className={`px-2.5 py-1 rounded-full flex items-center space-x-1.5 font-mono text-[10px] font-black shadow-2xl border transition-all duration-300 ${
                        isActive
                          ? 'bg-brand-yellow text-brand-text border-white scale-110 shadow-brand-yellow/50'
                          : isHovered
                          ? 'bg-emerald-500 text-white border-white scale-105'
                          : 'bg-black/80 text-white/90 border-white/30 backdrop-blur-md'
                      }`}>
                        <span className="w-2 h-2 rounded-full bg-brand-yellow animate-pulse shrink-0" />
                        <span>{hotspot.label}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              /* View Mode 2: Vector CAD Schematic Drawing */
              <div className="my-10 flex items-center justify-center relative min-h-[380px] select-none">
                <svg
                  viewBox="0 0 600 400"
                  className="w-full max-w-[500px] h-auto drop-shadow-[0_0_25px_rgba(76,175,80,0.15)]"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <line x1="50" y1="50" x2="550" y2="50" stroke="rgba(255,255,255,0.03)" strokeDasharray="5,5" />
                  <line x1="50" y1="150" x2="550" y2="150" stroke="rgba(255,255,255,0.03)" strokeDasharray="5,5" />
                  <line x1="50" y1="250" x2="550" y2="250" stroke="rgba(255,255,255,0.03)" strokeDasharray="5,5" />
                  <line x1="50" y1="350" x2="550" y2="350" stroke="rgba(255,255,255,0.03)" strokeDasharray="5,5" />

                  <path
                    d="M 120 340 C 120 220, 160 100, 320 80"
                    fill="none"
                    stroke={hoveredComponentId === 'steel-frame' || activeComponent?.id === 'steel-frame' ? '#FFD700' : '#87CEEB'}
                    strokeWidth="14"
                    strokeLinecap="round"
                  />

                  <path
                    d="M 220 70 L 450 120 L 410 160 L 180 110 Z"
                    fill="#111"
                    stroke={hoveredComponentId === 'solar-panel' || activeComponent?.id === 'solar-panel' ? '#FFD700' : '#4CAF50'}
                    strokeWidth="3"
                  />

                  <rect
                    x="250"
                    y="250"
                    width="220"
                    height="18"
                    rx="4"
                    fill="#8B4513"
                    stroke={hoveredComponentId === 'wooden-bench' || activeComponent?.id === 'wooden-bench' ? '#FFD700' : 'transparent'}
                    strokeWidth="3"
                  />

                  <rect
                    x="160"
                    y="260"
                    width="70"
                    height="50"
                    rx="6"
                    fill="#2a2a2a"
                    stroke={hoveredComponentId === 'weatherproof-housing' || activeComponent?.id === 'weatherproof-housing' ? '#FFD700' : '#444'}
                    strokeWidth="2.5"
                  />

                  <path
                    d="M 310 110 L 195 260"
                    fill="none"
                    stroke={hoveredComponentId === 'electrical-wiring' || activeComponent?.id === 'electrical-wiring' ? '#FFD700' : '#4CAF50'}
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />

                  <rect
                    x="455"
                    y="242"
                    width="25"
                    height="14"
                    rx="2"
                    fill="#2a2a2a"
                    stroke={hoveredComponentId === 'usb-charging-module' || activeComponent?.id === 'usb-charging-module' ? '#FFD700' : '#fff'}
                    strokeWidth="1.5"
                  />
                </svg>

                {BENCH_COMPONENTS.map((comp) => {
                  const isHovered = hoveredComponentId === comp.id;
                  const isActive = activeComponent?.id === comp.id;
                  return (
                    <button
                      key={comp.id}
                      onClick={() => setActiveComponent(comp)}
                      onMouseEnter={() => setHoveredComponentId(comp.id)}
                      onMouseLeave={() => setHoveredComponentId(null)}
                      className="absolute z-20 group focus:outline-none cursor-pointer"
                      style={{
                        left: `${comp.x}%`,
                        top: `${comp.y}%`,
                      }}
                    >
                      <span className={`absolute -inset-2.5 rounded-full ${
                        isActive ? 'bg-brand-yellow/50 animate-ping' : 'bg-brand-accent/30'
                      }`} />
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-[9px] font-bold shadow-lg border transition-all ${
                        isActive ? 'bg-brand-yellow border-white text-brand-text scale-125' : 'bg-[#2d3a1a] border-white/10 text-white/80'
                      }`}>
                        {comp.name.substring(0, 1)}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Bottom info banner */}
            <div className="flex items-center justify-between text-[10px] text-white/50 border-t border-white/5 pt-4 font-mono z-10">
              <span>● 6x Monocrystalline Solar Canopy</span>
              <span>● Teak Slats & 4x Smart USB Boxes</span>
              <span>● Solar Vending Micro-Grid</span>
            </div>
          </div>

          {/* Right Column: Spec Inspector Sheet (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-white text-left">
            <AnimatePresence mode="wait">
              {activeComponent ? (
                <motion.div
                  key={activeComponent.id}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-5"
                >
                  {/* Category & Title */}
                  <div className="space-y-1.5 border-b border-brand-text/5 pb-4">
                    <span className="inline-block px-2.5 py-1 rounded bg-brand-light text-brand-text text-[10px] font-bold font-mono uppercase tracking-widest">
                      {activeComponent.category} segment
                    </span>
                    <h3 className="font-display font-black text-2xl text-brand-text">
                      {activeComponent.name}
                    </h3>
                  </div>

                  {/* Purpose */}
                  <div className="space-y-1">
                    <h4 className="text-[10px] font-black text-brand-text/50 uppercase tracking-widest font-mono">
                      System Purpose
                    </h4>
                    <p className="text-sm text-brand-text/80 font-sans leading-relaxed">
                      {activeComponent.purpose}
                    </p>
                  </div>

                  {/* Working Principle */}
                  <div className="space-y-1">
                    <h4 className="text-[10px] font-black text-brand-text/50 uppercase tracking-widest font-mono">
                      Working Principle
                    </h4>
                    <p className="text-sm text-brand-text/80 font-sans leading-relaxed bg-brand-light/50 p-4 rounded-2xl border border-brand-text/5 italic">
                      " {activeComponent.workingPrinciple} "
                    </p>
                  </div>

                  {/* Power & Voltage ratings (Compact grid) */}
                  <div className="grid grid-cols-2 gap-4 bg-brand-light/30 p-4 rounded-2xl border border-brand-text/5">
                    <div>
                      <span className="text-[9px] text-brand-text/50 block font-bold uppercase tracking-wider font-mono">
                        Power Rating
                      </span>
                      <span className="text-sm font-black text-brand-text font-mono">
                        {activeComponent.powerRating}
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] text-brand-text/50 block font-bold uppercase tracking-wider font-mono">
                        Voltage Rating
                      </span>
                      <span className="text-sm font-black text-brand-text font-mono">
                        {activeComponent.voltageRating}
                      </span>
                    </div>
                  </div>

                  {/* Key Advantages */}
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-black text-brand-text/50 uppercase tracking-widest font-mono">
                      Engineering Advantages
                    </h4>
                    <ul className="space-y-1.5">
                      {activeComponent.advantages.map((adv, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-xs text-brand-text/80">
                          <CheckCircle className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
                          <span>{adv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Maintenance & Lifetime details */}
                  <div className="grid grid-cols-2 gap-4 border-t border-brand-text/5 pt-4">
                    <div className="flex space-x-2">
                      <Settings className="w-4 h-4 text-brand-accent shrink-0 mt-1" />
                      <div>
                        <span className="text-[9px] text-brand-text/50 block font-bold font-mono uppercase">
                          Maintenance
                        </span>
                        <span className="text-[11px] text-brand-text/80 font-sans">
                          {activeComponent.maintenance}
                        </span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Shield className="w-4 h-4 text-brand-accent shrink-0 mt-1" />
                      <div>
                        <span className="text-[9px] text-brand-text/50 block font-bold font-mono uppercase">
                          Expected Life
                        </span>
                        <span className="text-[11px] text-brand-text font-black font-sans">
                          {activeComponent.lifetime}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                  <div className="p-3 rounded-full bg-brand-light">
                    <Info className="w-8 h-8 text-brand-accent" />
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-brand-text text-base">
                      No Component Selected
                    </h3>
                    <p className="text-xs text-brand-text/60">
                      Hover or click on any of the hotspots on the blueprint to inspect detailed technical specifications.
                    </p>
                  </div>
                </div>
              )}
            </AnimatePresence>

            {/* Micro component switcher chips */}
            <div className="border-t border-brand-text/5 pt-4 mt-5">
              <span className="block text-[10px] font-black text-brand-text/40 uppercase tracking-widest font-mono mb-2.5">
                Quick anatomical breakdown
              </span>
              <div className="flex flex-wrap gap-1.5 max-h-[140px] overflow-y-auto">
                {BENCH_COMPONENTS.map((comp) => (
                  <button
                    key={comp.id}
                    onClick={() => setActiveComponent(comp)}
                    className={`text-[11px] px-3 py-1.5 rounded-xl border font-bold transition-all cursor-pointer ${
                      activeComponent?.id === comp.id
                        ? 'bg-brand-accent border-brand-accent text-white font-bold shadow-md shadow-brand-accent/20'
                        : 'bg-brand-light border-brand-text/10 text-brand-text hover:border-brand-text/30'
                    }`}
                  >
                    {comp.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
