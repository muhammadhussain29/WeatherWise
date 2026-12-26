import { LoaderCircle, LocateFixed, Moon, Sun } from "lucide-react";
import CitySearch from "./CitySearch";

export default function Header({ theme, onThemeChange, units, onUnitsChange, onChoose, onLocate, locating }) {
  const dark = theme === "dark";
  const imperial = units === "imperial";
  const LocateIcon = locating ? LoaderCircle : LocateFixed;

  return (
    <header className="flex flex-wrap items-center gap-3 py-5">
      <h1 className="mr-auto text-xl font-bold tracking-tight">WeatherWise</h1>

      <div className="order-last flex w-full gap-2 md:order-none md:w-96">
        <CitySearch onChoose={onChoose} />
        <button
          type="button"
          onClick={onLocate}
          disabled={locating}
          aria-label={locating ? "Finding your location" : "Use my location"}
          title="Use my location"
          className="control w-11 shrink-0"
        >
          <LocateIcon aria-hidden className={`size-5 ${locating ? "animate-spin" : ""}`} />
        </button>
      </div>

      <button
        type="button"
        onClick={() => onUnitsChange(imperial ? "metric" : "imperial")}
        aria-label={`Switch to ${imperial ? "Celsius" : "Fahrenheit"}`}
        className="control w-11 font-semibold"
      >
        {imperial ? "°F" : "°C"}
      </button>
      <button
        type="button"
        onClick={() => onThemeChange(dark ? "light" : "dark")}
        aria-label={`Switch to ${dark ? "light" : "dark"} theme`}
        className="control w-11"
      >
        {dark ? <Sun aria-hidden className="size-5" /> : <Moon aria-hidden className="size-5" />}
      </button>
    </header>
  );
}
