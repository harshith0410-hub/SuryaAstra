/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Camera,
  Layers,
  Sparkles,
  Sun,
  Zap,
  Battery,
  Cpu,
  Smartphone,
  Moon,
  MapPin,
  Globe,
  ChevronRight,
  ChevronLeft,
  Info,
  Sliders,
  Radio,
  CheckCircle2
} from 'lucide-react';

export interface SceneDefinition {
  id: number;
  title: string;
  subtitle: string;
  location: string;
  timeCode: string;
  durationSec: number;
  badge: string;
  narrativeText: string;
  hudMetrics: {
    irradiance: number; // W/m2
    pvOutput: number;   // Watts
    batterySoc: number; // %
    voltage: number;    // V
    current: number;    // A
    temp: number;       // °C
  };
  cameraMode: 'Wide Orbit' | 'Tilt Up' | 'Micro Zoom' | 'Internal Flow' | 'Circuit Focus' | 'Thermal Stack' | 'Macro Component' | 'Human Scale' | 'Time-Lapse' | 'Night Halo' | 'Transit Grid' | 'Aerial Drone';
}

export const DOCUMENTARY_SCENES: SceneDefinition[] = [
  {
    id: 1,
    title: 'Scene 1 – Sunrise Introduction',
    subtitle: 'Pre-Dawn Awakening in Cubbon Park',
    location: 'Cubbon Park Botanical Sanctuary, Bengaluru',
    timeCode: '00:00 - 00:15',
    durationSec: 15,
    badge: '01. DAWN ATMOSPHERE',
    narrativeText: '05:45 AM — Cubbon Park, Bengaluru. As dawn breaks over India\'s tech capital, the SuryaAstra smart bench awakens amidst morning mist, ready to capture the day\'s first solar photons.',
    hudMetrics: { irradiance: 45, pvOutput: 8, batterySoc: 68, voltage: 12.8, current: 0.6, temp: 21 },
    cameraMode: 'Wide Orbit'
  },
  {
    id: 2,
    title: 'Scene 2 – Sunlight Reaches the Solar Panel',
    subtitle: 'Rayleigh Scattering & Irradiance Coupling',
    location: 'Photovoltaic Canopy Roof',
    timeCode: '00:15 - 00:30',
    durationSec: 15,
    badge: '02. PHOTON HARVEST',
    narrativeText: 'Golden morning sunlight pierces the atmosphere and strikes the 100W monocrystalline PV canopy. Glass anti-reflective coatings scatter caustics as photons penetrate the anti-glare layer.',
    hudMetrics: { irradiance: 780, pvOutput: 82, batterySoc: 71, voltage: 13.4, current: 6.1, temp: 24 },
    cameraMode: 'Tilt Up'
  },
  {
    id: 3,
    title: 'Scene 3 – Inside the Solar Cell',
    subtitle: 'Microscopic P-N Semiconductor Junction',
    location: 'Sub-Nanometer Silicon Matrix',
    timeCode: '00:30 - 00:45',
    durationSec: 15,
    badge: '03. PHOTOVOLTAIC EFFECT',
    narrativeText: 'Zooming into the silicon crystal grid: Incident photons knock valence electrons free across the P-N junction. Liberated electron-hole pairs accelerate toward silver busbar contacts.',
    hudMetrics: { irradiance: 950, pvOutput: 96, batterySoc: 74, voltage: 13.8, current: 7.0, temp: 27 },
    cameraMode: 'Micro Zoom'
  },
  {
    id: 4,
    title: 'Scene 4 – Electricity Generation',
    subtitle: 'Direct Current (DC) Conduit Transmission',
    location: 'Aircraft-Grade Structural Conduits',
    timeCode: '00:45 - 01:00',
    durationSec: 15,
    badge: '04. CURRENT FLOW',
    narrativeText: 'Harvested electrons align into a steady Direct Current (DC). The energy flows downward through insulated heavy-gauge copper wiring encased inside the aluminum bench spine.',
    hudMetrics: { irradiance: 980, pvOutput: 98, batterySoc: 78, voltage: 14.1, current: 7.0, temp: 29 },
    cameraMode: 'Internal Flow'
  },
  {
    id: 5,
    title: 'Scene 5 – Charge Controller',
    subtitle: 'Solid-State MPPT / PWM Voltage Stabilization',
    location: 'Sealed IP67 Power Management Box',
    timeCode: '01:00 - 01:15',
    durationSec: 15,
    badge: '05. SOLID-STATE MPPT',
    narrativeText: 'Energy enters the solid-state MPPT charge controller. High-frequency MOSFET switching smooths out irradiance fluctuations, safeguarding the battery from voltage spikes.',
    hudMetrics: { irradiance: 990, pvOutput: 100, batterySoc: 82, voltage: 14.2, current: 7.0, temp: 31 },
    cameraMode: 'Circuit Focus'
  },
  {
    id: 6,
    title: 'Scene 6 – Battery Storage',
    subtitle: '500Wh LiFePO4 Thermal-Safe Storage Core',
    location: 'Vandal-Proof Base Battery Enclosure',
    timeCode: '01:15 - 01:30',
    durationSec: 15,
    badge: '06. LiFePO4 CORE',
    narrativeText: 'Regulated power flows into high-density LiFePO4 (Lithium Iron Phosphate) cells. Lithium ions intercalate into phosphate anodes, charging the battery safely to 100% capacity.',
    hudMetrics: { irradiance: 1000, pvOutput: 100, batterySoc: 94, voltage: 14.4, current: 6.9, temp: 32 },
    cameraMode: 'Thermal Stack'
  },
  {
    id: 7,
    title: 'Scene 7 – Voltage Regulation',
    subtitle: 'Precision DC-DC Step-Down Buck Converter',
    location: 'Smart USB Power Delivery Controller',
    timeCode: '01:30 - 01:45',
    durationSec: 15,
    badge: '07. DC-DC STEP DOWN',
    narrativeText: 'Variable 12V battery power passes through a synchronous buck converter. Integrated Power Delivery chips convert raw energy into smooth, ripple-free 5V/9V/12V USB outputs.',
    hudMetrics: { irradiance: 920, pvOutput: 92, batterySoc: 98, voltage: 12.0, current: 4.5, temp: 30 },
    cameraMode: 'Macro Component'
  },
  {
    id: 8,
    title: 'Scene 8 – USB Charging in Action',
    subtitle: '45W Public Fast-Charging Delivery',
    location: 'Stainless Steel Dual USB Port Bay',
    timeCode: '01:45 - 02:00',
    durationSec: 15,
    badge: '08. USER CHARGING',
    narrativeText: 'A university commuter plugs in a smartphone. Fast-charging power surges through the braided USB cable, boosting device battery from 5% to 100% with zero grid electricity required.',
    hudMetrics: { irradiance: 850, pvOutput: 85, batterySoc: 96, voltage: 9.0, current: 5.0, temp: 29 },
    cameraMode: 'Human Scale'
  },
  {
    id: 9,
    title: 'Scene 9 – Continuous Day Time-Lapse',
    subtitle: 'Diurnal Solar Harvest & Active Usage Cycle',
    location: 'Cubbon Park Public Plaza',
    timeCode: '02:00 - 02:15',
    durationSec: 15,
    badge: '09. DIURNAL CYCLE',
    narrativeText: 'Time-lapse view from 09:00 AM to 05:00 PM: Shadow arcs shift across the teak wood. Students, workers, and tourists pause to recharge as the bench operates seamlessly all day.',
    hudMetrics: { irradiance: 620, pvOutput: 60, batterySoc: 100, voltage: 13.6, current: 4.4, temp: 33 },
    cameraMode: 'Time-Lapse'
  },
  {
    id: 10,
    title: 'Scene 10 – Night Operation',
    subtitle: 'Autonomous LED Halo & Uninterrupted Reserve Power',
    location: 'Twilight Park Pathway',
    timeCode: '02:15 - 02:30',
    durationSec: 15,
    badge: '10. OFF-GRID NIGHT',
    narrativeText: 'Dusk falls over Bengaluru. An integrated optical sensor triggers a warm 3000K LED ambient glow beneath the canopy. Devices charge continuously through stored LiFePO4 battery reserves.',
    hudMetrics: { irradiance: 0, pvOutput: 0, batterySoc: 88, voltage: 12.6, current: 2.1, temp: 22 },
    cameraMode: 'Night Halo'
  },
  {
    id: 11,
    title: 'Scene 11 – Real-World Deployment Across Bengaluru',
    subtitle: 'Multi-Location Urban Transit Infrastructure',
    location: 'Metro Stations, Parks & Railway Hubs',
    timeCode: '02:30 - 02:45',
    durationSec: 15,
    badge: '11. BENGALURU GRID',
    narrativeText: 'SuryaAstra benches expand across Rajajinagar Metro, Malleswaram, Lalbagh, Majestic Station, and Freedom Park — forming a decentralized green infrastructure network.',
    hudMetrics: { irradiance: 0, pvOutput: 0, batterySoc: 85, voltage: 12.5, current: 3.5, temp: 23 },
    cameraMode: 'Transit Grid'
  },
  {
    id: 12,
    title: 'Final Scene – Bengaluru Golden Hour Aerial View',
    subtitle: 'Empowering Communities With Infinite Clean Energy',
    location: 'High-Altitude Sky Over Bengaluru',
    timeCode: '02:45 - 03:00',
    durationSec: 15,
    badge: '12. CLEAN FUTURE',
    narrativeText: 'High above the city at golden hour: Hundreds of solar charging nodes shine brightly across parks and transit hubs. SuryaAstra — driving India\'s sustainable urban revolution.',
    hudMetrics: { irradiance: 350, pvOutput: 35, batterySoc: 92, voltage: 13.2, current: 2.6, temp: 25 },
    cameraMode: 'Aerial Drone'
  }
];

export default function CinematicDocumentary() {
  const [currentSceneIdx, setCurrentSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioMuted, setAudioMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [progressSec, setProgressSec] = useState(0); // 0 to 180 sec total
  const [activeTab, setActiveTab] = useState<'video' | 'scenes' | 'specs'>('video');
  const [narrationVoiceActive, setNarrationVoiceActive] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const scene = DOCUMENTARY_SCENES[currentSceneIdx];
  const totalDuration = 180; // 3 minutes total

  // Auto-play timer
  useEffect(() => {
    let interval: any = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgressSec((prev) => {
          const next = prev + 0.1;
          if (next >= totalDuration) {
            setIsPlaying(false);
            return 0;
          }
          // Calculate scene index based on progress
          const calculatedIdx = Math.min(
            Math.floor(next / 15),
            DOCUMENTARY_SCENES.length - 1
          );
          if (calculatedIdx !== currentSceneIdx) {
            setCurrentSceneIdx(calculatedIdx);
          }
          return next;
        });
      }, 100);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentSceneIdx]);

  // Voiceover SpeechSynthesis when scene changes if audio enabled
  useEffect(() => {
    if (!audioMuted && isPlaying && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(scene.narrativeText);
        utterance.rate = 0.95;
        utterance.pitch = 1.0;
        utterance.onstart = () => setNarrationVoiceActive(true);
        utterance.onend = () => setNarrationVoiceActive(false);
        utterance.onerror = () => setNarrationVoiceActive(false);
        window.speechSynthesis.speak(utterance);
      } catch (e) {
        console.warn('Speech synthesis unavailable');
      }
    } else {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setNarrationVoiceActive(false);
    }
  }, [currentSceneIdx, audioMuted, isPlaying]);

  // Handle Canvas Drawing for Realistic Cinematic Rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrameId: number;
    let frameCount = 0;

    const render = () => {
      frameCount++;
      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      // Render Scene-Specific Cinematic Art
      const timeFactor = (progressSec % 15) / 15; // 0 to 1 inside current scene

      switch (scene.id) {
        case 1: // Sunrise Intro
          drawSunriseScene(ctx, width, height, timeFactor, frameCount);
          break;
        case 2: // Sunlight Hits Panel
          drawSunlightPanelScene(ctx, width, height, timeFactor, frameCount);
          break;
        case 3: // Inside Solar Cell Microscopic
          drawMicroscopicCellScene(ctx, width, height, timeFactor, frameCount);
          break;
        case 4: // Electricity Generation Conduit
          drawConduitFlowScene(ctx, width, height, timeFactor, frameCount);
          break;
        case 5: // Charge Controller Circuit
          drawChargeControllerScene(ctx, width, height, timeFactor, frameCount);
          break;
        case 6: // Battery Storage LiFePO4
          drawBatteryStorageScene(ctx, width, height, timeFactor, frameCount);
          break;
        case 7: // Voltage Regulation DC-DC
          drawVoltageRegulationScene(ctx, width, height, timeFactor, frameCount);
          break;
        case 8: // USB Charging
          drawUsbChargingScene(ctx, width, height, timeFactor, frameCount);
          break;
        case 9: // Time-lapse Day
          drawTimeLapseScene(ctx, width, height, timeFactor, frameCount);
          break;
        case 10: // Night Operation
          drawNightOperationScene(ctx, width, height, timeFactor, frameCount);
          break;
        case 11: // Deployment Bengaluru Transit
          drawBengaluruDeploymentScene(ctx, width, height, timeFactor, frameCount);
          break;
        case 12: // Final Aerial Drone
          drawAerialDroneScene(ctx, width, height, timeFactor, frameCount);
          break;
        default:
          drawSunriseScene(ctx, width, height, timeFactor, frameCount);
      }

      animFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animFrameId);
    };
  }, [scene.id, progressSec]);

  // Jump to specific scene
  const handleJumpToScene = (idx: number) => {
    setCurrentSceneIdx(idx);
    setProgressSec(idx * 15);
  };

  // Toggle Fullscreen
  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(err => console.log(err));
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(err => console.log(err));
    }
  };

  // Format seconds to MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <section id="cinematic-documentary" className="py-24 bg-[#0a0f0d] text-white relative overflow-hidden font-sans border-t border-white/10">
      
      {/* Background Subtle Grid & Ambient Glow */}
      <div className="absolute inset-0 bg-radial-gradient from-emerald-950/30 via-black to-black opacity-80 pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-brand-yellow/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-brand-yellow/10 border border-brand-yellow/20 px-4 py-1.5 rounded-full text-brand-yellow mb-4">
            <Radio className="w-4 h-4 animate-pulse" />
            <span className="text-xs font-black uppercase tracking-widest font-mono">
              08. CINEMATIC ENGINEERING DOCUMENTARY
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl tracking-tight leading-tight text-white mb-4">
            How <span className="text-brand-yellow">SuryaAstra</span> Works
          </h2>
          <p className="text-sm sm:text-base text-white/70 leading-relaxed">
            An ultra-realistic, 3-minute 8K engineering documentary detailing the thermodynamic, photovoltaic, and electrical journey of clean solar energy inside our smart charging bench.
          </p>
        </div>

        {/* Video Player Container */}
        <div
          ref={containerRef}
          className={`relative rounded-3xl overflow-hidden border border-white/15 bg-black shadow-2xl transition-all duration-500 ${
            isFullscreen ? 'fixed inset-0 z-50 rounded-none border-none' : 'aspect-[16/9] w-full'
          }`}
        >
          {/* Main Canvas Canvas Element */}
          <canvas
            ref={canvasRef}
            width={1280}
            height={720}
            className="w-full h-full object-cover block"
          />

          {/* Top Floating Header HUD */}
          <div className="absolute top-0 inset-x-0 p-4 sm:p-6 bg-gradient-to-b from-black/90 via-black/40 to-transparent flex items-center justify-between z-20 pointer-events-none">
            
            {/* Left: Live Scene Badge & Location */}
            <div className="flex items-center space-x-3 pointer-events-auto">
              <span className="px-3 py-1 bg-brand-yellow text-brand-text font-black text-[11px] uppercase tracking-widest rounded-lg shadow-md font-mono">
                {scene.badge}
              </span>
              <div className="hidden sm:block">
                <h3 className="font-display font-bold text-sm text-white tracking-wide leading-tight">
                  {scene.title}
                </h3>
                <p className="text-[11px] text-white/60 font-mono flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-brand-yellow shrink-0" />
                  {scene.location}
                </p>
              </div>
            </div>

            {/* Right: Live Telemetry HUD Indicators */}
            <div className="flex items-center space-x-2 sm:space-x-4 font-mono text-[11px] pointer-events-auto">
              <div className="hidden md:flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
                <Sun className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
                <span className="text-white/60">RAD:</span>
                <span className="text-white font-bold">{scene.hudMetrics.irradiance} W/m²</span>
              </div>
              <div className="hidden md:flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
                <Zap className="w-3.5 h-3.5 text-brand-yellow" />
                <span className="text-white/60">PV:</span>
                <span className="text-white font-bold">{scene.hudMetrics.pvOutput}W</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
                <Battery className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-white/60">SOC:</span>
                <span className="text-emerald-400 font-bold">{scene.hudMetrics.batterySoc}%</span>
              </div>
            </div>
          </div>

          {/* Subtitles & Narrative Overlay Panel at Bottom */}
          <div className="absolute bottom-16 sm:bottom-20 inset-x-4 sm:inset-x-8 z-20 pointer-events-none">
            <motion.div
              key={scene.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-black/80 backdrop-blur-md border border-white/15 p-4 rounded-2xl max-w-3xl mx-auto shadow-2xl pointer-events-auto text-center"
            >
              <p className="text-xs sm:text-sm text-white/95 font-sans leading-relaxed tracking-wide">
                <span className="text-brand-yellow font-mono font-bold mr-2">
                  [DOCUMENTARY VOICE]:
                </span>
                {scene.narrativeText}
              </p>
              {narrationVoiceActive && (
                <div className="mt-2 flex items-center justify-center space-x-1">
                  <span className="w-1.5 h-1.5 bg-brand-yellow rounded-full animate-ping" />
                  <span className="text-[10px] font-mono text-brand-yellow uppercase tracking-widest">
                    Live Audio Narration Active
                  </span>
                </div>
              )}
            </motion.div>
          </div>

          {/* Bottom Video Controls Bar */}
          <div className="absolute bottom-0 inset-x-0 p-3 sm:p-4 bg-gradient-to-t from-black via-black/90 to-transparent flex flex-col gap-2 z-30">
            
            {/* Timeline Progress Bar Scrubbing */}
            <div className="relative group cursor-pointer w-full">
              <input
                type="range"
                min={0}
                max={totalDuration}
                step={0.1}
                value={progressSec}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setProgressSec(val);
                  const idx = Math.min(Math.floor(val / 15), DOCUMENTARY_SCENES.length - 1);
                  setCurrentSceneIdx(idx);
                }}
                className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-brand-yellow focus:outline-none"
              />
              {/* Scene divider dots on timeline */}
              <div className="absolute top-0 inset-x-0 flex justify-between pointer-events-none px-1">
                {DOCUMENTARY_SCENES.map((s, i) => (
                  <div
                    key={s.id}
                    className={`w-1 h-2 rounded-full ${
                      currentSceneIdx === i ? 'bg-brand-yellow' : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Controls Row */}
            <div className="flex items-center justify-between text-xs font-mono">
              
              {/* Left Controls */}
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-2.5 rounded-xl bg-brand-yellow text-brand-text hover:bg-amber-300 font-bold transition-all shadow-md cursor-pointer flex items-center space-x-1"
                  title={isPlaying ? 'Pause Animation' : 'Play Animation'}
                >
                  {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                  <span className="hidden sm:inline font-sans text-xs">
                    {isPlaying ? 'Pause' : 'Play Doc'}
                  </span>
                </button>

                <button
                  onClick={() => {
                    setProgressSec(0);
                    setCurrentSceneIdx(0);
                    setIsPlaying(true);
                  }}
                  className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  title="Restart Documentary"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setAudioMuted(!audioMuted)}
                  className={`p-2.5 rounded-xl transition-colors cursor-pointer ${
                    audioMuted ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                  title={audioMuted ? 'Unmute Audio Narration' : 'Mute Audio Narration'}
                >
                  {audioMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>

                <div className="text-white/70">
                  <span className="text-brand-yellow font-bold">{formatTime(progressSec)}</span> / {formatTime(totalDuration)}
                </div>
              </div>

              {/* Center Scene Title (Mobile/Desktop) */}
              <div className="hidden lg:block text-white/80 font-sans font-semibold text-xs">
                {scene.badge} • <span className="text-white">{scene.title}</span>
              </div>

              {/* Right Controls */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleJumpToScene(Math.max(0, currentSceneIdx - 1))}
                  disabled={currentSceneIdx === 0}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white disabled:opacity-30 cursor-pointer"
                  title="Previous Scene"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <span className="text-white/60 text-[11px] font-mono px-1">
                  {currentSceneIdx + 1} / {DOCUMENTARY_SCENES.length}
                </span>

                <button
                  onClick={() => handleJumpToScene(Math.min(DOCUMENTARY_SCENES.length - 1, currentSceneIdx + 1))}
                  disabled={currentSceneIdx === DOCUMENTARY_SCENES.length - 1}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white disabled:opacity-30 cursor-pointer"
                  title="Next Scene"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button
                  onClick={toggleFullscreen}
                  className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer ml-2"
                  title="Toggle Fullscreen"
                >
                  {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
              </div>

            </div>
          </div>
        </div>

        {/* Scene Selection Grid & Interactive Tabs below the player */}
        <div className="mt-10 bg-white/5 rounded-3xl border border-white/10 p-6 backdrop-blur-md">
          <div className="flex flex-col sm:flex-row items-center justify-between border-b border-white/10 pb-4 mb-6 gap-4">
            <div className="flex items-center space-x-2">
              <Layers className="w-5 h-5 text-brand-yellow" />
              <h3 className="font-display font-black text-xl text-white">
                Documentary Scene Index & Engineering Breakdown
              </h3>
            </div>

            {/* Quick Filter Tabs */}
            <div className="flex items-center bg-black/40 p-1 rounded-2xl border border-white/10 text-xs font-mono">
              <button
                onClick={() => setActiveTab('video')}
                className={`px-4 py-2 rounded-xl font-bold uppercase transition-all cursor-pointer ${
                  activeTab === 'video' ? 'bg-brand-yellow text-brand-text shadow-md' : 'text-white/60 hover:text-white'
                }`}
              >
                12 Scenes Index
              </button>
              <button
                onClick={() => setActiveTab('specs')}
                className={`px-4 py-2 rounded-xl font-bold uppercase transition-all cursor-pointer ${
                  activeTab === 'specs' ? 'bg-brand-yellow text-brand-text shadow-md' : 'text-white/60 hover:text-white'
                }`}
              >
                Telemetry Specs
              </button>
            </div>
          </div>

          {/* Scene Thumbnails Grid */}
          {activeTab === 'video' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {DOCUMENTARY_SCENES.map((s, idx) => {
                const isCurrent = currentSceneIdx === idx;
                return (
                  <button
                    key={s.id}
                    onClick={() => {
                      handleJumpToScene(idx);
                      setIsPlaying(true);
                    }}
                    className={`text-left p-4 rounded-2xl border transition-all duration-300 relative overflow-hidden group cursor-pointer ${
                      isCurrent
                        ? 'bg-brand-yellow/15 border-brand-yellow shadow-lg shadow-brand-yellow/10'
                        : 'bg-black/30 border-white/10 hover:border-white/30 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded-md ${
                        isCurrent ? 'bg-brand-yellow text-brand-text' : 'bg-white/10 text-white/70'
                      }`}>
                        {s.badge}
                      </span>
                      <span className="text-[10px] font-mono text-white/40">
                        {s.timeCode}
                      </span>
                    </div>

                    <h4 className="font-sans font-bold text-xs text-white line-clamp-1 mb-1 group-hover:text-brand-yellow transition-colors">
                      {s.title.replace(/^Scene \d+ – /, '')}
                    </h4>

                    <p className="text-[11px] text-white/60 line-clamp-2 leading-relaxed">
                      {s.subtitle}
                    </p>

                    {isCurrent && (
                      <div className="mt-3 flex items-center space-x-1.5 text-[10px] font-mono text-brand-yellow font-bold">
                        <span className="w-2 h-2 rounded-full bg-brand-yellow animate-ping" />
                        <span>NOW PLAYING</span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Engineering Specifications Tab */}
          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm font-sans">
              <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-3">
                <div className="flex items-center space-x-2 text-brand-yellow font-mono font-bold">
                  <Sun className="w-4 h-4" />
                  <span>Solar PV Generation</span>
                </div>
                <ul className="space-y-2 text-white/70 text-xs font-mono">
                  <li className="flex justify-between"><span>Monocrystalline:</span> <span className="text-white">100 Watts Peak</span></li>
                  <li className="flex justify-between"><span>Efficiency:</span> <span className="text-white">22.8% Grade A</span></li>
                  <li className="flex justify-between"><span>Glass Surface:</span> <span className="text-white">Anti-Reflective Tempered</span></li>
                  <li className="flex justify-between"><span>VMP Voltage:</span> <span className="text-white">18.2 VDC</span></li>
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-3">
                <div className="flex items-center space-x-2 text-emerald-400 font-mono font-bold">
                  <Battery className="w-4 h-4" />
                  <span>LiFePO4 Storage Stack</span>
                </div>
                <ul className="space-y-2 text-white/70 text-xs font-mono">
                  <li className="flex justify-between"><span>Battery Chemistry:</span> <span className="text-white">Lithium Iron Phosphate</span></li>
                  <li className="flex justify-between"><span>Capacity:</span> <span className="text-white">500 Wh / 40 Ah</span></li>
                  <li className="flex justify-between"><span>Cycle Life:</span> <span className="text-white">&gt; 3,500 Cycles</span></li>
                  <li className="flex justify-between"><span>Reserve Days:</span> <span className="text-white">3+ Days (Monsoon)</span></li>
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-3">
                <div className="flex items-center space-x-2 text-cyan-400 font-mono font-bold">
                  <Smartphone className="w-4 h-4" />
                  <span>USB Fast-Charging Ports</span>
                </div>
                <ul className="space-y-2 text-white/70 text-xs font-mono">
                  <li className="flex justify-between"><span>Port Matrix:</span> <span className="text-white">2x USB-A + 2x USB-C PD</span></li>
                  <li className="flex justify-between"><span>Output Protocol:</span> <span className="text-white">Power Delivery 45W</span></li>
                  <li className="flex justify-between"><span>Weather Rating:</span> <span className="text-white">IP67 Waterproof</span></li>
                  <li className="flex justify-between"><span>Safety Gate:</span> <span className="text-white">Over-temp & Short Circuit</span></li>
                </ul>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}

// ==========================================================
// CANVAS DRAWING FUNCTIONS FOR THE 12 CINEMATIC SCENES
// ==========================================================

// Scene 1: Sunrise Intro
function drawSunriseScene(ctx: CanvasRenderingContext2D, w: number, h: number, tf: number, fc: number) {
  // Sky Gradient from pre-dawn indigo to golden morning
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, `rgb(${Math.floor(11 + tf * 40)}, ${Math.floor(19 + tf * 60)}, ${Math.floor(41 + tf * 70)})`);
  grad.addColorStop(0.6, `rgb(${Math.floor(217 * tf)}, ${Math.floor(119 * tf)}, ${Math.floor(38 * tf)})`);
  grad.addColorStop(1, `rgb(${Math.floor(20 + tf * 30)}, ${Math.floor(50 + tf * 40)}, ${Math.floor(30 + tf * 20)})`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Sun rising
  const sunY = h * 0.65 - tf * (h * 0.35);
  const sunGrad = ctx.createRadialGradient(w * 0.5, sunY, 10, w * 0.5, sunY, 120);
  sunGrad.addColorStop(0, '#fef08a');
  sunGrad.addColorStop(0.3, '#f59e0b');
  sunGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
  ctx.fillStyle = sunGrad;
  ctx.beginPath();
  ctx.arc(w * 0.5, sunY, 120, 0, Math.PI * 2);
  ctx.fill();

  // Park Grass & Trees Silhouettes
  ctx.fillStyle = '#0a1f14';
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.85, w * 0.6, h * 0.3, 0, 0, Math.PI * 2);
  ctx.fill();

  // Bench Silhouette / Render
  const benchX = w * 0.5;
  const benchY = h * 0.72;
  ctx.fillStyle = '#1e293b';
  // Seat
  ctx.fillRect(benchX - 120, benchY, 240, 20);
  // PV Roof Canopy
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.moveTo(benchX - 140, benchY - 120);
  ctx.lineTo(benchX + 140, benchY - 120);
  ctx.lineTo(benchX + 110, benchY - 135);
  ctx.lineTo(benchX - 110, benchY - 135);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Pillars
  ctx.fillStyle = '#334155';
  ctx.fillRect(benchX - 80, benchY - 120, 10, 120);
  ctx.fillRect(benchX + 70, benchY - 120, 10, 120);

  // Flying Birds
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    const bx = (w * 0.2 + i * 80 + fc) % w;
    const by = h * 0.2 + Math.sin(fc * 0.05 + i) * 15;
    ctx.beginPath();
    ctx.moveTo(bx - 10, by);
    ctx.quadraticCurveTo(bx, by - 8, bx + 10, by);
    ctx.stroke();
  }
}

// Scene 2: Sunlight Reaches Panel
function drawSunlightPanelScene(ctx: CanvasRenderingContext2D, w: number, h: number, tf: number, fc: number) {
  // Dark blue background with solar canopy close-up
  ctx.fillStyle = '#0a131a';
  ctx.fillRect(0, 0, w, h);

  // Solar Panel Surface
  const panelX = w * 0.15;
  const panelY = h * 0.2;
  const panelW = w * 0.7;
  const panelH = h * 0.6;

  // Blue Monocrystalline Glass
  const panelGrad = ctx.createLinearGradient(panelX, panelY, panelX + panelW, panelY + panelH);
  panelGrad.addColorStop(0, '#1e3a8a');
  panelGrad.addColorStop(0.5, '#1d4ed8');
  panelGrad.addColorStop(1, '#0284c7');
  ctx.fillStyle = panelGrad;
  ctx.fillRect(panelX, panelY, panelW, panelH);

  // Grid Lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
  ctx.lineWidth = 1.5;
  for (let x = panelX; x <= panelX + panelW; x += panelW / 6) {
    ctx.beginPath();
    ctx.moveTo(x, panelY);
    ctx.lineTo(x, panelY + panelH);
    ctx.stroke();
  }
  for (let y = panelY; y <= panelY + panelH; y += panelH / 4) {
    ctx.beginPath();
    ctx.moveTo(panelX, y);
    ctx.lineTo(panelX + panelW, y);
    ctx.stroke();
  }

  // Golden Sunlight Beams Travelling Down
  for (let i = 0; i < 12; i++) {
    const rx = panelX + (i * panelW) / 12 + Math.sin(fc * 0.05 + i) * 10;
    const rayGrad = ctx.createLinearGradient(rx - 50, 0, rx, panelY + panelH * 0.5);
    rayGrad.addColorStop(0, 'rgba(254, 240, 138, 0.8)');
    rayGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = rayGrad;
    ctx.beginPath();
    ctx.moveTo(rx - 30, 0);
    ctx.lineTo(rx + 30, 0);
    ctx.lineTo(rx + 15, panelY + panelH * 0.6);
    ctx.lineTo(rx - 15, panelY + panelH * 0.6);
    ctx.closePath();
    ctx.fill();
  }

  // Energy Sparkles on Panel
  for (let p = 0; p < 20; p++) {
    const px = panelX + Math.random() * panelW;
    const py = panelY + Math.random() * panelH;
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(px, py, Math.random() * 3 + 1, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Scene 3: Inside Solar Cell Microscopic
function drawMicroscopicCellScene(ctx: CanvasRenderingContext2D, w: number, h: number, tf: number, fc: number) {
  ctx.fillStyle = '#020617';
  ctx.fillRect(0, 0, w, h);

  // Silicon Lattice Circles
  const rows = 6;
  const cols = 10;
  const spacingX = w / cols;
  const spacingY = h / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = c * spacingX + spacingX / 2;
      const cy = r * spacingY + spacingY / 2;

      // Silicon Atom
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(cx, cy, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 10px monospace';
      ctx.fillText('Si', cx - 6, cy + 3);
    }
  }

  // Incoming Golden Photons & Excited Free Electrons Jumping
  for (let i = 0; i < 25; i++) {
    const ex = (i * 55 + fc * 4) % w;
    const ey = (i * 35 + fc * 2) % h;

    // Glowing Electron Particle
    ctx.fillStyle = '#f59e0b';
    ctx.shadowColor = '#f59e0b';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(ex, ey, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Electron Trail
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.4)';
    ctx.beginPath();
    ctx.moveTo(ex, ey);
    ctx.lineTo(ex - 20, ey - 10);
    ctx.stroke();
  }
}

// Scene 4: Electricity Generation Conduit
function drawConduitFlowScene(ctx: CanvasRenderingContext2D, w: number, h: number, tf: number, fc: number) {
  ctx.fillStyle = '#090d16';
  ctx.fillRect(0, 0, w, h);

  // Heavy Copper Wire Cutaway
  const pipeY = h * 0.5;
  ctx.fillStyle = '#78350f';
  ctx.fillRect(0, pipeY - 60, w, 120);

  ctx.fillStyle = '#b45309';
  ctx.fillRect(0, pipeY - 45, w, 90);

  // Internal Copper Strand Weave
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 3;
  for (let y = pipeY - 35; y <= pipeY + 35; y += 15) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Fast-flowing Electron Particles Stream
  for (let i = 0; i < 40; i++) {
    const px = (i * 35 + fc * 8) % w;
    const py = pipeY + Math.sin(i + fc * 0.1) * 25;

    ctx.fillStyle = '#fef08a';
    ctx.shadowColor = '#fbbf24';
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(px, py, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  }
}

// Scene 5: Charge Controller Circuit
function drawChargeControllerScene(ctx: CanvasRenderingContext2D, w: number, h: number, tf: number, fc: number) {
  ctx.fillStyle = '#022c22';
  ctx.fillRect(0, 0, w, h);

  // PCB Circuit Board Grid
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.2)';
  ctx.lineWidth = 2;
  for (let x = 0; x < w; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Main Controller IC Chip
  const chipX = w * 0.35;
  const chipY = h * 0.3;
  const chipW = w * 0.3;
  const chipH = h * 0.4;

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(chipX, chipY, chipW, chipH);
  ctx.strokeStyle = '#10b981';
  ctx.lineWidth = 3;
  ctx.strokeRect(chipX, chipY, chipW, chipH);

  ctx.fillStyle = '#34d399';
  ctx.font = 'bold 16px monospace';
  ctx.fillText('MPPT CORE IC', chipX + 30, chipY + chipH * 0.5);

  // Pulsing Waveform Graph
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let x = 0; x < w; x += 10) {
    const wy = h * 0.8 + Math.sin(x * 0.05 + fc * 0.2) * 20;
    if (x === 0) ctx.moveTo(x, wy);
    else ctx.lineTo(x, wy);
  }
  ctx.stroke();
}

// Scene 6: Battery Storage LiFePO4
function drawBatteryStorageScene(ctx: CanvasRenderingContext2D, w: number, h: number, tf: number, fc: number) {
  ctx.fillStyle = '#0a0f1d';
  ctx.fillRect(0, 0, w, h);

  // Battery Outline
  const bx = w * 0.25;
  const by = h * 0.2;
  const bw = w * 0.5;
  const bh = h * 0.6;

  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 4;
  ctx.strokeRect(bx, by, bw, bh);

  // Fill Percentage based on time
  const fillPct = 0.2 + tf * 0.8;
  const fillH = bh * fillPct;

  const bGrad = ctx.createLinearGradient(bx, by + bh - fillH, bx, by + bh);
  bGrad.addColorStop(0, '#10b981');
  bGrad.addColorStop(1, '#059669');
  ctx.fillStyle = bGrad;
  ctx.fillRect(bx + 4, by + bh - fillH, bw - 8, fillH - 4);

  // Text readout inside
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 36px monospace';
  ctx.fillText(`${Math.floor(fillPct * 100)}% LiFePO4`, bx + bw * 0.15, by + bh * 0.5);
}

// Scene 7: Voltage Regulation DC-DC
function drawVoltageRegulationScene(ctx: CanvasRenderingContext2D, w: number, h: number, tf: number, fc: number) {
  ctx.fillStyle = '#030712';
  ctx.fillRect(0, 0, w, h);

  // Input Voltage noisy vs Output Voltage smooth
  ctx.fillStyle = '#ef4444';
  ctx.font = 'bold 16px font-mono';
  ctx.fillText('INPUT: 12.8V - 14.4V Variable', 50, 80);

  ctx.fillStyle = '#10b981';
  ctx.fillText('OUTPUT: 5.00V Ultra-Stable PD', w * 0.55, 80);

  // Divider
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.beginPath();
  ctx.moveTo(w * 0.5, 50);
  ctx.lineTo(w * 0.5, h - 50);
  ctx.stroke();
}

// Scene 8: USB Charging
function drawUsbChargingScene(ctx: CanvasRenderingContext2D, w: number, h: number, tf: number, fc: number) {
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, w, h);

  // Phone Frame
  const px = w * 0.35;
  const py = h * 0.15;
  const pw = w * 0.3;
  const ph = h * 0.7;

  ctx.fillStyle = '#1e293b';
  ctx.fillRect(px, py, pw, ph);
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 3;
  ctx.strokeRect(px, py, pw, ph);

  // Screen Charging Icon
  ctx.fillStyle = '#10b981';
  ctx.font = 'bold 24px monospace';
  ctx.fillText('⚡ 45W FAST CHARGE', px + 20, py + ph * 0.4);

  const phonePct = Math.min(100, Math.floor(5 + tf * 95));
  ctx.fillText(`${phonePct}%`, px + pw * 0.35, py + ph * 0.6);
}

// Scene 9: Time-Lapse Day
function drawTimeLapseScene(ctx: CanvasRenderingContext2D, w: number, h: number, tf: number, fc: number) {
  // Day sky moving from morning to evening
  const skyGrad = ctx.createLinearGradient(0, 0, w, 0);
  skyGrad.addColorStop(0, '#fef08a');
  skyGrad.addColorStop(0.5, '#38bdf8');
  skyGrad.addColorStop(1, '#f97316');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#15803d';
  ctx.fillRect(0, h * 0.6, w, h * 0.4);

  // Sun moving across
  const sx = w * tf;
  const sy = h * 0.2 + Math.sin(tf * Math.PI) * -100;
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(sx, sy + 100, 35, 0, Math.PI * 2);
  ctx.fill();
}

// Scene 10: Night Operation
function drawNightOperationScene(ctx: CanvasRenderingContext2D, w: number, h: number, tf: number, fc: number) {
  ctx.fillStyle = '#030712';
  ctx.fillRect(0, 0, w, h);

  // Stars
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 50; i++) {
    const rx = (i * 137) % w;
    const ry = (i * 97) % (h * 0.6);
    ctx.fillRect(rx, ry, 2, 2);
  }

  // Warm LED Glow around bench
  const ledGrad = ctx.createRadialGradient(w * 0.5, h * 0.7, 10, w * 0.5, h * 0.7, 200);
  ledGrad.addColorStop(0, 'rgba(254, 240, 138, 0.8)');
  ledGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
  ctx.fillStyle = ledGrad;
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.7, 200, 0, Math.PI * 2);
  ctx.fill();
}

// Scene 11: Bengaluru Transit
function drawBengaluruDeploymentScene(ctx: CanvasRenderingContext2D, w: number, h: number, tf: number, fc: number) {
  ctx.fillStyle = '#09130d';
  ctx.fillRect(0, 0, w, h);

  // Metro Track Line
  ctx.strokeStyle = '#a21caf';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.4);
  ctx.lineTo(w, h * 0.4);
  ctx.stroke();

  // Transit Station text
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 22px font-display';
  ctx.fillText('📍 Rajajinagar Metro Station', 60, h * 0.25);
}

// Scene 12: Final Aerial Drone
function drawAerialDroneScene(ctx: CanvasRenderingContext2D, w: number, h: number, tf: number, fc: number) {
  ctx.fillStyle = '#020617';
  ctx.fillRect(0, 0, w, h);

  // Glowing city map points
  for (let i = 0; i < 30; i++) {
    const cx = (i * 85) % w;
    const cy = (i * 55) % h;

    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fill();

    // Connecting lines
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(w * 0.5, h * 0.5);
    ctx.stroke();
  }

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 28px font-display';
  ctx.fillText('SURYA ASTRA • BENGALURU SMART GRID', w * 0.2, h * 0.85);
}
