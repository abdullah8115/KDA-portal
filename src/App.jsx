import React from 'react';
import Navbar from './Navbar';
import PortalShell from './PortalShell';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased">
      <Navbar />
      <div className="py-12 px-4 flex items-center justify-center">
        <PortalShell />
      </div>
    </div>
  );
}

export default App;