export const generateMockFloodData = (rainfallMm: number) => {
  const baseRisk = rainfallMm / 200; // 200mm is max scale
  const safeData = () => Math.min(100, Math.max(0, Math.round(baseRisk * 100 + (Math.random() * 20 - 10))));
  
  return {
    probability: safeData(),
    affectedWards: Math.ceil(rainfallMm / 15),
    waterDepthCm: Math.round((rainfallMm * 1.5) + (Math.random() * 10)),
    drainageBlockageRisk: safeData(),
    evacuationRequired: rainfallMm > 150
  };
};

export const generateMockAQIData = () => {
  const baseAQI = 200 + Math.random() * 150;
  return {
    current: Math.round(baseAQI),
    trend: Math.random() > 0.5 ? 'rising' : 'falling',
    primaryPollutant: 'PM2.5',
    sources: [
      { name: 'Vehicular Emissions', percentage: 45 },
      { name: 'Industrial', percentage: 25 },
      { name: 'Construction', percentage: 20 },
      { name: 'Waste Burning', percentage: 10 },
    ]
  };
};

export const combineEnvironmentalRisk = (floodRisk: number, aqi: number) => {
  const normalizedAqi = Math.min(100, aqi / 5);
  return Math.round((floodRisk * 0.6) + (normalizedAqi * 0.4));
};

export const generateAIRecommendations = (riskScore: number): string[] => {
  const recs = [];
  if (riskScore > 80) {
    recs.push("CRITICAL: Deploy high-capacity water pumps to low-lying intersections.");
    recs.push("ALERT: Activate emergency response teams in North West zones.");
  }
  if (riskScore > 60) {
    recs.push("WARNING: Restrict construction activities to lower dust levels.");
    recs.push("ACTION: Enforce traffic diversions away from predicted flood corridors.");
  }
  recs.push("ROUTINE: Schedule automated clearance of primary drainage network.");
  return recs;
};
