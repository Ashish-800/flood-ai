"use client";

import React, { useState } from 'react';
import { ShieldAlert, Activity, Satellite, Wind, Waves, Map, Settings, Menu, X } from 'lucide-react';
import Link from 'next/link';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { name: 'Overview', icon: <Activity size={20} />, path: '/dashboard' },
    { name: 'Flood Prediction', icon: <Waves size={20} />, path: '/dashboard' },
    { name: 'Hydrology Sim', icon: <ShieldAlert size={20} />, path: '/dashboard' },
    { name: 'Satellite Intel', icon: <Satellite size={20} />, path: '/dashboard' },
    { name: 'AQI Intelligence', icon: <Wind size={20} />, path: '/dashboard' },
    { name: 'City Map', icon: <Map size={20} />, path: '/dashboard' },
  ];

  return (
    <div className="flex h-screen w-full bg-[#0B1220] text-gray-100 overflow-hidden font-sans">
      
      {/* Mobile Sidebar Toggle */}
      <button 
        className="lg:hidden absolute top-4 left-4 z-50 p-2 glass-panel rounded-lg"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-40 w-64 glass-panel border-r border-[#111A2E]/50 
        transform transition-transform duration-300 ease-in-out flex flex-col
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 border-b border-[#111A2E]/50">
          <Link href="/" className="flex items-center gap-2">
             <div className="w-8 h-8 rounded bg-[#1DA1F2]/20 border border-[#1DA1F2]/50 flex items-center justify-center text-[#1DA1F2]">
               <ShieldAlert size={18} />
             </div>
             <span className="font-black text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-[#1DA1F2]">
               FloodGuard AI
             </span>
          </Link>
          <div className="mt-2 text-xs text-gray-500 font-mono tracking-widest pl-10">CMD CENTER V1.0</div>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
          {navItems.map((item, i) => (
            <button key={i} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-[#111A2E]/80 transition-all border border-transparent hover:border-[#1DA1F2]/20 hover:shadow-[0_0_15px_rgba(29,161,242,0.1)]">
              {item.icon}
              <span className="font-medium">{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-[#111A2E]/50">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#111A2E]/50 border border-white/5">
             <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></div>
             <div className="text-xs text-gray-400">
               <div className="font-semibold text-white">System Active</div>
               <div>Latency: 12ms</div>
             </div>
          </div>
          <button className="w-full flex items-center gap-3 px-4 py-3 mt-2 rounded-lg text-sm text-gray-500 hover:text-white transition-colors">
            <Settings size={20} />
            <span className="font-medium">Settings</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 relative flex flex-col h-full overflow-hidden">
        {children}
      </main>
    </div>
  );
}
