# FloodGuard AI 🌊 🛰️

Predict. Prevent. Protect Cities.

FloodGuard AI is a **next-generation smart city environmental intelligence platform**. Built as a 3D interactive web application prototype for a government smart-city hackathon, this platform merges AI-driven flood prediction, hydrology water-flow simulation, satellite flood detection (Google Earth Engine), and hyper-local AQI monitoring into a single, enterprise-grade command center.

## 🚀 Key Features

- **Immersive 3D Web Experience:** Visually stunning, futuristic story-based homepage powered by React Three Fiber and Framer Motion. 
- **Smart City Command Center:** A dense interactive dashboard showcasing multiple environmental factors layered onto a unified interface.
- **Dynamic Risk Fusion Engine:** Combines simulated rainfall models and real-world pollution data into a singular "Environmental Risk Score."
- **AI Decision Support:** Generates tactical, actionable recommendations for city administrators based on the live data feeds.
- **Real-time API Integrations:** 
  - **OpenWeatherMap:** Live meteorological tracking for the city of Delhi.
  - **OpenAQ:** Hyper-local, real-time air quality index and pollution source measurements.
  - **Google Earth Engine (GEE):** On-the-fly rendering of Sentinel-2 satellite imagery directly over the Mapbox GL interface to visually verify flooding.

## 🛠️ Tech Stack

- **Framework:** [Next.js 15+](https://nextjs.org/) (App Router format)
- **Language:** TypeScript
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **3D & Animation:** `three`, `@react-three/fiber`, `@react-three/drei`, `framer-motion`
- **Mapping & Geospatial:** `deck.gl`, `react-map-gl`, `@google/earthengine`
- **Charts:** `recharts`
- **Icons:** `lucide-react`

## ⚙️ Setup and Installation

### 1. Requirements
Ensure you have Node.js version 18+ installed.

### 2. Clone the Repository
```bash
git clone https://github.com/Ashish-800/flood-ai.git
cd "flood-ai"
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Configure Environment Variables
Create a file named `.env.local` in the root of the project with the following API keys:
```env
NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_gl_token_here
NEXT_PUBLIC_OPENWEATHER_API_KEY=your_openweather_api_key_here
NEXT_PUBLIC_OPENAQ_API_KEY=your_openaq_api_key_here
NEXT_PUBLIC_EE_CLIENT_ID=your_google_cloud_oauth_client_id_here
```

**⚠️ Important Note on Google Earth Engine:** 
To allow the Sentinel-2 satellite layer to render in the browser, your Google Cloud OAuth Client ID must have `http://localhost:3000` registered as an authorized JavaScript origin and redirect URI. The user logging in must also be registered for [Earth Engine Access](https://earthengine.google.com/signup/).

### 5. Start the Development Server
```bash
npm run dev
```

The application will start on [http://localhost:3000](http://localhost:3000).

---
*Designed & Developed for Municipal Corporation of Delhi Smart-City Hackathon.*
