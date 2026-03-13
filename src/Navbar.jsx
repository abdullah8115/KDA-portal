import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <header className="w-full flex flex-col sticky top-0 z-50 shadow-md">
      {/* Top Utility Bar - KDA Green */}
      <div className="bg-[#004d1a] w-full px-6 py-1.5 flex justify-between items-center text-xs text-white/90 font-medium">
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline-flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            info@kda.gos.pk
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
            +92 21 99232426
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button className="hover:text-white transition-colors">English</button>
          <span className="text-white/30">|</span>
          <button className="hover:text-white transition-colors font-urdu">اردو</button>
        </div>
      </div>

      {/* Main Navigation - White */}
      <nav className="bg-white w-full px-6 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-12 h-12 flex items-center justify-center overflow-hidden transition-transform group-hover:scale-105">
            <img src="/KDA_logo.jpg" alt="KDA Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="text-sm md:text-base font-extrabold text-[#004d1a] leading-tight tracking-wide">
              KARACHI DEVELOPMENT AUTHORITY
            </h1>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
              Government of Sindh
            </p>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          <Link to="/" className="text-sm font-bold text-[#004d1a] border-b-2 border-[#004d1a] pb-1">Home</Link>
          <Link to="/projects" className="text-sm font-bold text-slate-600 hover:text-[#004d1a] transition-colors">Projects</Link>
          <span className="text-sm font-bold text-slate-600 hover:text-[#004d1a] cursor-pointer transition-colors">Tenders</span>
          <span className="text-sm font-bold text-slate-600 hover:text-[#004d1a] cursor-pointer transition-colors">Media</span>
        </div>

        {/* Action Button - Mimicking the official orange one */}
        <button 
          onClick={() => navigate('/report')}
          className="hidden md:flex items-center gap-2 bg-[#ff5e00] hover:bg-[#e65500] text-white px-5 py-2.5 rounded shadow-md transition-all active:scale-95 group"
        >
          <div className="flex flex-col text-left">
            <span className="text-[9px] uppercase tracking-wider font-semibold opacity-90">Online Complaint</span>
            <span className="text-sm font-bold leading-none mt-0.5">Click Here</span>
          </div>
          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
        </button>
      </nav>
    </header>
  );
}