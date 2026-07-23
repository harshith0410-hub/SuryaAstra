/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Battery, Smartphone, Shield, Zap, Play, Pause, RotateCcw, SkipForward, ArrowRight, Activity, Thermometer } from 'lucide-react';

interface SimulationStep {
  title: string;
  label: string;
  description: string;
  icon: any;
  duration: number; // seconds
}

export default function EnergySimulation() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [batteryCharge, setBatteryCharge] = useState(20); // starts at 20%
  const [phoneCharge, setPhoneCharge] = useState(5); // starts at 5%
  const [sunlightAltitude, setSunlightAltitude] = useState(15); // sun angle (starts at 15 for sunrise)
  const [solarWatts, setSolarWatts] = useState(0);
  const [isPhoneConnected, setIsPhoneConnected] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const steps: SimulationStep[] = [
    {
      title: 'Sunrise & Sunlight Absorption',
      label: 'Sunlight',
      description: 'The golden early morning sun rises, casting radiant solar energy upon the tempered glass photovoltaic canopy roof of SuryaAstra.',
      icon: Sun,
      duration: 5,
    },
    {
      title: 'Photovoltaic Conversion',
      label: 'Solar Energy',
      description: 'The silicon monocrystalline solar cells absorb photons, generating excited electron-hole pairs and producing direct current (DC) electricity.',
      icon: Zap,
      duration: 6,
    },
    {
      title: 'Power Regulation & Control',
      label: 'Electricity Generation',
      description: 'High-current DC energy flows along the double-shielded copper wires into the solid-state PWM charge controller to avoid terminal spikes.',
      icon: Shield,
      duration: 5,
    },
    {
      title: 'Battery Bank Charging',
      label: 'Battery Charging',
      description: 'The controller directs regulated power into the deep-cycle 1.2 kWh LiFePO4 battery storage, charging it from 20% up towards 100%.',
      icon: Battery,
      duration: 8,
    },
    {
      title: 'Buck-Boost Voltage Regulation',
      label: 'Voltage Regulation',
      description: 'A user arrives and plugs a phone into the USB fast-charger. The system instantly triggers the step-down regulator, outputting a safe, stable 5V / 9V DC.',
      icon: Activity,
      duration: 5,
    },
    {
      title: 'Fast Mobile Power Delivery',
      label: 'Mobile Charging',
      description: 'Clean energy flows directly into the connected mobile device, triggering fast charge (PD/QC), and raising device battery from 5% to 100%.',
      icon: Smartphone,
      duration: 8,
    },
  ];

  // Core simulation engine loop
  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      // Step-specific incremental updates
      if (currentStepIndex === 0) {
        // Sunrise: Sun altitude goes from 15 to 45
        setSunlightAltitude(prev => Math.min(45, prev + 6));
        setSolarWatts(prev => Math.min(90, prev + 15));
      } else if (currentStepIndex === 1) {
        // PV Absorption: Sun goes up, solar watts rise
        setSunlightAltitude(prev => Math.min(80, prev + 6));
        setSolarWatts(prev => Math.min(280, prev + 30));
      } else if (currentStepIndex === 2) {
        // Regulation
        setSolarWatts(310);
      } else if (currentStepIndex === 3) {
        // Battery charging: 20% -> 100%
        setBatteryCharge(prev => Math.min(100, prev + 10));
      } else if (currentStepIndex === 4) {
        // Plug in phone
        setIsPhoneConnected(true);
      } else if (currentStepIndex === 5) {
        // Phone charges: 5% -> 100%
        setPhoneCharge(prev => Math.min(100, prev + 12));
      }

      // Progress step index over time
      // Custom timeout logic per step
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, currentStepIndex]);

  // Handle automatic step transitions
  useEffect(() => {
    if (!isPlaying) return;

    const currentStepObj = steps[currentStepIndex];
    const stepTimeout = setTimeout(() => {
      if (currentStepIndex < steps.length - 1) {
        setCurrentStepIndex(prev => prev + 1);
      } else {
        // Loop back to index 0, reset variables
        setCurrentStepIndex(0);
        setBatteryCharge(20);
        setPhoneCharge(5);
        setSunlightAltitude(15);
        setSolarWatts(0);
        setIsPhoneConnected(false);
      }
    }, currentStepObj.duration * 1000);

    return () => clearTimeout(stepTimeout);
  }, [currentStepIndex, isPlaying]);

  const handleReset = () => {
    setCurrentStepIndex(0);
    setBatteryCharge(20);
    setPhoneCharge(5);
    setSunlightAltitude(15);
    setSolarWatts(0);
    setIsPhoneConnected(false);
    setIsPlaying(true);
  };

  const handleStepClick = (index: number) => {
    setCurrentStepIndex(index);
    // Sync values matching that state
    if (index === 0) {
      setSunlightAltitude(15);
      setSolarWatts(0);
      setBatteryCharge(20);
      setPhoneCharge(5);
      setIsPhoneConnected(false);
    } else if (index === 1) {
      setSunlightAltitude(45);
      setSolarWatts(180);
      setBatteryCharge(35);
      setPhoneCharge(5);
      setIsPhoneConnected(false);
    } else if (index === 2) {
      setSunlightAltitude(65);
      setSolarWatts(260);
      setBatteryCharge(55);
      setPhoneCharge(5);
      setIsPhoneConnected(false);
    } else if (index === 3) {
      setSunlightAltitude(85);
      setSolarWatts(315);
      setBatteryCharge(75);
      setPhoneCharge(5);
      setIsPhoneConnected(false);
    } else if (index === 4) {
      setSunlightAltitude(85);
      setSolarWatts(320);
      setBatteryCharge(92);
      setPhoneCharge(5);
      setIsPhoneConnected(true);
    } else if (index === 5) {
      setSunlightAltitude(85);
      setSolarWatts(320);
      setBatteryCharge(96);
      setPhoneCharge(65);
      setIsPhoneConnected(true);
    }
  };

  return (
    <section id="live-energy" className="py-24 bg-brand-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-brand-light border border-brand-text/10 px-4 py-2 rounded-full">
            <Zap className="w-4 h-4 text-brand-accent animate-pulse" />
            <span className="text-[10px] font-black text-brand-text uppercase tracking-widest font-mono">
              04. ENERGY GENERATION & DYNAMICS
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-brand-text tracking-tight leading-tight">
            SuryaAstra Live Energy Flow
          </h2>
          <p className="text-sm sm:text-base text-brand-text/70 font-sans max-w-xl mx-auto">
            Witness the real-time physics of renewable energy harvesting. Trace how sunlight converts into DC watts, gets regulated, charges batteries, and fast-charges phones safely.
          </p>
        </div>

        {/* Master Simulator Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Interactive Diagram Canvas (8 cols) */}
          <div className="lg:col-span-8 flex flex-col justify-between rounded-3xl bg-[#1a1a1a] text-white p-6 shadow-2xl border border-white/5 overflow-hidden relative">
            
            {/* Simulation Weather Sky Panel */}
            <div
              className="absolute inset-x-0 top-0 h-44 transition-colors duration-1000 ease-in-out pointer-events-none"
              style={{
                background: currentStepIndex === 0
                  ? 'linear-gradient(to bottom, #111827 0%, #311c1e 40%, #1a3a2a 100%)' // early morning sky dark red/emerald
                  : currentStepIndex === 1
                  ? 'linear-gradient(to bottom, #7c2d12 0%, #ca8a04 50%, #1a3a2a 100%)' // sunrise bright orange
                  : 'linear-gradient(to bottom, #38bdf8 0%, #e0f2fe 70%, #1a3a2a 100%)' // beautiful crystal sky blue
              }}
            >
              {/* Star sparkles in step 0 */}
              {currentStepIndex === 0 && (
                <div className="absolute inset-0 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
              )}
            </div>

            {/* Dynamic Sun Core in the Sky */}
            <div
              className="absolute transition-all duration-1000 ease-in-out pointer-events-none"
              style={{
                right: '15%',
                top: `${80 - sunlightAltitude}%`,
                opacity: currentStepIndex === 0 ? 0.4 : 1,
              }}
            >
              <div className="relative">
                <div className="absolute -inset-8 rounded-full bg-[#FFD700]/30 blur-xl animate-pulse" />
                <div className="absolute -inset-4 rounded-full bg-[#FFD700]/50 blur-md" />
                <div className="w-12 h-12 rounded-full bg-[#FFD700] border border-white shadow-xl flex items-center justify-center">
                  <Sun className="w-6 h-6 text-brand-text animate-spin-slow" />
                </div>
              </div>
            </div>

            {/* Active Simulation Step Title Block */}
            <div className="relative z-10 text-left bg-black/55 backdrop-blur-md p-5 rounded-2xl border border-white/10 max-w-lg mb-8">
              <span className="text-[10px] text-brand-yellow font-mono font-bold uppercase tracking-widest">
                Phase {currentStepIndex + 1} of 6 — {steps[currentStepIndex].label}
              </span>
              <h3 className="font-display font-black text-base text-white mt-1">
                {steps[currentStepIndex].title}
              </h3>
              <p className="text-xs text-white/70 font-sans mt-2 leading-relaxed">
                {steps[currentStepIndex].description}
              </p>
            </div>

            {/* Interactive Schematic Diagram (Canvas Pipeline) */}
            <div className="my-6 relative min-h-[220px] grid grid-cols-5 gap-4 items-center z-10">
              
              {/* Component Card 1: Solar Panel */}
              <div className={`p-4 rounded-2xl border text-center transition-all ${
                currentStepIndex >= 1 ? 'bg-black border-brand-yellow shadow-md ring-1 ring-brand-yellow' : 'bg-black/40 border-white/5'
              }`}>
                <Sun className={`w-8 h-8 mx-auto mb-2 ${currentStepIndex >= 1 ? 'text-brand-yellow animate-spin-slow' : 'text-white/20'}`} />
                <h4 className="text-[9px] font-bold text-white uppercase font-mono tracking-wider">PV Roof Canopy</h4>
                <span className="text-xs font-mono text-brand-yellow font-extrabold">{solarWatts} Watts</span>
              </div>

              {/* Connector Pipe 1 */}
              <div className="flex justify-center relative">
                <ArrowRight className={`w-5 h-5 ${currentStepIndex >= 2 ? 'text-brand-accent animate-pulse' : 'text-white/20'}`} />
                {currentStepIndex >= 2 && (
                  <span className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-brand-yellow to-brand-accent animate-pulse" />
                )}
              </div>

              {/* Component Card 2: PWM Controller & Battery */}
              <div className={`p-4 rounded-2xl border text-center transition-all ${
                currentStepIndex >= 3 ? 'bg-black border-brand-accent shadow-md ring-1 ring-brand-accent' : 'bg-black/40 border-white/5'
              }`}>
                <Battery className={`w-8 h-8 mx-auto mb-2 ${currentStepIndex >= 3 ? 'text-brand-accent animate-pulse' : 'text-white/20'}`} />
                <h4 className="text-[9px] font-bold text-white uppercase font-mono tracking-wider">LiFePO4 Storage</h4>
                <div className="w-full bg-white/5 h-2 rounded-full mt-1.5 overflow-hidden border border-white/10">
                  <div className="bg-brand-accent h-full rounded-full transition-all duration-500" style={{ width: `${batteryCharge}%` }} />
                </div>
                <span className="text-xs font-mono text-brand-accent font-extrabold">{batteryCharge}% Full</span>
              </div>

              {/* Connector Pipe 2 */}
              <div className="flex justify-center relative">
                <ArrowRight className={`w-5 h-5 ${currentStepIndex >= 4 ? 'text-brand-sky animate-pulse' : 'text-white/20'}`} />
                {currentStepIndex >= 4 && (
                  <span className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-brand-accent to-brand-sky animate-pulse" />
                )}
              </div>

              {/* Component Card 3: Mobile Phone */}
              <div className={`p-4 rounded-2xl border text-center transition-all ${
                isPhoneConnected ? 'bg-black border-brand-sky shadow-md ring-1 ring-brand-sky animate-pulse' : 'bg-black/30 border-white/5 opacity-40'
              }`}>
                <Smartphone className={`w-8 h-8 mx-auto mb-2 ${isPhoneConnected ? 'text-brand-sky animate-bounce' : 'text-white/10'}`} />
                <h4 className="text-[9px] font-bold text-white uppercase font-mono tracking-wider">Mobile Phone</h4>
                <span className="text-xs font-mono text-brand-sky font-extrabold">{phoneCharge}% Charge</span>
              </div>

            </div>

            {/* Simulated Live Engineering Metrics strip */}
            <div className="bg-black/60 border border-white/5 rounded-2xl p-4 grid grid-cols-3 gap-4 text-left z-10 font-mono text-xs mt-6">
              <div>
                <span className="text-brand-accent block text-[9px] uppercase tracking-widest font-black">
                  Ambient Temp
                </span>
                <span className="text-sm font-black text-white flex items-center space-x-1 mt-0.5">
                  <Thermometer className="w-4 h-4 text-brand-accent" />
                  <span>{currentStepIndex > 1 ? '28.5' : '23.1'} °C</span>
                </span>
              </div>
              <div>
                <span className="text-brand-accent block text-[9px] uppercase tracking-widest font-black">
                  Solar Flux
                </span>
                <span className="text-sm font-black text-white mt-0.5 block">
                  {currentStepIndex === 0 ? '120' : currentStepIndex === 1 ? '580' : '940'} W/m²
                </span>
              </div>
              <div>
                <span className="text-brand-accent block text-[9px] uppercase tracking-widest font-black">
                  Charge Mode
                </span>
                <span className="text-sm font-black text-white mt-0.5 block">
                  {isPhoneConnected ? '⚡ FAST PD (45W)' : '🔋 TRICKLE LOOP'}
                </span>
              </div>
            </div>

            {/* Timeline Action Controls */}
            <div className="flex flex-col sm:flex-row justify-between items-center mt-6 pt-4 border-t border-white/5 gap-4 z-10">
              <div className="flex space-x-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="inline-flex items-center space-x-1.5 bg-white text-brand-text font-black text-xs uppercase tracking-widest px-4.5 py-3 rounded-xl shadow-md hover:bg-brand-light transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5 text-brand-accent" /> : <Play className="w-3.5 h-3.5 text-brand-accent" />}
                  <span>{isPlaying ? 'Pause Simulator' : 'Play Simulation'}</span>
                </button>
                <button
                  onClick={handleReset}
                  className="inline-flex items-center space-x-1.5 bg-white/10 hover:bg-white/15 text-white font-black text-xs uppercase tracking-widest px-4.5 py-3 rounded-xl border border-white/5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Cycle</span>
                </button>
              </div>

              {/* Fast Step Switcher button */}
              <button
                onClick={() => {
                  if (currentStepIndex < steps.length - 1) {
                    handleStepClick(currentStepIndex + 1);
                  } else {
                    handleReset();
                  }
                }}
                className="inline-flex items-center space-x-1.5 text-brand-accent hover:text-white font-black text-xs transition-colors font-mono cursor-pointer uppercase tracking-widest"
              >
                <span>Skip to next phase</span>
                <SkipForward className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

          {/* Right Column: Engineering Milestones List (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-4 text-left">
            
            {/* Simulation Phase Progress Sidebar */}
            <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-white space-y-4 flex-1">
              <span className="text-[10px] font-black text-brand-text/60 uppercase tracking-widest font-mono block">
                Simulation Sequence
              </span>
              
              <div className="space-y-2.5">
                {steps.map((step, idx) => {
                  const StepIcon = step.icon;
                  const isCurrent = currentStepIndex === idx;
                  const isPassed = currentStepIndex > idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleStepClick(idx)}
                      className={`w-full p-3.5 rounded-2xl border text-left flex items-start space-x-3 transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-[#1a1a1a] text-white border-[#1a1a1a] shadow-lg scale-[0.99]'
                          : isPassed
                          ? 'bg-brand-light/70 border-brand-text/5 opacity-85 text-brand-text/90'
                          : 'bg-white/50 border-brand-text/5 opacity-50 hover:opacity-80 text-brand-text/70'
                      }`}
                    >
                      <div className={`p-2.5 rounded-xl border shrink-0 ${
                        isCurrent
                          ? 'bg-brand-accent border-brand-accent text-white shadow-md animate-pulse'
                          : 'bg-brand-light border-brand-text/10 text-brand-text'
                      }`}>
                        <StepIcon className="w-4 h-4" />
                      </div>
                      <div className="space-y-0.5">
                        <span className={`text-[9px] font-mono font-bold uppercase block ${isCurrent ? 'text-brand-yellow' : 'text-brand-accent'}`}>
                          Phase 0{idx + 1}
                        </span>
                        <h4 className={`font-sans font-black text-xs ${isCurrent ? 'text-white' : 'text-brand-text'}`}>
                          {step.label}
                        </h4>
                        <span className={`text-[10px] font-sans line-clamp-1 ${isCurrent ? 'text-white/60' : 'text-brand-text/60'}`}>
                          {step.title}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Continuous Renewable Energy Banner */}
            <div className="bg-brand-accent p-6 rounded-3xl text-white space-y-3 relative overflow-hidden shadow-xl shadow-brand-accent/10">
              <div className="absolute top-0 right-0 p-8 bg-white/5 rounded-full translate-x-4 -translate-y-4" />
              <div className="relative z-10">
                <span className="text-[9px] font-mono font-black text-brand-yellow uppercase tracking-widest bg-white/10 px-2.5 py-1 rounded-md border border-white/5">
                  RENEWABLE ENERGY STAT
                </span>
                <h4 className="font-display font-black text-base mt-3">
                  Continuous Power Loop
                </h4>
                <p className="text-xs text-white/80 font-sans leading-relaxed">
                  Even during active phone charging, SuryaAstra’s curved PV roof continues generating electricity simultaneously—safeguarding deep storage reserves with zero power failures.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
