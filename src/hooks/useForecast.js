import { useCallback, useEffect, useState } from "react";
import { fetchForecast } from "../api/weather";

/** Loads the forecast for a place. The last forecast stays on screen while the next one loads. */
export function useForecast(place) {
  const [state, setState] = useState({ status: "loading", forecast: null, place });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState((previous) => ({ ...previous, status: "loading" }));

    fetchForecast(place, controller.signal)
      .then((forecast) => setState({ status: "ready", forecast, place }))
      .catch((error) => {
        if (error.name !== "AbortError") setState((previous) => ({ ...previous, status: "error" }));
      });

    return () => controller.abort();
  }, [place, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { ...state, retry };
}
