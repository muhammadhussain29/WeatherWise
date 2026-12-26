import { Navigation } from "lucide-react";
import { compass, distance, isNumber, percent, speed, uvLevel } from "../lib/format";
import SunPath from "./SunPath";

export default function Details({ current, today, units }) {
  const facts = [
    { label: "Humidity", value: percent(current.humidity) },
    { label: "Visibility", value: distance(current.visibilityKm, units) },
    { label: "Pressure", value: isNumber(current.pressure) ? `${Math.round(current.pressure)} hPa` : "–" },
    {
      label: "UV index today",
      value: isNumber(today.uvIndex) ? `${Math.round(today.uvIndex)}, ${uvLevel(today.uvIndex).toLowerCase()}` : "–",
    },
  ];

  return (
    <section aria-labelledby="details-title" className="card">
      <h2 id="details-title" className="card-title">
        Right now
      </h2>
      <SunPath now={current.time} sunrise={today.sunrise} sunset={today.sunset} />
      <dl className="mt-4 divide-y divide-line">
        <div className="flex items-center justify-between gap-4 py-2.5">
          <dt className="text-muted">Wind</dt>
          <dd className="flex items-center gap-2 font-medium tabular-nums">
            {isNumber(current.windDirection) ? (
              // The icon points north-east at rest. Wind direction is where the wind comes from.
              <Navigation
                aria-hidden
                className="size-4 text-accent"
                style={{ transform: `rotate(${current.windDirection + 180 - 45}deg)` }}
              />
            ) : null}
            {speed(current.windSpeed, units)} from {compass(current.windDirection)}
          </dd>
        </div>
        {facts.map((fact) => (
          <div key={fact.label} className="flex items-center justify-between gap-4 py-2.5">
            <dt className="text-muted">{fact.label}</dt>
            <dd className="font-medium tabular-nums">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
