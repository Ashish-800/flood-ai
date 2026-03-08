'use client';

// Dynamic import or require for Earth Engine on the client
// Earth Engine's browser library can be tricky with SSR.
let ee: any = null;
if (typeof window !== 'undefined') {
  ee = require('@google/earthengine');
}

export const initEarthEngine = async (): Promise<boolean> => {
  if (!ee) return false;

  const clientId = process.env.NEXT_PUBLIC_EE_CLIENT_ID;

  return new Promise((resolve, reject) => {
    // Attempt silent authentication first if they've already logged in
    ee.data.authenticateViaOauth(
      clientId, 
      () => {
        ee.initialize(null, null, () => resolve(true), (e: any) => reject(e));
      },
      (e: string) => {
        if (e.includes('popup')) {
          reject(new Error("Login popup required"));
        } else {
           reject(new Error(e));
        }
      },
      null, // extraScopes
      () => {
         // This is the fallback for when silent auth fails, we trigger a popup
         ee.data.authenticateViaPopup(
           () => {
             ee.initialize(null, null, () => resolve(true), (e: any) => reject(e));
           },
           (e: any) => reject(e)
         );
      }
    );
  });
};

export const getFloodMapTileUrl = (): Promise<string> => {
  return new Promise((resolve, reject) => {
    try {
      if (!ee) return reject("Earth Engine not loaded");

      // Load Sentinel-2 surface reflectance data
      const s2 = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED');

      // Define an area of interest around Delhi
      const aoi = ee.Geometry.Point([77.2090, 28.6139]).buffer(25000);

      // Filter for recent data (e.g., last 30 days) and low cloud cover
      const image = s2
        .filterBounds(aoi)
        .filterDate(ee.Date(Date.now() - 30 * 24 * 60 * 60 * 1000), ee.Date(Date.now()))
        .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 20))
        .median()
        .clip(aoi);

      // We calculate a pseudo-water index or just display it as natural color.
      // For simplicity, let's configure a natural color visualization:
      const visParams = {
        bands: ['B4', 'B3', 'B2'],
        min: 0,
        max: 3000,
        gamma: 1.4,
      };

      // Get the Map ID for the frontend layer
      image.getMap(visParams, (map: any) => {
        resolve(map.urlFormat);
      });
      
    } catch (e) {
      reject(e);
    }
  });
};
