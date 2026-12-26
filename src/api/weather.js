const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const SEARCH_URL = "https://geocoding-api.open-meteo.com/v1/search";
const REVERSE_URL = "https://api.bigdatacloud.net/data/reverse-geocode-client";

const HOURS_SHOWN = 24;

const countryNames = new Intl.DisplayNames(["en"], { type: "region" });

async function getJson(url, params, signal) {
  const response = await fetch(`${url}?${new URLSearchParams(params)}`, { signal });
  if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
  return response.json();
}

/** Cities that match a name, with their region and country so that same-named cities can be told apart. */
export async function searchCities(name, signal) {
  const data = await getJson(SEARCH_URL, { name, count: 8, language: "en", format: "json" }, signal);
  return (data.results ?? []).map((city) => ({
    id: city.id,
    name: city.name,
    region: city.admin1 ?? "",
    country: city.country ?? "",
    latitude: city.latitude,
    longitude: city.longitude,
  }));
}

/** The city at a pair of coordinates. Falls back to a generic name, because the forecast works without one. */
export async function findCityAt(latitude, longitude, signal) {
  const place = { id: "current", name: "Your location", region: "", country: "", latitude, longitude };
  try {
    const data = await getJson(REVERSE_URL, { latitude, longitude, localityLanguage: "en" }, signal);
    return {
      ...place,
      name: data.city || data.locality || place.name,
      region: data.principalSubdivision ?? "",
      country: data.countryCode ? countryNames.of(data.countryCode) : "",
    };
  } catch (error) {
    if (error.name === "AbortError") throw error;
    return place;
  }
}

export async function fetchForecast({ latitude, longitude }, signal) {
  const data = await getJson(
    FORECAST_URL,
    {
      latitude,
      longitude,
      timezone: "auto",
      forecast_days: 7,
      current:
        "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,pressure_msl,wind_speed_10m,wind_direction_10m,visibility",
      hourly: "temperature_2m,weather_code,precipitation_probability,is_day",
      daily:
        "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max,uv_index_max",
    },
    signal,
  );
  return shapeForecast(data);
}

/** Turns the API's parallel arrays into lists of hours and days. Times stay in the city's own time zone. */
export function shapeForecast({ current, hourly, daily }) {
  const hourNow = `${current.time.slice(0, 13)}:00`;
  const start = Math.max(0, hourly.time.indexOf(hourNow));

  return {
    current: {
      time: current.time,
      temperature: current.temperature_2m,
      feelsLike: current.apparent_temperature,
      humidity: current.relative_humidity_2m,
      pressure: current.pressure_msl,
      visibilityKm: current.visibility == null ? null : current.visibility / 1000,
      windSpeed: current.wind_speed_10m,
      windDirection: current.wind_direction_10m,
      code: current.weather_code,
      isDay: current.is_day === 1,
    },
    hours: hourly.time.slice(start, start + HOURS_SHOWN).map((time, i) => ({
      time,
      temperature: hourly.temperature_2m[start + i],
      rainChance: hourly.precipitation_probability[start + i],
      code: hourly.weather_code[start + i],
      isDay: hourly.is_day[start + i] === 1,
    })),
    days: daily.time.map((date, i) => ({
      date,
      high: daily.temperature_2m_max[i],
      low: daily.temperature_2m_min[i],
      rainChance: daily.precipitation_probability_max[i],
      uvIndex: daily.uv_index_max[i],
      sunrise: daily.sunrise[i],
      sunset: daily.sunset[i],
      code: daily.weather_code[i],
    })),
  };
}
