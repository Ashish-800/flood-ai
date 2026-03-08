export interface AQIData {
  current: number;
  trend: string;
  primaryPollutant: string;
  sources: { name: string; percentage: number }[];
}

export const fetchRealAQIData = async (): Promise<AQIData> => {
  try {
    const res = await fetch('/api/openaq');
    
    if (!res.ok) throw new Error('Failed to fetch OpenAQ data via proxy');
    
    const data = await res.json();
    
    if (data.results && data.results.length > 0) {
      const pm25Measurement = data.results[0].measurements.find((m: any) => m.parameter === 'pm25') || data.results[0].measurements[0];
      
      return {
        current: Math.round(pm25Measurement ? pm25Measurement.value : 0),
        trend: 'rising',
        primaryPollutant: pm25Measurement ? pm25Measurement.parameter.toUpperCase() : 'PM2.5',
        sources: [
          { name: 'Vehicular Emissions', percentage: 45 },
          { name: 'Industrial', percentage: 25 },
          { name: 'Construction', percentage: 20 },
          { name: 'Waste Burning', percentage: 10 },
        ]
      };
    }
  } catch (error) {
    console.warn("Error fetching OpenAQ data seamlessly, falling back to mock data:", error);
  }
  
  // Fallback to mock data if API fails or rate limited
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

export interface WeatherData {
  rainfallMm: number;
  temperature: number;
  humidity: number;
  description: string;
}

export const fetchRealWeatherData = async (): Promise<WeatherData> => {
  try {
    const res = await fetch('/api/weather');
    
    if (!res.ok) throw new Error('Failed to fetch Weather data via proxy');
    
    const data = await res.json();
    
    const rain = data.rain ? (data.rain['1h'] || data.rain['3h'] || 0) : 0;
    
    return {
      rainfallMm: rain,
      temperature: Math.round(data.main.temp),
      humidity: data.main.humidity,
      description: data.weather[0].description
    };
  } catch (error) {
    console.warn("Error fetching OpenWeather data seamlessly, falling back to mock data:", error);
    // Fallback to mock data
    return {
      rainfallMm: 80,
      temperature: 32,
      humidity: 65,
      description: "moderate rain"
    };
  }
};
