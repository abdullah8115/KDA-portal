import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import PortalShell from './PortalShell'; // Your complaint portal
import LandingPage from './LandingPage'; // We will create this next
import ProjectsPage from './ProjectsPage'; // We will create this next

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 font-sans antialiased flex flex-col">
        <Navbar />
        
        {/* Main Content Area */}
        <div className="flex-grow flex flex-col">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/report" element={<div className="py-12 px-4 flex items-center justify-center"><PortalShell /></div>} />
            <Route path="/projects" element={<ProjectsPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;