
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="border-t border-current pt-24 pb-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-4 mono text-[10px] uppercase tracking-[0.5em] opacity-40">Get_In_Touch</div>
        <div className="md:col-span-8 space-y-16">
          <div className="space-y-4">
            <p className="text-sm opacity-60">I'm always open to discussing research, alpha, or interesting problems.</p>
            <a 
              href="mailto:sachit.juneja@uwaterloo.ca" 
              className="text-3xl md:text-5xl font-bold tracking-tighter hover:opacity-50 underline decoration-1 underline-offset-[12px] block"
            >
              sachit.juneja@uwaterloo.ca
            </a>
          </div>
          
          <div className="flex flex-wrap gap-12 items-baseline">
            <a href="https://github.com/Sachit-Juneja" target="_blank" rel="noopener noreferrer" className="mono text-[12px] uppercase tracking-widest font-bold hover:opacity-50">GitHub</a>
            <a href="#" className="mono text-[12px] uppercase tracking-widest font-bold hover:opacity-50">LinkedIn</a>
            <a href="#" className="mono text-[12px] uppercase tracking-widest font-bold hover:opacity-50">X / Twitter</a>
            <div className="ml-auto mono text-[10px] opacity-20">EST / 43.4643° N</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
