import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    'react-map-gl',
    'mapbox-gl',
    '@deck.gl/core',
    '@deck.gl/react',
    '@deck.gl/layers',
    '@deck.gl/aggregation-layers'
  ],
};

export default nextConfig;
