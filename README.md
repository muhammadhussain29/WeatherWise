# WeatherWise

A weather dashboard for any city: current conditions, the next 24 hours and a 7-day forecast.

**[Live demo](https://muhammadhussain29.github.io/WeatherWise/)**

![WeatherWise showing the current weather, a 7-day forecast and an hourly chart](docs/screenshot.png)

## Features

- Finds your location on the first visit, and remembers the last city you picked
- City search with suggestions that show the region and country, so same-named cities can be told apart
- A weather panel that takes the colour of the sky: clear, cloudy, fog, rain, snow or storm, by day or night
- A 24-hour temperature chart you can read with a mouse, a finger or the arrow keys
- Wind, humidity, visibility, pressure, UV index and the sun's position between sunrise and sunset
- Celsius and Fahrenheit, light and dark themes
- Clear messages when location access is off, a city isn't found or the forecast doesn't load

## Built with

React 18, Vite, Tailwind CSS and Lucide icons. The chart is plain SVG.

| Data | Service |
| --- | --- |
| Forecast and city search | [Open-Meteo](https://open-meteo.com/) |
| City name for your coordinates | [BigDataCloud](https://www.bigdatacloud.com/) |

Neither service needs an API key, so there is nothing to configure and no secret in the browser. When you allow location access, your coordinates are sent to both.

## Run it locally

You need Node.js 20 or newer.

```bash
git clone https://github.com/muhammadhussain29/WeatherWise.git
cd WeatherWise
npm install
npm run dev
```

Vite prints the address, usually `http://localhost:5173/WeatherWise/`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site into `dist` |
| `npm run preview` | Serves the build |
| `npm run lint` | Runs ESLint |
| `npm run deploy` | Builds and publishes to GitHub Pages |

## Project structure

```
src/
├── api/weather.js      Requests, and the shape the app uses
├── hooks/              Forecast loading, the chosen place, saved settings
├── lib/                Weather codes, units and time formatting
├── components/         The panels on the page
├── App.jsx
└── index.css           Theme colours and sky gradients
```

## Author

[Muhammad Hussain](https://www.linkedin.com/in/muhammad-hussain-mughal-213069248/)
