import React from 'react';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for Leaflet icons in React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function Step1Location() {
  const position = [24.8607, 67.0011]; // Karachi central

  return (
    <div className="w-full flex flex-col gap-5 text-left animate-in fade-in duration-700">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Set incident location</h2>
        <p className="text-slate-500 text-sm">Drag or zoom to pinpoint the issue area.</p>
      </div>

      {/* Search Input */}
      <div className="flex w-full items-center rounded-xl h-12 bg-white border border-slate-200 focus-within:ring-2 focus-within:ring-teal-500/20 focus-within:border-teal-500 transition-all shadow-sm px-4">
        <svg className="w-5 h-5 text-slate-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        <input className="flex-1 bg-transparent outline-none text-sm" placeholder="Search (e.g. Clifton, Karachi)" type="text" />
      </div>

      {/* THE MAP CONTAINER */}
      <div className="relative w-full h-72 rounded-xl overflow-hidden border border-slate-200 shadow-inner z-0">
        <MapContainer center={position} zoom={13} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={position} />
        </MapContainer>
      </div>

      <button className="flex items-center justify-center gap-3 w-full h-12 rounded-xl border-2 border-teal-100 text-teal-700 font-semibold hover:bg-teal-50 transition-all">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v2m0 10v2m7-7h-2M7 12H5" /></svg>
        <span className="text-sm">Use Current Location</span>
      </button>
    </div>
  );
}