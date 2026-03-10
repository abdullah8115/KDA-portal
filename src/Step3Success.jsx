import React from 'react';

export default function Step3Success() {
  return (
    <div className="w-full flex flex-col items-center text-center gap-6 animate-in fade-in zoom-in duration-500">
      {/* Success Icon */}
      <div className="w-20 h-20 bg-teal-50 rounded-full flex items-center justify-center border-4 border-teal-100 shadow-sm">
        <svg className="w-10 h-10 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-slate-900">Report Ready to Submit</h2>
        <p className="text-slate-500 text-sm max-w-xs mx-auto">
          Please review your details. Once submitted, a KDA officer will be assigned to your case.
        </p>
      </div>

      {/* The "Ticket" Card */}
      <div className="w-full bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-6 relative overflow-hidden">
        {/* Decorative Ticket "Cuts" */}
        <div className="absolute top-1/2 -left-3 w-6 h-6 bg-white border-2 border-slate-200 rounded-full -translate-y-1/2"></div>
        <div className="absolute top-1/2 -right-3 w-6 h-6 bg-white border-2 border-slate-200 rounded-full -translate-y-1/2"></div>

        <div className="flex justify-between items-start border-b border-slate-200 pb-4 mb-4">
          <div className="text-left">
            <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Reference Number</p>
            <p className="text-lg font-mono font-bold text-teal-700">KDA-2026-8942</p>
          </div>
          <div className="text-right">
             <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Status</p>
             <span className="text-[10px] bg-teal-100 text-teal-700 px-2 py-1 rounded-full font-bold">READY</span>
          </div>
        </div>

        <div className="space-y-3 text-left">
          <div className="flex justify-between">
            <span className="text-sm text-slate-500">Priority Level:</span>
            <span className="text-sm font-semibold text-slate-900">Standard</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-slate-500">Department:</span>
            <span className="text-sm font-semibold text-slate-900">Infrastructure (KDA)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-slate-500">Estimated Response:</span>
            <span className="text-sm font-semibold text-slate-900">48 Hours</span>
          </div>
        </div>
      </div>

      <p className="text-[11px] text-slate-400 italic">
        By clicking submit, you verify the location and issue are accurate.
      </p>
    </div>
  );
}