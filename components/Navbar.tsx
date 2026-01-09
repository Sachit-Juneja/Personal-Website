
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    if (root.classList.contains('dark')) {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] px-6 md:px-12 py-8 flex justify-between items-baseline">
      <div className="mono text-[11px] font-bold uppercase tracking-[0.3em] text-current">
        Sachit Juneja
      </div>
      
      <button 
        onClick={toggleTheme}
        className="mono text-[11px] uppercase tracking-widest text-current hover:opacity-50 transition-opacity flex items-center gap-2"
      >
        <span className="w-2 h-2 rounded-full border border-current flex items-center justify-center">
          <span className={`w-1 h-1 rounded-full bg-current ${isDark ? 'opacity-100' : 'opacity-0'}`}></span>
        </span>
        {isDark ? 'LIGHT_MODE' : 'DARK_MODE'}
      </button>
    </nav>
  );
};

export default Navbar;
