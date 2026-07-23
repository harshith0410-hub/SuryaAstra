/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LocationFinder from './components/LocationFinder';
import ArchitectureViewer from './components/ArchitectureViewer';
import EnergySimulation from './components/EnergySimulation';
import CinematicDocumentary from './components/CinematicDocumentary';
import WhySuryaAstra from './components/WhySuryaAstra';
import FutureExpansion from './components/FutureExpansion';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-emerald-950 font-sans antialiased overflow-x-hidden selection:bg-emerald-200 selection:text-emerald-950">
      
      {/* Sticky Nature Glassmorphism Navbar */}
      <Navbar />

      {/* Main Flow Layout Section Blocks */}
      <main>
        {/* Cinematic Hero Segment (with ambient, sunrise rays and floating cloud overlays) */}
        <Hero />

        {/* Card 1: Find Nearby Bench (Google Maps integrated tracker for Bangalore) */}
        <LocationFinder />

        {/* Card 2: Bench Architecture (Anatomy layout explorer with glowing CAD hotspots) */}
        <ArchitectureViewer />

        {/* Card 3: Live Energy Flow (Live looping pipeline engineering physics simulator) */}
        <EnergySimulation />

        {/* Card 4: Ultra-Realistic Cinematic Engineering Documentary (12-scene 8K animation) */}
        <CinematicDocumentary />

        {/* Why SuryaAstra (Additional stats, offsets, and environmental counters display) */}
        <WhySuryaAstra />

        {/* Future Expansion (Bangalore expansion hubs and next-gen product upgrades timeline) */}
        <FutureExpansion />
      </main>

      {/* Footer (Vision statement, FAQ, contact channels and smooth scroll-to-top button) */}
      <Footer />

    </div>
  );
}
