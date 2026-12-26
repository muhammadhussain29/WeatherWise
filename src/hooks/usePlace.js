import { useCallback, useEffect, useRef, useState } from "react";
import { findCityAt } from "../api/weather";
import { useStoredState } from "./useStoredState";

const DEFAULT_PLACE = {
  id: 1174872,
  name: "Karachi",
  region: "Sindh",
  country: "Pakistan",
  latitude: 24.8608,
  longitude: 67.0104,
};

const MESSAGES = {
  denied: "Location access is off, so search for your city instead.",
  failed: "Your location couldn't be found. Search for your city instead.",
};

/** The place on screen: the last one chosen or, on a first visit, the visitor's own location. */
export function usePlace() {
  const [saved, setSaved] = useStoredState("weatherwise-place", null);
  const [locating, setLocating] = useState(false);
  const [notice, setNotice] = useState("");
  const firstVisit = useRef(saved === null);
  // Goes up with every choice, so a slow location lookup can't replace a city picked in the meantime.
  const choice = useRef(0);

  const choose = useCallback(
    (place) => {
      choice.current += 1;
      setLocating(false);
      setNotice("");
      setSaved(place);
    },
    [setSaved],
  );

  const locate = useCallback(() => {
    const request = ++choice.current;
    const finish = (message) => {
      if (request !== choice.current) return;
      setLocating(false);
      setNotice(message);
    };

    if (!navigator.geolocation) return finish(MESSAGES.failed);
    setLocating(true);
    setNotice("");
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        const place = await findCityAt(coords.latitude, coords.longitude);
        if (request === choice.current) choose(place);
      },
      (error) => finish(error.code === error.PERMISSION_DENIED ? MESSAGES.denied : MESSAGES.failed),
      { timeout: 10000, maximumAge: 600000 },
    );
  }, [choose]);

  useEffect(() => {
    if (!firstVisit.current) return;
    firstVisit.current = false;
    locate();
  }, [locate]);

  return { place: saved ?? DEFAULT_PLACE, choose, locate, locating, notice };
}
