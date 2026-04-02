import React from 'react';
import { SearchIcon, BellIcon, ChevronDownIcon, LogoIcon } from '../../assets/icons';

const TopNavbar = () => {
  return (
    <nav className="flex items-center h-14 px-5 gap-4 bg-primary-dark flex-shrink-0">
      {/* Logo + Workspace */}
      <div className="flex items-center gap-3 w-52 flex-shrink-0">
        <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center">
          <LogoIcon className="w-4 h-4" />
        </div>
        <span className="text-white font-semibold text-sm">Worcspace</span>
        <button className="flex items-center gap-1 bg-white/10 hover:bg-white/20 transition-colors px-2 py-1 rounded text-indigo-300 text-xs">
          <span>Worcspace 1</span>
          <ChevronDownIcon className="w-3 h-3" />
        </button>
      </div>

      {/* Center Search */}
      <div className="flex-1 flex justify-center">
        <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2 w-80">
          <SearchIcon className="w-4 h-4 text-indigo-300" />
          <span className="text-indigo-300 text-sm flex-1">Search...</span>
          <span className="text-indigo-400 text-xs border border-indigo-600 rounded px-1.5 py-0.5">⌘K</span>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3 ml-auto">
        <button className="text-indigo-300 hover:text-white transition-colors">
          <BellIcon className="w-5 h-5" />
        </button>
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold">
          GK
        </div>
      </div>
    </nav>
  );
};

export default TopNavbar;
