import { useEffect, useRef, useState } from "react";
import { describe } from "../lib/conditions";
import { clock, percent, temperature } from "../lib/format";

const TOP = 34;
const BOTTOM = 34;
const SIDE = 22;

/** The element's size, so that the chart can be drawn at its real size and the text keeps its shape. */
function useSize() {
  const ref = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setSize(entry.contentRect));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, size];
}

export default function HourlyChart({ hours, units }) {
  const [ref, { width, height }] = useSize();
  const floor = height - BOTTOM + 10;
  const [active, setActive] = useState(null);

  const values = hours.map((hour) => hour.temperature);
  const min = Math.min(...values);
  const range = Math.max(...values) - min || 1;
  const x = (index) => SIDE + (index / (hours.length - 1)) * (width - SIDE * 2);
  const y = (value) => TOP + (1 - (value - min) / range) * (height - TOP - BOTTOM);
  const line = hours.map((hour, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(hour.temperature).toFixed(1)}`).join("");
  const labelEvery = width < 520 ? 6 : 3;

  const selected = active === null ? null : hours[active];

  const onPointerMove = (event) => {
    const left = event.clientX - event.currentTarget.getBoundingClientRect().left;
    const index = Math.round(((left - SIDE) / (width - SIDE * 2)) * (hours.length - 1));
    setActive(Math.min(hours.length - 1, Math.max(0, index)));
  };

  const onKeyDown = (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    setActive((index) => Math.min(hours.length - 1, Math.max(0, (index ?? 0) + step)));
  };

  return (
    <section aria-labelledby="hours-title" className="card flex flex-col lg:col-span-2">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 id="hours-title" className="card-title">
          Next 24 hours
        </h2>
        <p aria-live="polite" className="text-sm tabular-nums text-muted">
          {selected
            ? `${clock(selected.time)}: ${temperature(selected.temperature, units)}, ${describe(selected.code, selected.isDay).label.toLowerCase()}, ${percent(selected.rainChance)} chance of rain`
            : "Temperature by hour"}
        </p>
      </div>

      <div
        ref={ref}
        tabIndex={0}
        role="group"
        aria-label="Hourly temperature chart. Use the left and right arrow keys to read each hour."
        onPointerMove={onPointerMove}
        onPointerDown={onPointerMove}
        onPointerLeave={() => setActive(null)}
        onFocus={(event) => event.target.matches(":focus-visible") && setActive(0)}
        onBlur={() => setActive(null)}
        onKeyDown={onKeyDown}
        className="relative mt-3 min-h-44 flex-1 touch-pan-y rounded-lg"
      >
        {width > 0 ? (
          <svg aria-hidden width={width} height={height} className="absolute inset-0 overflow-visible">
            <line x1={0} x2={width} y1={floor} y2={floor} stroke="var(--line)" />
            <path
              d={`${line}L${x(hours.length - 1)} ${floor}L${SIDE} ${floor}Z`}
              fill="var(--accent)"
              opacity={0.1}
            />
            <path d={line} fill="none" stroke="var(--accent)" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
            {hours.map((hour, i) =>
              i % labelEvery === 0 ? (
                <g key={hour.time} textAnchor="middle" fontSize={13}>
                  {selected ? null : (
                    <text x={x(i)} y={y(hour.temperature) - 12} fill="var(--ink)" fontWeight={600} stroke="var(--surface)" strokeWidth={5} paintOrder="stroke">
                      {temperature(hour.temperature, units)}
                    </text>
                  )}
                  <text x={x(i)} y={height - 4} fill="var(--muted)">
                    {i === 0 ? "Now" : clock(hour.time, { minutes: false })}
                  </text>
                </g>
              ) : null,
            )}
            {selected ? (
              <g>
                <line x1={x(active)} x2={x(active)} y1={TOP - 8} y2={floor} stroke="var(--muted)" />
                <circle cx={x(active)} cy={y(selected.temperature)} r={5} fill="var(--accent)" stroke="var(--surface)" strokeWidth={2} />
                <text x={x(active)} y={TOP - 16} textAnchor="middle" fontSize={14} fontWeight={600} fill="var(--ink)">
                  {temperature(selected.temperature, units)}
                </text>
              </g>
            ) : null}
          </svg>
        ) : null}
      </div>

      <table className="sr-only">
        <caption>Forecast for the next 24 hours</caption>
        <thead>
          <tr>
            <th scope="col">Time</th>
            <th scope="col">Temperature</th>
            <th scope="col">Conditions</th>
            <th scope="col">Chance of rain</th>
          </tr>
        </thead>
        <tbody>
          {hours.map((hour) => (
            <tr key={hour.time}>
              <th scope="row">{clock(hour.time)}</th>
              <td>{temperature(hour.temperature, units)}</td>
              <td>{describe(hour.code, hour.isDay).label}</td>
              <td>{percent(hour.rainChance)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
