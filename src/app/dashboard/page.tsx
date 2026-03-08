"use client";

import React, { useState, useEffect } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { AnimatedPanel } from '@/components/ui/AnimatedPanel';
import { DeckMap } from '@/components/map/DeckMap';
import {
  generateMockFloodData,
  combineEnvironmentalRisk,
  generateAIRecommendations
} from '@/lib/mockData';
import {
  fetchRealAQIData,
  fetchRealWeatherData,
  AQIData,
  WeatherData
} from '@/lib/api';
import { initEarthEngine, getFloodMapTileUrl } from '@/lib/earthengine';
import { Waves, Droplet, Wind, AlertTriangle, Cpu, Satellite, RefreshCw } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const [rainfall, setRainfall] = useState(80); // mm
  const [activeLayer, setActiveLayer] = useState<'flood' | 'aqi' | 'both'>('both');
  const [aqiData, setAqiData] = useState<AQIData | null>(null);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [eeTileUrl, setEeTileUrl] = useState<string | null>(null);
  const [showSatellite, setShowSatellite] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [eeAuthError, setEeAuthError] = useState<string | null>(null);

  useEffect(() => {
    setActiveLayer('both'); // Fix default state
    const loadRealData = async () => {
      setIsLoading(true);
      const [aqi, weather] = await Promise.all([
        fetchRealAQIData(),
        fetchRealWeatherData()
      ]);
      setAqiData(aqi);
      setWeatherData(weather);
      setRainfall(weather.rainfallMm || Math.round(Math.random() * 50 + 20)); // Use real rain or plausible baseline
      setIsLoading(false);

      // Attempt EE Auth asynchronously so it doesn't block the rest of the board if popup is required
      try {
        const authenticated = await initEarthEngine();
        if (authenticated) {
          const url = await getFloodMapTileUrl();
          setEeTileUrl(url);
          console.log("Earth Engine Authenticated & Tile URL generated!");
        }
      } catch (e: any) {
        console.warn("Earth Engine Auth failed:", e);
        setEeAuthError(e.message || "Failed to load Earth Engine. Please authorize popup.");
      }
    };
    loadRealData();
  }, []);

  const floodData = generateMockFloodData(rainfall);
  
  // Wait for data to load
  if (!aqiData || !weatherData) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-[#0B1220]">
        <div className="flex flex-col items-center gap-4 text-[#1DA1F2]">
          <RefreshCw className="animate-spin" size={32} />
          <p className="font-mono text-sm">INITIALIZING SYSTEM UPLINK...</p>
        </div>
      </div>
    );
  }

  const riskScore = combineEnvironmentalRisk(floodData.probability, aqiData.current);
  const aiRecs = generateAIRecommendations(riskScore);

  // Mock historic data for charts
  const historyData = Array.from({ length: 7 }).map((_, i) => ({
    day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
    risk: Math.max(10, Math.min(100, riskScore - 30 + Math.random() * 40)),
  }));

  return (
    <div className="h-full p-4 lg:p-6 flex flex-col lg:flex-row gap-6 overflow-y-auto lg:overflow-hidden">
      
      {/* Middle Column: Map & Controls */}
      <div className="flex-1 flex flex-col gap-6 order-1 lg:order-2 h-full min-h-[500px]">
        {/* Top bar controls */}
        <AnimatedPanel direction="down" delay={0.1} className="h-auto">
          <GlassCard className="py-4 px-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-col gap-2">
               <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#1DA1F2] to-white">City Operations Map</h2>
               <div className="flex gap-2">
                 <button 
                  onClick={() => setActiveLayer('flood')}
                  className={`px-3 py-1 rounded text-xs font-semibold border ${activeLayer === 'flood' ? 'bg-[#1DA1F2]/20 border-[#1DA1F2] text-[#1DA1F2]' : 'border-white/10 text-gray-400 hover:text-white'}`}
                 >Floods</button>
                 <button 
                  onClick={() => setActiveLayer('aqi')}
                  className={`px-3 py-1 rounded text-xs font-semibold border ${activeLayer === 'aqi' ? 'bg-[#A855F7]/20 border-[#A855F7] text-[#A855F7]' : 'border-white/10 text-gray-400 hover:text-white'}`}
                 >AQI</button>
                 <button 
                  onClick={() => setActiveLayer('both')}
                  className={`px-3 py-1 rounded text-xs font-semibold border ${activeLayer === 'both' ? 'bg-white/20 border-white text-white' : 'border-white/10 text-gray-400 hover:text-white'}`}
                 >Both</button>
                 
                 <div className="w-px h-6 bg-white/20 mx-2"></div>
                 
                 <button 
                  onClick={() => {
                    if (eeTileUrl) setShowSatellite(!showSatellite);
                    else if (eeAuthError) alert("Earth Engine Error: " + eeAuthError);
                  }}
                  className={`px-3 py-1 rounded text-xs font-semibold border flex items-center gap-2 transition-all ${showSatellite ? 'bg-[#10B981]/20 border-[#10B981] text-[#10B981]' : eeTileUrl ? 'border-[#10B981]/50 text-[#10B981] hover:bg-[#10B981]/10' : 'border-red-500/50 text-red-400 opacity-50 cursor-not-allowed'}`}
                  title={eeTileUrl ? "Toggle Sentinel-2 Satellite Layer" : eeAuthError || "Waiting for Earth Engine auth..."}
                 >
                   <Satellite size={14} />
                   Sentinel-2 {showSatellite ? 'ON' : 'OFF'}
                 </button>
               </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-400">Simulation Input (Rainfall mm):</span>
              <input 
                type="range" 
                min="0" 
                max="250" 
                value={rainfall}
                onChange={(e) => setRainfall(Number(e.target.value))}
                className="w-32 accent-[#1DA1F2]"
              />
              <span className="text-white font-mono font-bold w-12">{rainfall}</span>
            </div>
          </GlassCard>
        </AnimatedPanel>

        {/* The Map */}
        <AnimatedPanel direction="none" delay={0.2} className="flex-1 rounded-2xl overflow-hidden min-h-[400px]">
          <DeckMap rainfall={rainfall} activeLayer={activeLayer} eeTileUrl={showSatellite ? eeTileUrl : null} />
        </AnimatedPanel>
      </div>

      {/* Right/Left columns wrapping combined */}
      <div className="w-full lg:w-[400px] flex flex-col gap-6 order-2 lg:order-3 h-full overflow-y-auto pr-2 custom-scrollbar">
         
         {/* Flood Prediction Module */}
         <AnimatedPanel direction="left" delay={0.3}>
           <GlassCard glow={floodData.probability > 70}>
             <div className="flex items-center gap-3 mb-4 text-[#1DA1F2]">
               <Waves size={24} />
               <h3 className="font-bold text-lg">Flood Prediction</h3>
             </div>
             <div className="grid grid-cols-2 gap-4 mb-4">
               <div>
                 <p className="text-xs text-gray-400 mb-1">Probability</p>
                 <div className="text-3xl font-black text-white">{floodData.probability}%</div>
               </div>
               <div>
                 <p className="text-xs text-gray-400 mb-1">Affected Wards</p>
                 <div className="text-3xl font-black text-white">{floodData.affectedWards}</div>
               </div>
             </div>
             
             <div className="space-y-3 mt-4 pt-4 border-t border-white/5">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400">Max Water Depth</span>
                  <span className="font-mono text-white">{floodData.waterDepthCm} cm</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400">Drainage Blockage Risk</span>
                  <span className={`font-mono ${floodData.drainageBlockageRisk > 75 ? 'text-[#FF8C42]' : 'text-[#10B981]'}`}>
                    {floodData.drainageBlockageRisk}%
                  </span>
                </div>
             </div>
           </GlassCard>
         </AnimatedPanel>

         {/* AQI Dashboard */}
         <AnimatedPanel direction="left" delay={0.4}>
           <GlassCard>
             <div className="flex items-center gap-3 mb-4 text-[#A855F7]">
               <Wind size={24} />
               <h3 className="font-bold text-lg">Hyper-Local AQI</h3>
             </div>
             <div className="flex items-end gap-3 mb-6">
                <div className="text-5xl font-black text-white text-glow">{aqiData.current}</div>
                <div className="text-sm font-semibold text-[#A855F7] mb-1">AQI {aqiData.trend.toUpperCase()}</div>
             </div>
             <div className="space-y-2">
               <p className="text-xs text-gray-400 uppercase tracking-widest mb-2">Sources Detection</p>
               {aqiData.sources.map((src, i) => (
                 <div key={i} className="flex justify-between items-center text-sm">
                   <span className="text-gray-300">{src.name}</span>
                   <div className="flex items-center gap-2">
                     <div className="w-16 h-1.5 bg-[#111A2E] rounded-full overflow-hidden">
                       <div className="h-full bg-[#A855F7]" style={{ width: `${src.percentage}%` }}></div>
                     </div>
                     <span className="font-mono text-xs w-8 text-right">{src.percentage}%</span>
                   </div>
                 </div>
               ))}
             </div>
           </GlassCard>
         </AnimatedPanel>

         {/* Environmental Risk Engine */}
         <AnimatedPanel direction="left" delay={0.5}>
           <GlassCard className="border-t-4 border-t-[#FF8C42]">
             <div className="flex items-center justify-between mb-4 text-[#FF8C42]">
               <div className="flex items-center gap-2">
                 <AlertTriangle size={20} />
                 <h3 className="font-bold">Combined Env. Risk</h3>
               </div>
               <div className="text-3xl font-black text-white">{riskScore}</div>
             </div>
             <div className="h-32 mt-4 ml--4">
               <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={historyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2a3f5f" vertical={false} />
                    <XAxis dataKey="day" stroke="#9ca3af" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#9ca3af" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#111A2E', borderColor: '#2a3f5f', borderRadius: '8px' }}
                      itemStyle={{ color: '#FF8C42' }}
                    />
                    <Line type="monotone" dataKey="risk" stroke="#FF8C42" strokeWidth={3} dot={{ fill: '#FF8C42', strokeWidth: 2 }} />
                  </LineChart>
               </ResponsiveContainer>
             </div>
           </GlassCard>
         </AnimatedPanel>

         {/* AI Decision Support */}
         <AnimatedPanel direction="left" delay={0.6}>
           <GlassCard className="bg-gradient-to-br from-[#111A2E] to-[#0B1220]">
             <div className="flex items-center gap-3 mb-4 text-white">
               <Cpu size={20} className="text-[#10B981]" />
               <h3 className="font-bold">AI Decision Support</h3>
             </div>
             <div className="space-y-3">
               {aiRecs.map((rec, i) => {
                 const isCrit = rec.startsWith('CRITICAL');
                 const isAlert = rec.startsWith('ALERT') || rec.startsWith('WARNING');
                 return (
                   <div key={i} className={`p-3 rounded-lg text-sm border-l-2 ${isCrit ? 'bg-[#FF8C42]/10 border-l-[#FF8C42] text-[#FF8C42]' : isAlert ? 'bg-[#A855F7]/10 border-l-[#A855F7] text-[#A855F7]' : 'bg-white/5 border-l-[#10B981] text-gray-300'}`}>
                     {rec}
                   </div>
                 );
               })}
             </div>
           </GlassCard>
         </AnimatedPanel>

      </div>
    </div>
  );
}
