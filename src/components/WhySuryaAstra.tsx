/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Award, Heart, ShieldCheck, DollarSign, CloudLightning, HelpCircle, ArrowUpRight } from 'lucide-react';

interface StatCardProps {
  icon: any;
  title: string;
  value: string;
  suffix?: string;
  description: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
}

const STATS_DATA: StatCardProps[] = [
  {
    icon: Leaf,
    title: 'Renewable Energy',
    value: '100',
    suffix: '% Solar',
    description: 'Completely off-grid system powered entirely by clean, limitless photovoltaic solar energy harvesting.',
    bgColor: 'bg-emerald-50/50',
    textColor: 'text-emerald-800',
    borderColor: 'border-emerald-100',
  },
  {
    icon: CloudLightning,
    title: 'Public Mobile Charging',
    value: '6',
    suffix: ' Ports',
    description: 'Equipped with dual Type-C PD 45W and quad Type-A ports delivering fast, safe power completely free of charge to everyone.',
    bgColor: 'bg-sky-50/50',
    textColor: 'text-sky-800',
    borderColor: 'border-sky-100',
  },
  {
    icon: ShieldCheck,
    title: 'Zero Carbon Emissions',
    value: '0',
    suffix: 'g CO₂/kWh',
    description: 'Generates power with absolutely zero operational carbon footprint. No toxic exhaust, zero grid power reliance.',
    bgColor: 'bg-teal-50/50',
    textColor: 'text-teal-800',
    borderColor: 'border-teal-100',
  },
  {
    icon: Heart,
    title: 'Low Maintenance',
    value: 'Self',
    suffix: ' Cleaning',
    description: 'Hydrophobic tempered glass canopy and curved steel arches naturally clear rain, dust, and debris with zero regular scrubbing.',
    bgColor: 'bg-amber-50/50',
    textColor: 'text-amber-800',
    borderColor: 'border-amber-150',
  },
  {
    icon: DollarSign,
    title: 'Cost Effective',
    value: 'Zero',
    suffix: ' Utility Bills',
    description: 'Requires zero electrical connection grid fees. Generates sustainable community value on an incredibly lean developmental budget.',
    bgColor: 'bg-green-50/50',
    textColor: 'text-green-800',
    borderColor: 'border-green-100',
  },
  {
    icon: Award,
    title: '24×7 Charging Availability',
    value: '24',
    suffix: ' Hours Active',
    description: 'High-density LiFePO4 battery vaults store daytime surplus, guaranteeing reliable power outputs even during monsoonal weeks or night.',
    bgColor: 'bg-blue-50/50',
    textColor: 'text-blue-800',
    borderColor: 'border-blue-100',
  },
  {
    icon: HelpCircle,
    title: 'Smart City Ready',
    value: 'IoT',
    suffix: ' Integrated',
    description: 'Fitted with micro-transceivers reporting battery performance and live charging state to local municipalities for zero downtime.',
    bgColor: 'bg-indigo-50/50',
    textColor: 'text-indigo-800',
    borderColor: 'border-indigo-100',
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly Infrastructure',
    value: 'Premium',
    suffix: ' Teak/Steel',
    description: 'Engineered using sustainably sourced teak wood slats and recyclable marine-grade stainless steel to blend into green parks.',
    bgColor: 'bg-emerald-50/50',
    textColor: 'text-emerald-900',
    borderColor: 'border-emerald-150',
  },
];

export default function WhySuryaAstra() {
  return (
    <section id="why-surya" className="py-24 bg-brand-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-brand-light border border-brand-text/10 px-4 py-2 rounded-full">
            <Leaf className="w-4 h-4 text-brand-accent" />
            <span className="text-[10px] font-black text-brand-text uppercase tracking-widest font-mono">
              05. ARCHITECTURAL STRENGTHS
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-brand-text tracking-tight leading-tight">
            Why Choose SuryaAstra?
          </h2>
          <p className="text-sm sm:text-base text-brand-text/70 font-sans max-w-xl mx-auto">
            A masterclass in sustainable civil engineering. Discover why our solar smart-city bench represents the future of community-first public infrastructure.
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS_DATA.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="p-6 rounded-3xl border border-white bg-white/80 backdrop-blur-md flex flex-col justify-between text-left space-y-5 shadow-sm hover:shadow-xl hover:bg-white transition-all"
              >
                {/* Icon header */}
                <div className="flex justify-between items-start">
                  <div className="p-3 rounded-2xl bg-brand-light border border-brand-text/10 text-brand-accent shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-brand-text/30" />
                </div>

                {/* Big numbers display */}
                <div className="space-y-1">
                  <div className="flex items-baseline space-x-0.5">
                    <span className="font-display font-black text-3xl sm:text-4xl text-brand-text tracking-tight">
                      {stat.value}
                    </span>
                    {stat.suffix && (
                      <span className="text-xs font-black text-brand-text/70 font-sans tracking-tight">
                        {stat.suffix}
                      </span>
                    )}
                  </div>
                  <h3 className="font-sans font-black text-sm text-brand-text tracking-tight">
                    {stat.title}
                  </h3>
                </div>

                {/* Description paragraphs */}
                <p className="text-xs text-brand-text/75 font-sans leading-relaxed">
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic environmental offset quote */}
        <div className="mt-16 bg-[#1a1a1a] text-white rounded-3xl p-8 flex flex-col md:flex-row justify-between items-center gap-6 text-left border border-white/5 shadow-2xl">
          <div className="space-y-2 max-w-xl">
            <span className="text-[9px] text-brand-yellow font-mono font-black uppercase tracking-widest block">
              BENGALURU SMART URBAN UTILITY AGENDA
            </span>
            <h4 className="font-display font-black text-xl text-white">
              Namma Metro Sustainable Expansion Charter
            </h4>
            <p className="text-xs text-white/70 leading-relaxed font-sans">
              SuryaAstra is engineered to meet 100% of the public infrastructure guidelines established by the Government of Karnataka, creating self-sufficient, green-canopied resting spots equipped with dynamic fast mobile charging in every ward.
            </p>
          </div>
          <div className="bg-white/5 border border-white/5 px-5 py-4 rounded-2xl text-center shrink-0 min-w-[180px]">
            <span className="text-2xl font-black font-mono text-brand-yellow">15.6 Tons</span>
            <span className="block text-[10px] text-white/50 uppercase font-mono mt-0.5">CO₂ Prevented / Bench</span>
          </div>
        </div>

      </div>
    </section>
  );
}
