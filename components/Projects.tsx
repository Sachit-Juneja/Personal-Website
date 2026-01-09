
import React from 'react';
import { PORTFOLIO_DATA } from '../constants';

const Projects: React.FC = () => {
  return (
    <section id="projects">
      <div className="mono text-[10px] uppercase tracking-[0.5em] mb-12 opacity-40">Featured Artifacts</div>
      
      <div className="divide-y divide-current divide-opacity-10">
        {PORTFOLIO_DATA.projects.map((project, index) => (
          <div 
            key={project.id} 
            className="group flex flex-col py-10 gap-6"
          >
            <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2">
              <div className="space-y-1">
                <span className="mono text-[9px] opacity-40 font-bold tracking-tighter">ARTIFACT_0{index + 1}</span>
                <h3 className="text-3xl md:text-5xl font-bold tracking-tighter group-hover:italic transition-all duration-300">
                  {project.title}
                </h3>
              </div>
              <div className="flex gap-6 pt-2 md:pt-0">
                {project.whitepaper && (
                  <a href={project.whitepaper} className="mono text-[10px] border-b border-current border-opacity-20 pb-0.5 hover:border-opacity-100 transition-all">
                    /WHITE_PAPER
                  </a>
                )}
                <a href={project.link} className="mono text-[10px] border-b border-current border-opacity-20 pb-0.5 hover:border-opacity-100 transition-all">
                  /SOURCE_CODE
                </a>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-8">
                <p className="text-lg md:text-xl opacity-60 font-light leading-relaxed max-w-3xl">
                  {project.description}
                </p>
              </div>
              <div className="md:col-span-4 flex flex-wrap gap-2 h-fit md:justify-end">
                {project.tags.map(tag => (
                  <span key={tag} className="mono text-[9px] border border-current border-opacity-10 px-2 py-0.5 rounded-full opacity-40 group-hover:opacity-100 group-hover:border-opacity-30 transition-all">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
