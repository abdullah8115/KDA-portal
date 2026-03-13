import React from 'react';
import { useNavigate } from 'react-router-dom';
import AceternityCarousel from './AceternityCarousel';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="w-full flex flex-col">
      
      {/* NEW HERO SECTION */}
      <div className="relative w-full h-[70vh] min-h-[500px] flex items-center">
        {/* Background Image (Using a high-quality infrastructure placeholder) */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1590077889391-766324d9cfa4?q=80&w=2000&auto=format&fit=crop')` }}
        />
        
        {/* Dark Green Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#004d1a]/95 via-[#004d1a]/80 to-black/60" />

        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-[#ff5e00] animate-pulse" />
              <span className="text-xs font-bold text-white tracking-widest uppercase">Official Web Portal</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight">
              Building a <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-emerald-200">Resilient</span> Karachi.
            </h1>
            
            <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl font-medium leading-relaxed">
              The Karachi Development Authority is dedicated to sustainable urban planning, modern infrastructure development, and transparent public service for the citizens of Sindh.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => navigate('/report')}
                className="bg-[#ff5e00] hover:bg-[#e65500] text-white px-8 py-4 rounded-lg font-bold text-lg shadow-[0_0_20px_rgba(255,94,0,0.3)] transition-all active:scale-95 flex items-center justify-center gap-3"
              >
                Launch Complaint Portal
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
              
              <button 
                onClick={() => navigate('/projects')}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all active:scale-95 text-center"
              >
                View Ongoing Projects
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* CAROUSEL SECTION */}
      <div className="bg-slate-50 py-20 border-t border-gray-200">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          <div className="mb-4 ml-4 md:ml-12 border-l-4 border-[#004d1a] pl-4">
            <h2 className="text-sm font-bold text-[#ff5e00] tracking-widest uppercase mb-1">Development Initiatives</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900">
              Featured Projects.
            </h3>
          </div>
          <AceternityCarousel />
        </div>
      </div>
      
    </div>
  );
}