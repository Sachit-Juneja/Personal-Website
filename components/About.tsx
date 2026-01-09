
import React from 'react';
import { PORTFOLIO_DATA } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="space-y-24">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-4 mono text-[10px] uppercase tracking-[0.5em] opacity-40">System_Analysis</div>
        <div className="md:col-span-8 space-y-12">
          <p className="text-4xl md:text-6xl font-light tracking-tight leading-tight max-w-4xl">
            Optimizing for <span className="font-bold italic text-amber-600">signal</span> in a world calibrated for <span className="font-bold italic">noise</span>.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 text-sm opacity-60 leading-relaxed">
            <div className="space-y-6">
              <p>
                My background in Applied Math and CS at Waterloo has taught me that everything is a system. Whether it's a stochastic process in a market or the structural harmony of a brutalist building, there's an underlying logic waiting to be decoded.
              </p>
              <p>
                I spend my days at the intersection of high-performance computing and neural dynamics. When I'm not training models, I'm usually chasing the perfect 9-bar espresso extraction or reading about the history of architecture.
              </p>
            </div>
            
            <div className="brutalist-border p-8 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-2 mono text-[8px] opacity-20">LATENT_REPRESENTATION_01</div>
               <div className="space-y-5 font-mono text-[11px] uppercase tracking-tight relative z-10">
                  <p className="border-b border-current pb-2 font-bold">Neural_Topology</p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-16 h-[1px] bg-current opacity-20"></div>
                      <span>Mathematical Purity: 0.98</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-[1px] bg-current opacity-20"></div>
                      <span>Optimization Bias: High</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-20 h-[1px] bg-current opacity-20"></div>
                      <span>Caffeine Saturation: 112%</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-[1px] bg-current opacity-20"></div>
                      <span>Entropy Tolerance: Low</span>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-current border-dashed opacity-30 text-[9px] italic">
                    Note: System performance scales linearly with espresso quality.
                  </div>
               </div>
               <div className="absolute -bottom-10 -right-10 w-40 h-40 border border-current opacity-5 rounded-full group-hover:scale-125 transition-transform duration-1000"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pt-24 border-t border-current border-opacity-10">
        <div className="md:col-span-4 mono text-[10px] uppercase tracking-[0.5em] opacity-40">Extra_Curriculars</div>
        <div className="md:col-span-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="group">
              <h4 className="font-bold tracking-tight group-hover:text-amber-600 transition-colors uppercase text-[12px]">Fluid Dynamics</h4>
              <p className="text-xs opacity-50 mt-1">Measuring espresso extraction yield as a proxy for mood.</p>
            </div>
            <div className="group">
              <h4 className="font-bold tracking-tight group-hover:text-blue-600 transition-colors uppercase text-[12px]">Stochastic Play</h4>
              <p className="text-xs opacity-50 mt-1">Applying game theory to board games until friends stop playing.</p>
            </div>
            <div className="group">
              <h4 className="font-bold tracking-tight group-hover:text-purple-600 transition-colors uppercase text-[12px]">Digital Forestry</h4>
              <p className="text-xs opacity-50 mt-1">Starting 50 side projects; nurturing the three that survive.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
