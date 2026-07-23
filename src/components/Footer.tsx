/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Leaf, Mail, Github, Linkedin, ArrowUp, ChevronDown, ChevronUp, Sparkles, BookOpen } from 'lucide-react';
import { FAQS } from '../data/benches';

export default function Footer() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1a1a1a] text-white pt-24 pb-12 relative overflow-hidden border-t border-white/5">
      
      {/* Wave Decorative Overlay */}
      <div className="absolute top-0 inset-x-0 h-4 bg-gradient-to-b from-transparent to-black/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Interactive FAQ Section Inside Footer Area */}
        <div className="border-b border-white/5 pb-20 mb-20 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* FAQ Left Block Info */}
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/5 px-3.5 py-1.5 rounded-full text-brand-yellow">
                <BookOpen className="w-4 h-4" />
                <span className="text-[10px] font-black uppercase tracking-widest font-mono">
                  07. FAQ KNOWLEDGE BASE
                </span>
              </div>
              <h3 className="font-display font-black text-3xl sm:text-4xl tracking-tight leading-tight text-white">
                Frequently Asked Questions
              </h3>
              <p className="text-sm text-white/75 leading-relaxed font-sans">
                Have questions about the SuryaAstra charging stations? Explore our direct detailed answers regarding monsoon protection, LiFePO4 battery storage, fast-charging protocols, and ecological lifecycle metrics.
              </p>
              <div className="pt-2">
                <span className="text-xs font-mono text-brand-yellow font-bold">
                  ⚡ Have more technical questions? Reach out directly via our contact panel.
                </span>
              </div>
            </div>

            {/* FAQ Accordion Right Block */}
            <div className="lg:col-span-7 space-y-3.5">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white/5 border border-white/5 rounded-2xl overflow-hidden transition-all duration-300"
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-sans font-bold text-sm sm:text-base hover:bg-white/10 transition-colors"
                    >
                      <span className="text-white/90">{faq.question}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-brand-yellow shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-white/40 shrink-0" />
                      )}
                    </button>
                    
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-white/70 leading-relaxed border-t border-white/5 font-sans">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 text-left border-b border-white/5 pb-16 mb-12">
          
          {/* Col 1: Brand details (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-brand-yellow shadow-md">
                <Sun className="w-5 h-5 text-brand-text animate-spin-slow" />
              </div>
              <span className="font-display font-black text-xl tracking-tight text-white">
                Surya<span className="text-brand-yellow">Astra</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
              Reimagining civil smart infrastructure across India. SuryaAstra delivers off-grid solar mobile charging benches, blending elegant modern engineering with cozy public resting spaces to power communities sustainably.
            </p>
            <div className="flex space-x-3.5">
              <a
                href="mailto:harsha2007yash@gmail.com"
                className="p-2.5 rounded-xl bg-white/5 hover:bg-brand-accent hover:text-white text-white/70 border border-white/5 transition-all shadow-md"
                title="Email Team"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/5 hover:bg-brand-accent hover:text-white text-white/70 border border-white/5 transition-all shadow-md"
                title="GitHub Repository"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/5 hover:bg-brand-accent hover:text-white text-white/70 border border-white/5 transition-all shadow-md"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Vision & Goals (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-black text-brand-yellow uppercase tracking-widest font-mono">
              Project Vision
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/70 font-sans">
              <li>Smart City Integration</li>
              <li>Off-Grid Self-Sufficiency</li>
              <li>Free Public Power Access</li>
              <li>Sustainable Wood Sourcing</li>
              <li>Zero Carbon Civil Design</li>
            </ul>
          </div>

          {/* Col 3: Technology Stack (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-black text-brand-yellow uppercase tracking-widest font-mono">
              Technology
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/70 font-sans">
              <li>Mono-crystalline PV</li>
              <li>LiFePO4 Storage</li>
              <li>PWM Control</li>
              <li>USB PD 3.0 Ports</li>
              <li>Telemetry IoT</li>
            </ul>
          </div>

          {/* Col 4: Quick Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-black text-brand-yellow uppercase tracking-widest font-mono">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/70 font-sans">
              <li>
                <button
                  onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-brand-yellow text-white/80 transition-colors cursor-pointer"
                >
                  Home Base
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('nearby-bench')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-brand-yellow text-white/80 transition-colors cursor-pointer"
                >
                  Finder Map
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('bench-architecture')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-brand-yellow text-white/80 transition-colors cursor-pointer"
                >
                  Anatomy specs
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('live-energy')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-brand-yellow text-white/80 transition-colors cursor-pointer"
                >
                  Live Flow
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Copyright and Back to Top button */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-white/50 font-mono gap-4">
          <p>
            © 2026 SuryaAstra Project. Developed under Sustainable Smart-City Initiatives. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center space-x-1.5 bg-white/5 hover:bg-brand-accent hover:text-white text-white/80 font-black uppercase tracking-wider px-4.5 py-3 rounded-xl border border-white/5 shadow-md transition-all cursor-pointer"
          >
            <span>Back To Top</span>
            <ArrowUp className="w-3.5 h-3.5 animate-bounce text-brand-yellow" />
          </button>
        </div>

      </div>
    </footer>
  );
}
