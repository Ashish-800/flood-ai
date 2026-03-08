"use client";

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Earth3D } from '@/components/earth/Earth3D';
import { AnimatedPanel } from '@/components/ui/AnimatedPanel';
import { ShieldAlert, Satellite, Waves, Wind, Activity, ArrowRight, ActivitySquare } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="relative w-full bg-[#0B1220] text-white overflow-hidden">
      {/* 3D Background - Fixed position spanning the whole page */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-60">
        <Suspense fallback={null}>
          <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
            <Earth3D />
          </Canvas>
        </Suspense>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 w-full">
        {/* HERO SECTION */}
        <section className="min-h-screen flex flex-col items-center justify-center pt-20 pb-10 px-6 text-center">
          <AnimatedPanel direction="down" delay={0.2} className="max-w-4xl mx-auto flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel glow-border mb-8">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
              <span className="text-sm font-medium text-[#10B981] uppercase tracking-wider">System Online</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-[#1DA1F2] tracking-tighter mb-6 text-glow">
              FloodGuard AI
            </h1>
            
            <p className="text-xl md:text-3xl text-gray-300 font-light max-w-2xl mb-12">
              Satellite-Powered Urban <span className="text-[#1DA1F2] font-semibold">Flood Intelligence</span> & <span className="text-[#A855F7] font-semibold">Pollution Monitoring</span>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6">
              <Link href="/dashboard" className="group relative inline-flex items-center justify-center px-8 py-4 font-semibold text-white transition-all duration-200 bg-[#1DA1F2] border border-transparent rounded-lg hover:bg-blue-600 hover:shadow-[0_0_20px_rgba(29,161,242,0.4)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1DA1F2]">
                Launch Dashboard
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <button 
                onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
                className="inline-flex items-center justify-center px-8 py-4 font-semibold text-white transition-all duration-200 bg-transparent border border-white/20 rounded-lg glass-panel hover:bg-white/5 focus:outline-none"
              >
                Explore Simulation
              </button>
            </div>
          </AnimatedPanel>
        </section>

        {/* SECTION 1: Urban Flooding Problem */}
        <section className="min-h-screen py-24 px-6 flex items-center bg-gradient-to-b from-transparent to-[#0B1220]/80">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedPanel direction="right" className="space-y-8">
              <div className="w-16 h-16 rounded-xl bg-[#FF8C42]/20 flex items-center justify-center border border-[#FF8C42]/30 text-[#FF8C42]">
                <ShieldAlert size={32} />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold">The Threat:<br/>Urban Flooding</h2>
              <p className="text-lg text-gray-400">
                Rapid urbanization and unpredictable climate patterns have made urban flooding a critical threat to municipal infrastructure. Without proactive intelligence, cities react rather than protect.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="glass-panel p-6 rounded-xl border-l-2 border-l-[#FF8C42]">
                  <p className="text-3xl font-bold text-white mb-1">High</p>
                  <p className="text-sm text-gray-400">Urban Flooding Risk</p>
                </div>
                <div className="glass-panel p-6 rounded-xl border-l-2 border-l-[#1DA1F2]">
                  <p className="text-3xl font-bold text-white mb-1">Severe</p>
                  <p className="text-sm text-gray-400">Drainage Blockage</p>
                </div>
              </div>
            </AnimatedPanel>
            
            <AnimatedPanel direction="left" delay={0.2} className="relative h-[400px] w-full glass-panel rounded-2xl overflow-hidden flex items-center justify-center border-[#FF8C42]/20">
              {/* Simulation Placeholder Visual */}
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542385151-efd9ed99f7d3')] bg-cover bg-center opacity-30 mix-blend-overlay"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220] via-transparent to-transparent"></div>
              
              {/* Animated rain overlay using simple CSS */}
              <div className="absolute inset-0 opacity-40 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjIwIj48cmVjdCB3aWR0aD0iMSIgaGVpZ2h0PSIyMCIgZmlsbD0iIzFkYTFmMiIgb3BhY2l0eT0iMC41Ii8+PC9zdmc+')] animate-[rain_1s_linear_infinite]"></div>
              
              <div className="relative z-10 text-center">
                <p className="text-[#FF8C42] font-mono mb-2">SIMULATION // CRITICAL</p>
                <h3 className="text-2xl font-semibold">Water Accumulation Predicted</h3>
              </div>
            </AnimatedPanel>
          </div>
        </section>

        {/* SECTION 2: Satellite Detection */}
        <section className="min-h-screen py-24 px-6 flex items-center">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center flex-row-reverse">
            <AnimatedPanel direction="left" className="space-y-8 lg:order-2">
              <div className="w-16 h-16 rounded-xl bg-[#10B981]/20 flex items-center justify-center border border-[#10B981]/30 text-[#10B981]">
                <Satellite size={32} />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold">Satellite Detection AI</h2>
              <p className="text-lg text-gray-400">
                FloodGuard AI ingests real-time synthetic aperture radar (SAR) and optical satellite imagery. Our computer vision models detect water spread across the city grid instantly.
              </p>
            </AnimatedPanel>
            
            <AnimatedPanel direction="right" delay={0.2} className="relative h-[400px] w-full glass-panel rounded-2xl overflow-hidden border-[#10B981]/20 lg:order-1">
              {/* Map UI mockup */}
              <div className="absolute inset-0 bg-[#0B1220] flex items-center justify-center">
                {/* Simulated radar sweep */}
                <div className="absolute w-[200%] h-[200%] animate-[spin_4s_linear_infinite] rounded-full border border-[#10B981]/10 bg-[conic-gradient(from_0deg,transparent_0deg,rgba(16,185,129,0.1)_90deg,transparent_90deg)]"></div>
                
                {/* Detected bounds */}
                <div className="absolute top-[30%] left-[20%] w-32 h-24 border-2 border-[#10B981] bg-[#10B981]/20 rounded-md">
                   <div className="absolute -top-6 left-0 text-[#10B981] text-xs font-mono bg-[#10B981]/20 px-2 py-1">WATER DETECTED: 98%</div>
                </div>
              </div>
            </AnimatedPanel>
          </div>
        </section>

        {/* SECTION 3: Hydrology Simulation */}
        <section className="min-h-screen py-24 px-6 flex items-center bg-gradient-to-b from-transparent to-[#1DA1F2]/5">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedPanel direction="right" className="space-y-8">
              <div className="w-16 h-16 rounded-xl bg-[#1DA1F2]/20 flex items-center justify-center border border-[#1DA1F2]/30 text-[#1DA1F2]">
                <Waves size={32} />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold">Hydrology Engine</h2>
              <p className="text-lg text-gray-400">
                Predict exactly where water will flow. We simulate rainfall input against high-resolution terrain elevation models and mapped municipal drainage networks.
              </p>
            </AnimatedPanel>
            
            <AnimatedPanel direction="left" delay={0.2} className="relative h-[400px] w-full glass-panel rounded-2xl overflow-hidden border-[#1DA1F2]/20">
               <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
                  <div className="text-[#1DA1F2] text-sm font-mono text-center">SIMULATING 120mm RAINFALL...</div>
                  {/* Flow visualization abstract */}
                  <div className="w-3/4 h-2 bg-[#111A2E] rounded-full overflow-hidden">
                    <div className="h-full bg-[#1DA1F2] w-1/2 rounded-full relative shadow-[0_0_10px_#1DA1F2]"></div>
                  </div>
                  <div className="w-1/2 h-2 bg-[#111A2E] rounded-full overflow-hidden mt-4">
                    <div className="h-full bg-[#1DA1F2] w-3/4 rounded-full relative shadow-[0_0_10px_#1DA1F2] ml-auto"></div>
                  </div>
               </div>
            </AnimatedPanel>
          </div>
        </section>

        {/* SECTION 4: Pollution Intelligence */}
        <section className="min-h-screen py-24 px-6 flex items-center">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center flex-row-reverse">
            <AnimatedPanel direction="left" className="space-y-8 lg:order-2">
              <div className="w-16 h-16 rounded-xl bg-[#A855F7]/20 flex items-center justify-center border border-[#A855F7]/30 text-[#A855F7]">
                <Wind size={32} />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold">Hyper-Local AQI</h2>
              <p className="text-lg text-gray-400">
                Monitor and predict pollution spread. Heatmaps update continuously to isolate pollution sources and forecast trends based on wind and atmospheric data.
              </p>
            </AnimatedPanel>
            
            <AnimatedPanel direction="right" delay={0.2} className="relative h-[400px] w-full glass-panel rounded-2xl overflow-hidden border-[#A855F7]/20 lg:order-1 flex items-center justify-center">
              {/* Heatmap rings mock */}
              <div className="relative w-64 h-64">
                 <div className="absolute inset-0 bg-[#A855F7]/10 rounded-full blur-3xl animate-pulse"></div>
                 <div className="absolute inset-[15%] bg-[#A855F7]/20 rounded-full blur-2xl animate-pulse" style={{animationDelay: '0.5s'}}></div>
                 <div className="absolute inset-[30%] bg-[#A855F7]/40 rounded-full blur-xl animate-pulse" style={{animationDelay: '1s'}}></div>
                 <div className="absolute inset-0 flex items-center justify-center font-mono text-white text-3xl font-bold text-glow">
                   AQI 482
                 </div>
              </div>
              <div className="absolute bottom-6 left-6 font-mono text-sm text-[#A855F7]">STATUS: SEVERE RISK</div>
            </AnimatedPanel>
          </div>
        </section>

        {/* SECTION 5: Environmental Risk Fusion */}
        <section className="min-h-screen py-24 px-6 flex flex-col items-center justify-center text-center bg-gradient-to-t from-[#111A2E] to-transparent">
          <AnimatedPanel direction="up" className="max-w-4xl mx-auto space-y-10">
            <div className="w-20 h-20 mx-auto rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 text-white shadow-[0_0_30px_rgba(255,255,255,0.1)]">
              <ActivitySquare size={40} />
            </div>
            <h2 className="text-5xl md:text-6xl font-black">Environmental Risk Index</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              We fuse flood and pollution data into a single unified risk score, empowering city administrators to make instant, life-saving decisions.
            </p>
            
            <div className="mx-auto w-48 h-48 rounded-full border-4 border-[#FF8C42] flex items-center justify-center relative bg-[#FF8C42]/10 shadow-[0_0_50px_rgba(255,140,66,0.3)]">
               <div className="text-center">
                 <div className="text-5xl font-black text-white text-glow mb-1">92<span className="text-xl text-gray-400">/100</span></div>
                 <div className="text-sm font-bold text-[#FF8C42] uppercase tracking-widest text-glow">Critical</div>
               </div>
            </div>

            <div className="pt-12 pb-6">
              <Link href="/dashboard" className="group relative inline-flex items-center justify-center px-10 py-5 font-bold text-white transition-all duration-200 bg-[#0B1220] border-2 border-[#1DA1F2] rounded-xl hover:bg-[#1DA1F2]/10 focus:outline-none overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1DA1F2]/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
                <span className="relative flex items-center gap-3">
                  <Activity size={24} />
                  ENTER COMMAND CENTER
                </span>
              </Link>
            </div>
          </AnimatedPanel>
        </section>
      </div>
      
      {/* Add keyframe for simple rain effect inline */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes rain {
          from { background-position: 0 0; }
          to { background-position: 0 20px; }
        }
      `}} />
    </main>
  );
}
