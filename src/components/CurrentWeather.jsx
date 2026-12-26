import { describe } from "../lib/conditions";
import { clock, temperature, weekday } from "../lib/format";

export default function CurrentWeather({ place, current, today, units, loading }) {
  const { label, Icon, sky } = describe(current.code, current.isDay);
  const area = [place.region, place.country].filter((part) => part && part !== place.name).join(", ");

  return (
    <section
      aria-labelledby="current-title"
      className={`sky ${sky} flex min-h-[19rem] flex-col justify-between rounded-2xl p-6 text-white transition-opacity sm:p-8 lg:col-span-2 ${loading ? "opacity-70" : ""}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-1">
        <div>
          <h2 id="current-title" className="text-2xl font-semibold">
            {place.name}
          </h2>
          {area ? <p>{area}</p> : null}
        </div>
        <p>
          {weekday(current.time, "long")}, {clock(current.time)}
        </p>
      </div>

      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-8xl font-semibold tabular-nums tracking-tighter sm:text-9xl">
            {temperature(current.temperature, units)}
          </p>
          <p className="mt-3 text-xl font-medium">{label}</p>
          <p className="mt-1">
            Feels like {temperature(current.feelsLike, units)}. High {temperature(today.high, units)}, low{" "}
            {temperature(today.low, units)}.
          </p>
        </div>
        <Icon aria-hidden strokeWidth={1.25} className="size-24 shrink-0 self-start sm:size-40" />
      </div>
    </section>
  );
}
