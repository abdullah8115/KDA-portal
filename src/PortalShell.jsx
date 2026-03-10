import React, { useState } from 'react';
import Step1Location from './Step1Location';
import Step2Issue from './Step2Issue';
import Step3Success from './Step3Success';

export default function PortalShell() {
  const [currentStep, setCurrentStep] = useState(1);

  const nextStep = () => { if (currentStep < 3) setCurrentStep(currentStep + 1); };
  const prevStep = () => { if (currentStep > 1) setCurrentStep(currentStep - 1); };

  return (
    <main className="w-full max-w-2xl bg-white rounded-xl shadow-xl shadow-slate-200/60 overflow-hidden border border-gray-100 mx-auto mt-10">
      {/* Stepper Header */}
      <header className="pt-8 pb-6 px-8 border-b border-gray-100">
        <nav aria-label="Progress">
          <ol className="flex items-center justify-between w-full" role="list">
            <li className={`flex items-center ${currentStep >= 1 ? 'text-teal-600' : 'text-gray-400'}`}>
              <span className={`flex items-center justify-center w-8 h-8 rounded-full border-2 font-semibold text-sm ${currentStep >= 1 ? 'bg-teal-50 border-teal-600' : 'bg-white border-gray-200'}`}>1</span>
              <span className="ml-3 text-sm font-semibold hidden sm:block">Location</span>
            </li>
            <li className={`h-[2px] flex-1 mx-4 ${currentStep > 1 ? 'bg-teal-600' : 'bg-gray-200'}`}></li>
            <li className={`flex items-center ${currentStep >= 2 ? 'text-teal-600' : 'text-gray-400'}`}>
              <span className={`flex items-center justify-center w-8 h-8 rounded-full border-2 font-semibold text-sm ${currentStep >= 2 ? 'bg-teal-50 border-teal-600' : 'bg-white border-gray-200'}`}>2</span>
              <span className="ml-3 text-sm font-medium hidden sm:block">Issue</span>
            </li>
            <li className={`h-[2px] flex-1 mx-4 ${currentStep > 2 ? 'bg-teal-600' : 'bg-gray-200'}`}></li>
            <li className={`flex items-center ${currentStep === 3 ? 'text-teal-600' : 'text-gray-400'}`}>
              <span className={`flex items-center justify-center w-8 h-8 rounded-full border-2 font-semibold text-sm ${currentStep === 3 ? 'bg-teal-50 border-teal-600' : 'bg-white border-gray-200'}`}>3</span>
              <span className="ml-3 text-sm font-medium hidden sm:block">Review</span>
            </li>
          </ol>
        </nav>
      </header>

      {/* Form Body */}
      <section className="p-8 md:p-12 min-h-[480px] flex flex-col w-full">
        {currentStep === 1 && <Step1Location />}
        {currentStep === 2 && <Step2Issue />}
        {currentStep === 3 && <Step3Success />}
      </section>

      {/* Portal Footer */}
      <footer className="bg-gray-50 px-8 py-5 flex items-center justify-between border-t border-gray-100">
        <button 
          onClick={prevStep}
          disabled={currentStep === 1}
          className={`inline-flex items-center px-4 py-2 text-sm font-medium transition-colors ${currentStep === 1 ? 'text-gray-300' : 'text-gray-600 hover:text-gray-900'}`}
        >
          <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
          Back
        </button>

        <button 
          onClick={nextStep}
          className="inline-flex items-center px-6 py-2.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg shadow-sm transition-all"
        >
          {currentStep === 3 ? 'Confirm Submission' : 'Next Step'}
          <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
        </button>
      </footer>
    </main>
  );
}