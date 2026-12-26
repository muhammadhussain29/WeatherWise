import { useEffect, useState } from "react";

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

/** useState that is kept in localStorage. */
export function useStoredState(key, fallback) {
  const [value, setValue] = useState(() => read(key, fallback));

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage can be blocked or full. The app works without it.
    }
  }, [key, value]);

  return [value, setValue];
}
