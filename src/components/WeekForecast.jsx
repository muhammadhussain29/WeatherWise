import { describe } from "../lib/conditions";
import { percent, temperature, weekday } from "../lib/format";

export default function WeekForecast({ days, units }) {
  const lowest = Math.min(...days.map((day) => day.low));
  const highest = Math.max(...days.map((day) => day.high));
  const range = highest - lowest || 1;

  return (
    <section aria-labelledby="week-title" className="card flex flex-col">
      <h2 id="week-title" className="card-title">
        Next 7 days
      </h2>
      <ul className="mt-2 flex flex-1 flex-col justify-between divide-y divide-line">
        {days.map((day, index) => {
          const { label, Icon } = describe(day.code);
          return (
            <li key={day.date} className="grid grid-cols-[3.25rem_1.5rem_2.75rem_1fr] items-center gap-2 py-2.5">
              <span className="font-medium">{index === 0 ? "Today" : weekday(day.date)}</span>
              <span title={label}>
                <Icon aria-hidden className="size-5 text-muted" />
                <span className="sr-only">{label}</span>
              </span>
              <span className="text-sm tabular-nums text-muted">
                <span className="sr-only">Chance of rain </span>
                {percent(day.rainChance)}
              </span>
              <span className="flex items-center gap-2 tabular-nums">
                <span className="w-8 text-right text-muted">
                  <span className="sr-only">Low </span>
                  {temperature(day.low, units)}
                </span>
                <span aria-hidden className="relative h-1.5 flex-1 rounded-full bg-[var(--track)]">
                  <span
                    className="absolute inset-y-0 rounded-full bg-accent"
                    style={{
                      left: `${((day.low - lowest) / range) * 100}%`,
                      right: `${((highest - day.high) / range) * 100}%`,
                    }}
                  />
                </span>
                <span className="w-8 font-medium">
                  <span className="sr-only">High </span>
                  {temperature(day.high, units)}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
