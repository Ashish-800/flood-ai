"use client";

import React, { useState } from 'react';
import DeckGL from '@deck.gl/react';
import { ScatterplotLayer, GeoJsonLayer, BitmapLayer } from '@deck.gl/layers';
import { HeatmapLayer } from '@deck.gl/aggregation-layers';
import { TileLayer } from '@deck.gl/geo-layers';
import Map from 'react-map-gl/mapbox';

const INITIAL_VIEW_STATE = {
  longitude: 77.2090,
  latitude: 28.6139,
  zoom: 11,
  pitch: 45,
  bearing: 0
};

// Generate some fake points for Delhi
const generatePoints = (count: number, centerBox: number) => {
  return Array.from({ length: count }).map(() => ({
    position: [
      77.2090 + (Math.random() - 0.5) * centerBox,
      28.6139 + (Math.random() - 0.5) * centerBox
    ],
    weight: Math.random() * 10
  }));
};

const floodPoints = generatePoints(500, 0.3);
const aqiPoints = generatePoints(200, 0.4);

interface DeckMapProps {
  rainfall: number;
  activeLayer: 'flood' | 'aqi' | 'both';
  eeTileUrl?: string | null;
}

export function DeckMap({ rainfall, activeLayer, eeTileUrl }: DeckMapProps) {
  const [viewState, setViewState] = useState(INITIAL_VIEW_STATE);

  const floodRadius = Math.max(10, rainfall * 5);

  const layers = [
    eeTileUrl ? new TileLayer({
      id: 'earth-engine-layer',
      data: [eeTileUrl],
      minZoom: 0,
      maxZoom: 19,
      tileSize: 256,
      renderSubLayers: props => {
        const {
          bbox: { west, south, east, north }
        } = props.tile;

        return new BitmapLayer(props, {
          data: undefined,
          image: props.data,
          bounds: [west, south, east, north] as [number, number, number, number]
        });
      }
    }) : false,
    (activeLayer === 'both' || activeLayer === 'flood') ? new ScatterplotLayer({
      id: 'flood-risk-layer',
      data: floodPoints,
      pickable: true,
      opacity: 0.6,
      stroked: false,
      filled: true,
      radiusScale: 6,
      radiusMinPixels: 2,
      radiusMaxPixels: 100,
      lineWidthMinPixels: 1,
      getPosition: d => d.position,
      getRadius: floodRadius,
      getFillColor: d => [29, 161, 242, 200], // Flood blue
      updateTriggers: {
        getRadius: [rainfall]
      }
    }) : false,
    (activeLayer === 'both' || activeLayer === 'aqi') && new HeatmapLayer({
      id: 'aqi-heatmap',
      data: aqiPoints,
      getPosition: d => d.position,
      getWeight: d => d.weight,
      radiusPixels: 60,
      colorRange: [
        [168, 85, 247, 50],
        [168, 85, 247, 100],
        [168, 85, 247, 150],
        [255, 140, 66, 200],
        [255, 140, 66, 250],
      ]
    })
  ].filter(Boolean);

  return (
    <div className="relative w-full h-full bg-[#0B1220] rounded-2xl overflow-hidden border border-[#111A2E]/50 shadow-2xl">
      <DeckGL
        initialViewState={INITIAL_VIEW_STATE}
        controller={true}
        layers={layers}
      >
        <Map
          style={{ width: '100%', height: '100%' }}
          mapStyle="mapbox://styles/mapbox/dark-v11"
          mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
        />
      </DeckGL>
      
      {/* Overlay to fade edges */}
      <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/5 rounded-2xl"></div>
      
      {/* Map Control UI elements mock */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-2">
        <div className="glass-panel p-2 rounded-lg flex flex-col gap-2 pointer-events-auto">
          <button className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/10 rounded">+</button>
          <button className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/10 rounded">-</button>
        </div>
      </div>
    </div>
  );
}
