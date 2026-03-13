import React from 'react';
import { useNavigate } from 'react-router-dom';
import AceternityCarousel from './AceternityCarousel';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="w-full flex flex-col">
      {/* Hero Section */}
      <div className="bg-slate-900 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to Karachi Development Authority</h1>
        <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-8">Building a sustainable, modern, and resilient infrastructure for the citizens of Karachi.</p>
        <button 
          onClick={() => navigate('/report')}
          className="bg-teal-600 hover:bg-teal-500 text-white px-8 py-3 rounded-lg font-bold transition-all shadow-lg"
        >
          Report an Issue
        </button>
      </div>

      {/* NEW Aceternity Carousel Section */}
      <div className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-8 ml-4">
            Explore KDA Projects.
          </h2>
          <AceternityCarousel />
        </div>
      </div>
    </div>
  );
}