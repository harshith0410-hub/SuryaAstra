/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Leaf, Menu, X, MapPin, Cpu, Zap, Info, Film } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Determine active section for nav indicators
      const sections = ['home', 'nearby-bench', 'bench-architecture', 'live-energy', 'cinematic-documentary', 'why-surya', 'future-expansion'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Sun },
    { id: 'nearby-bench', label: 'Find Bench', icon: MapPin },
    { id: 'bench-architecture', label: 'Architecture', icon: Cpu },
    { id: 'live-energy', label: 'Live Energy', icon: Zap },
    { id: 'cinematic-documentary', label: 'Doc Film', icon: Film },
    { id: 'why-surya', label: 'Why SuryaAstra', icon: Info },
  ];

  return (
    <>
      <header
        id="app-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-brand-bg/80 backdrop-blur-md shadow-sm border-b border-brand-text/10 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo and Brand */}
            <div
              className="flex items-center space-x-3 cursor-pointer"
              onClick={() => scrollToSection('home')}
            >
              <div className="w-8 h-8 bg-brand-accent rounded-lg rotate-12 flex items-center justify-center shadow-md">
                <Sun className="w-4 h-4 text-white -rotate-12" />
              </div>
              <div>
                <span className="font-display font-black text-xl tracking-tighter uppercase text-brand-text flex items-center">
                  Surya<span className="text-brand-accent">Astra</span>
                </span>
                <span className="block text-[9px] text-brand-text/50 font-mono tracking-widest uppercase leading-none">
                  Smart Eco-Infrastructure
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1 bg-brand-light/60 border border-brand-text/10 rounded-full p-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`relative flex items-center space-x-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                      isActive
                        ? 'text-brand-accent font-black'
                        : 'text-brand-text/70 hover:text-brand-text hover:bg-white/40'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeNavBackground"
                        className="absolute inset-0 bg-white border border-brand-text/10 rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <Icon className="w-3.5 h-3.5 relative z-10" />
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <button
                onClick={() => scrollToSection('nearby-bench')}
                className="inline-flex items-center space-x-2 bg-brand-accent hover:opacity-90 text-white font-bold text-xs uppercase tracking-widest px-5 py-3 rounded-xl shadow-md transition-all duration-300 cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 animate-pulse" />
                <span>Locate a Bench</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-brand-text hover:bg-brand-light transition-colors"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[64px] z-40 bg-brand-bg/95 backdrop-blur-lg shadow-xl border-b border-brand-text/10 py-6 px-4 md:hidden"
          >
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`flex items-center space-x-3 w-full px-4 py-3 rounded-xl text-left text-sm font-bold uppercase tracking-wider transition-colors ${
                      isActive
                        ? 'bg-brand-light text-brand-accent border-l-4 border-brand-accent'
                        : 'text-brand-text/70 hover:bg-brand-light/50 hover:text-brand-text'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <div className="pt-4 border-t border-brand-text/10">
                <button
                  onClick={() => scrollToSection('nearby-bench')}
                  className="w-full flex items-center justify-center space-x-2 bg-brand-accent hover:opacity-90 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-brand-accent/15 text-xs uppercase tracking-widest"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Locate SuryaAstra Bench</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
