
import React from 'react';
import { PORTFOLIO_DATA } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="border-t border-current pt-24 space-y-24">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-4">
           <h2 className="mono text-[10px] uppercase tracking-[0.5em] opacity-40">Expertise</h2>
        </div>
        
        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-20 gap-y-12">
          {PORTFOLIO_DATA.skills.map((skill) => (
            <div key={skill.subject} className="space-y-4">
              <div className="flex justify-between items-baseline">
                <span className="text-lg font-bold tracking-tight">{skill.subject}</span>
                <span className="mono text-[10px] opacity-30">{skill.A}%</span>
              </div>
              <div className="h-[1px] w-full bg-current opacity-10">
                <div 
                  className="h-full bg-current transition-all duration-1000 ease-out" 
                  style={{ width: `${skill.A}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pt-24 border-t border-current border-opacity-5">
        <div className="md:col-span-4 mono text-[10px] uppercase tracking-[0.5em] opacity-40">The Stack</div>
        <div className="md:col-span-8">
          <div className="flex flex-wrap gap-4">
             {["PyTorch", "JAX", "CUDA", "LLM Ops", "Distributed Training", "React", "Rust", "TypeScript"].map(item => (
               <span key={item} className="px-5 py-2 border border-current border-opacity-10 text-[11px] mono uppercase hover:border-opacity-40 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all cursor-default">
                 {item}
               </span>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
