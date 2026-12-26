import { useEffect } from "react";
import CurrentWeather from "./components/CurrentWeather";
import Details from "./components/Details";
import Header from "./components/Header";
import HourlyChart from "./components/HourlyChart";
import LoadError from "./components/LoadError";
import Skeleton from "./components/Skeleton";
import WeekForecast from "./components/WeekForecast";
import { useForecast } from "./hooks/useForecast";
import { usePlace } from "./hooks/usePlace";
import { useStoredState } from "./hooks/useStoredState";

const systemTheme = () => (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

export default function App() {
  const [theme, setTheme] = useStoredState("weatherwise-theme", systemTheme());
  const [units, setUnits] = useStoredState("weatherwise-units", "metric");
  const { place, choose, locate, locating, notice } = usePlace();
  const { status, forecast, place: shownPlace, retry } = useForecast(place);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <div className="mx-auto min-h-screen max-w-6xl px-4 pb-10 sm:px-6">
      <Header
        theme={theme}
        onThemeChange={setTheme}
        units={units}
        onUnitsChange={setUnits}
        onChoose={choose}
        onLocate={locate}
        locating={locating}
      />

      <main aria-busy={status === "loading"}>
        {notice ? (
          <p role="status" className="mb-4 text-sm text-muted">
            {notice}
          </p>
        ) : null}
        {status === "error" ? <LoadError place={place} onRetry={retry} /> : null}
        {!forecast && status === "loading" ? <Skeleton /> : null}
        {forecast ? (
          <div className="grid gap-4 lg:grid-cols-3">
            <CurrentWeather
              place={shownPlace}
              current={forecast.current}
              today={forecast.days[0]}
              units={units}
              loading={status === "loading"}
            />
            <WeekForecast days={forecast.days} units={units} />
            <HourlyChart hours={forecast.hours} units={units} />
            <Details current={forecast.current} today={forecast.days[0]} units={units} />
          </div>
        ) : null}
      </main>

      <footer className="mt-8 text-sm text-muted">
        Weather data by{" "}
        <a className="underline underline-offset-4 hover:text-ink" href="https://open-meteo.com/">
          Open-Meteo
        </a>
      </footer>
    </div>
  );
}
