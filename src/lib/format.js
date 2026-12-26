const COMPASS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

export const isNumber = (value) => typeof value === "number" && Number.isFinite(value);

export function temperature(celsius, units) {
  if (!isNumber(celsius)) return "–";
  // Adding 0 turns -0 into 0.
  return `${Math.round(units === "imperial" ? (celsius * 9) / 5 + 32 : celsius) + 0}°`;
}

export function speed(kmh, units) {
  if (!isNumber(kmh)) return "–";
  return units === "imperial" ? `${Math.round(kmh * 0.6214)} mph` : `${Math.round(kmh)} km/h`;
}

export function distance(km, units) {
  if (!isNumber(km)) return "–";
  const value = units === "imperial" ? km * 0.6214 : km;
  return `${value < 10 ? value.toFixed(1) : Math.round(value)} ${units === "imperial" ? "mi" : "km"}`;
}

export const compass = (degrees) => (isNumber(degrees) ? COMPASS[Math.round(degrees / 45) % 8] : "–");

export const percent = (value) => (isNumber(value) ? `${Math.round(value)}%` : "–");

/** "2026-01-31T17:05" to "5:05 PM". The API's times are already local to the city, so no Date is involved. */
export function clock(iso, { minutes = true } = {}) {
  const [hour, minute] = iso.slice(11, 16).split(":");
  const h = Number(hour);
  return `${h % 12 || 12}${minutes ? `:${minute}` : ""} ${h < 12 ? "AM" : "PM"}`;
}

/** Minutes since midnight. */
export const minutesOf = (iso) => Number(iso.slice(11, 13)) * 60 + Number(iso.slice(14, 16));

export function weekday(date, style = "short") {
  const [year, month, day] = date.slice(0, 10).split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en", { weekday: style });
}

export function uvLevel(index) {
  if (!isNumber(index)) return "";
  if (index < 3) return "Low";
  if (index < 6) return "Moderate";
  if (index < 8) return "High";
  return index < 11 ? "Very high" : "Extreme";
}
