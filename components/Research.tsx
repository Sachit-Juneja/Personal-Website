
import React from 'react';
import { PORTFOLIO_DATA } from '../constants';

const Research: React.FC = () => {
  return (
    <section id="research" className="space-y-24">
      <div className="mono text-[10px] uppercase tracking-[0.5em] opacity-40">Research</div>
      
      <div className="space-y-32">
        {PORTFOLIO_DATA.research.map((item) => (
          <div key={item.id} className="grid grid-cols-1 md:grid-cols-12 gap-12 group">
            <div className="md:col-span-4">
              <div className="mono text-[10px] opacity-40 mb-3">{item.period}</div>
              <div className="text-lg font-bold tracking-tight uppercase">{item.institution}</div>
            </div>
            <div className="md:col-span-8 space-y-6">
              <h3 className="text-3xl md:text-5xl font-bold tracking-tighter leading-tight group-hover:italic transition-all duration-500">
                {item.title}
              </h3>
              <p className="text-lg opacity-60 leading-relaxed max-w-2xl">
                {item.description}
              </p>
              {item.doi && (
                <div className="mono text-[10px] opacity-40">REFERENCE: {item.doi}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Research;
