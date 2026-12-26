import { clock, minutesOf } from "../lib/format";

const WIDTH = 240;
const RADIUS = 104;
const BASE = 112;

/** The sun's place between sunrise and sunset, drawn as an arc. */
export default function SunPath({ now, sunrise, sunset }) {
  const progress = (minutesOf(now) - minutesOf(sunrise)) / (minutesOf(sunset) - minutesOf(sunrise));
  const isUp = progress >= 0 && progress <= 1;
  const angle = Math.PI * (1 - progress);
  const x = WIDTH / 2 + RADIUS * Math.cos(angle);
  const y = BASE - RADIUS * 0.8 * Math.sin(angle);

  return (
    <div className="mx-auto mt-4 max-w-72">
      <svg aria-hidden viewBox={`0 0 ${WIDTH} ${BASE + 10}`} className="block w-full">
        <path
          d={`M${WIDTH / 2 - RADIUS} ${BASE}A${RADIUS} ${RADIUS * 0.8} 0 0 1 ${WIDTH / 2 + RADIUS} ${BASE}`}
          fill="none"
          stroke="var(--muted)"
          strokeWidth={1.5}
          strokeDasharray="3 5"
        />
        <line x1={0} x2={WIDTH} y1={BASE} y2={BASE} stroke="var(--line)" strokeWidth={1.5} />
        {isUp ? <circle cx={x} cy={y} r={9} fill="#f0b429" stroke="var(--surface)" strokeWidth={3} /> : null}
      </svg>
      <dl className="flex justify-between text-sm">
        <div>
          <dt className="text-muted">Sunrise</dt>
          <dd className="font-medium tabular-nums">{clock(sunrise)}</dd>
        </div>
        <div className="text-right">
          <dt className="text-muted">Sunset</dt>
          <dd className="font-medium tabular-nums">{clock(sunset)}</dd>
        </div>
      </dl>
    </div>
  );
}
