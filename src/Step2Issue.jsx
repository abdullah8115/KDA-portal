import React, { useState } from 'react';

// THIS LINE IS THE FIX:
export default function Step2Issue() {
  // This state keeps track of which card is clicked
  const [selectedIssue, setSelectedIssue] = useState(null);

  const issues = [
    { id: 1, title: 'Road / Pothole', icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z' },
    { id: 2, title: 'Water / Sewage', icon: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z' },
    { id: 3, title: 'Encroachment', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
    { id: 4, title: 'Garbage Dump', icon: 'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16' },
    { id: 5, title: 'Streetlight', icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z' },
    { id: 6, title: 'Parks / Trees', icon: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
  ];

  return (
    <div className="w-full flex flex-col gap-6 text-left">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Select issue type</h2>
        <p className="text-slate-500 text-sm">What kind of infrastructure problem are you reporting?</p>
      </div>

      {/* The Issue Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {issues.map((issue) => (
          <button
            key={issue.id}
            onClick={() => setSelectedIssue(issue.id)}
            className={`flex flex-col items-center justify-center gap-3 p-6 rounded-xl border-2 transition-all duration-200 ${
              selectedIssue === issue.id
                ? 'border-teal-600 bg-teal-50 text-teal-700 shadow-md scale-[1.02]'
                : 'border-slate-200 bg-white text-slate-600 hover:border-teal-300 hover:bg-slate-50'
            }`}
          >
            <svg 
              className={`w-8 h-8 ${selectedIssue === issue.id ? 'text-teal-600' : 'text-slate-400'}`} 
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={issue.icon} />
            </svg>
            <span className="text-sm font-semibold">{issue.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}