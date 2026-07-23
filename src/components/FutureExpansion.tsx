/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Zap, Radio, LineChart, Cpu, Globe, PhoneCall, Sun, Landmark, Train, Sparkles, Navigation, GraduationCap, TreePine, Map, Calendar } from 'lucide-react';

interface ExpansionHub {
  title: string;
  icon: any;
  status: 'Deployed' | 'Installing' | 'Planning';
  location: string;
  description: string;
}

interface TechnicalUpgrade {
  title: string;
  icon: any;
  timeline: string;
  description: string;
  readiness: 'Completed' | 'Beta Testing' | 'Concept Phase';
}

const EXPANSION_HUBS: ExpansionHub[] = [
  {
    title: 'Namma Metro Stations',
    icon: Train,
    status: 'Deployed',
    location: 'Bengaluru (Rajajinagar, Jayanagar)',
    description: 'High-footfall transit lounges equipped with multi-port passenger charging stations right outside metro entry gates.',
  },
  {
    title: 'BMTC Bus Stops',
    icon: Map,
    status: 'Installing',
    location: 'Kempegowda & Majestic Terminus',
    description: 'Weatherproof solar-bench canopies providing seating and emergency mobile charging for waiting commuters.',
  },
  {
    title: 'Public Parks & Botanical Gardens',
    icon: TreePine,
    status: 'Deployed',
    location: 'Cubbon Park, Lalbagh, Freedom Park',
    description: 'Blends elegantly with garden scenery, offering safe, clean charging without disturbing the tranquil natural environment.',
  },
  {
    title: 'Universities & College Campuses',
    icon: GraduationCap,
    status: 'Installing',
    location: 'IISc, Bangalore University, RVCE',
    description: 'Tech-forward student hubs allowing comfortable group seating and device fast charging between classes.',
  },
  {
    title: 'Government Offices & Civic Arenas',
    icon: Landmark,
    status: 'Planning',
    location: 'Vidhana Soudha Civic Plaza',
    description: 'Enhancing public administration spaces with green smart-city utilities accessible for visiting citizens.',
  },
  {
    title: 'Lake Parks & Walking Tracks',
    icon: TreePine,
    status: 'Planning',
    location: 'Hebbal Lake, Agara Lake Walkways',
    description: 'Compact eco-friendly structures placed adjacent to walking paths to support jogging tracking devices.',
  }
];

const TECHNICAL_UPGRADES: TechnicalUpgrade[] = [
  {
    title: 'Qi Wireless Charging Pads',
    icon: Radio,
    timeline: 'Q3 2026',
    readiness: 'Beta Testing',
    description: 'Dual high-speed 15W induction loops embedded directly in the natural wooden armrests. Simply place your phone down to charge.',
  },
  {
    title: 'Fast Charging USB-C Ports',
    icon: Zap,
    timeline: 'Q2 2026',
    readiness: 'Completed',
    description: 'Integrated USB-C Power Delivery (PD) controllers capable of negotiating up to 65W, allowing commuters to charge modern tablets and laptops.',
  },
  {
    title: 'AI Battery Health Diagnostics',
    icon: Cpu,
    timeline: 'Q4 2026',
    readiness: 'Concept Phase',
    description: 'Intelligent firmware predicting anode decay patterns, monitoring state-of-health (SoH) metrics, and scheduling preventive checkups.',
  },
  {
    title: 'Solar Performance IoT Dashboard',
    icon: LineChart,
    timeline: 'Q2 2026',
    readiness: 'Completed',
    description: 'Web-linked IoT transceivers streaming live weather telemetry, daily photovoltaic generation, and port utilization metrics to municipal portals.',
  },
  {
    title: 'Emergency SOS Charging & Beacon',
    icon: PhoneCall,
    timeline: 'Q1 2027',
    readiness: 'Concept Phase',
    description: 'An isolated secondary circuit with a physical emergency call button and ultra-glowing warning lights connected to safety networks.',
  },
  {
    title: 'Digital Smart Information Display',
    icon: Globe,
    timeline: 'Q4 2026',
    readiness: 'Beta Testing',
    description: 'Low-power outdoor e-paper screens displaying local Bangalore weather statistics, Namma Metro schedules, and green city air indices.',
  }
];

export default function FutureExpansion() {
  const [activeTab, setActiveTab] = useState<'hubs' | 'tech'>('hubs');

  return (
    <section id="future-expansion" className="py-24 bg-brand-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-brand-light border border-brand-text/10 px-4 py-2 rounded-full">
            <Calendar className="w-4 h-4 text-brand-accent" />
            <span className="text-[10px] font-black text-brand-text uppercase tracking-widest font-mono">
              06. DEPLOYMENT ROADMAP & UPGRADES
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-brand-text tracking-tight leading-tight">
            SuryaAstra Expansion Agenda
          </h2>
          <p className="text-sm sm:text-base text-brand-text/70 font-sans max-w-xl mx-auto">
            Explore our target deployment areas across Bengaluru and discover the state-of-the-art technological upgrades in active R&D.
          </p>

          {/* Expansion Toggles */}
          <div className="flex justify-center pt-6">
            <div className="bg-brand-light p-1.5 rounded-2xl border border-brand-text/10 flex items-center space-x-1">
              <button
                onClick={() => setActiveTab('hubs')}
                className={`flex items-center space-x-1.5 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeTab === 'hubs'
                    ? 'bg-brand-accent text-white shadow-md'
                    : 'text-brand-text/70 hover:bg-white/50 hover:text-brand-text'
                }`}
              >
                <Navigation className="w-4 h-4" />
                <span>Deployment Hubs</span>
              </button>
              <button
                onClick={() => setActiveTab('tech')}
                className={`flex items-center space-x-1.5 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeTab === 'tech'
                    ? 'bg-brand-accent text-white shadow-md'
                    : 'text-brand-text/70 hover:bg-white/50 hover:text-brand-text'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>Technology Upgrades</span>
              </button>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <div className="relative">
          {activeTab === 'hubs' ? (
            /* Tab 1: Deployment Hubs list */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {EXPANSION_HUBS.map((hub, idx) => {
                const HubIcon = hub.icon;
                return (
                  <motion.div
                    key={hub.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="p-6 rounded-3xl bg-white/80 backdrop-blur-md border border-white shadow-sm hover:shadow-xl hover:bg-white transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      {/* Icon & Status */}
                      <div className="flex justify-between items-center">
                        <div className="p-3 rounded-2xl bg-brand-light text-brand-accent border border-brand-text/10">
                          <HubIcon className="w-5 h-5" />
                        </div>
                        <span className={`px-2.5 py-0.5 rounded-md text-[9px] font-mono font-bold uppercase tracking-wide border ${
                          hub.status === 'Deployed'
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                            : hub.status === 'Installing'
                            ? 'bg-amber-50 border-amber-200 text-amber-800'
                            : 'bg-brand-sky/20 border-brand-sky/40 text-brand-text/80'
                        }`}>
                          {hub.status}
                        </span>
                      </div>

                      {/* Header */}
                      <div className="space-y-1">
                        <h3 className="font-sans font-black text-base text-brand-text">
                          {hub.title}
                        </h3>
                        <span className="text-[10px] text-brand-accent font-mono font-bold block">
                          📍 {hub.location}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-xs text-brand-text/75 leading-relaxed font-sans">
                        {hub.description}
                      </p>
                    </div>

                    <div className="border-t border-brand-text/5 mt-5 pt-4 flex items-center justify-between text-[10px] text-brand-text/55 font-mono">
                      <span>Namma Metro Standard</span>
                      <ArrowUpRight className="w-4 h-4 text-brand-accent/30" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            /* Tab 2: Technical upgrades list */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {TECHNICAL_UPGRADES.map((tech, idx) => {
                const TechIcon = tech.icon;
                return (
                  <motion.div
                    key={tech.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="p-6 rounded-3xl bg-white/80 backdrop-blur-md border border-white shadow-sm hover:shadow-xl hover:bg-white transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      {/* Icon & Readiness */}
                      <div className="flex justify-between items-center">
                        <div className="p-3 rounded-2xl bg-brand-light text-brand-accent border border-brand-text/10">
                          <TechIcon className="w-5 h-5" />
                        </div>
                        <span className={`px-2.5 py-0.5 rounded-md text-[9px] font-mono font-bold uppercase tracking-wide border ${
                          tech.readiness === 'Completed'
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                            : tech.readiness === 'Beta Testing'
                            ? 'bg-amber-50 border-amber-200 text-amber-800'
                            : 'bg-brand-sky/20 border-brand-sky/40 text-brand-text/80'
                        }`}>
                          {tech.readiness}
                        </span>
                      </div>

                      {/* Header */}
                      <div className="space-y-1">
                        <h3 className="font-sans font-black text-base text-brand-text">
                          {tech.title}
                        </h3>
                        <span className="text-[10px] text-brand-accent font-mono font-bold block">
                          Release Timeline: {tech.timeline}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-xs text-brand-text/75 leading-relaxed font-sans">
                        {tech.description}
                      </p>
                    </div>

                    <div className="border-t border-brand-text/5 mt-5 pt-4 flex items-center justify-between text-[10px] text-brand-text/55 font-mono">
                      <span>R&D Lab Bengaluru</span>
                      <ArrowUpRight className="w-4 h-4 text-brand-accent/30" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
