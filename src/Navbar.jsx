import React from 'react';

export default function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-3">
        {/* Real KDA Logo */}
        <div className="w-12 h-12 flex items-center justify-center overflow-hidden">
          <img 
            src="/KDA_logo.jpg" 
            alt="KDA Logo" 
            className="w-full h-full object-contain"
          />
        </div>
        <div>
          <h1 className="text-sm font-bold text-slate-900 leading-tight">KARACHI DEVELOPMENT AUTHORITY</h1>
          <p className="text-[10px] text-teal-600 font-bold uppercase tracking-widest">Commissioner Office Portal</p>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-6">
        <span className="text-sm font-medium text-teal-600 border-b-2 border-teal-600 pb-1 cursor-pointer">Report Issue</span>
        <span className="text-sm font-medium text-slate-500 hover:text-teal-600 cursor-pointer">Track Status</span>
        <span className="text-sm font-medium text-slate-500 hover:text-teal-600 cursor-pointer">Projects</span>
      </div>

      <div className="flex items-center gap-3">
        <button className="text-[12px] font-bold border border-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-50 transition-all flex items-center gap-2">
          <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse"></span>
          ENGLISH / اردو
        </button>
      </div>
    </nav>
  );
}