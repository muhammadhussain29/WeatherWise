import { Search } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { searchCities } from "../api/weather";

const MIN_LETTERS = 2;
const DELAY = 300;

const IDLE = { status: "idle", cities: [] };

export default function CitySearch({ onChoose }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(IDLE);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const box = useRef(null);
  const listId = useId();

  const name = query.trim();

  useEffect(() => {
    if (name.length < MIN_LETTERS) {
      setResults(IDLE);
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const cities = await searchCities(name, controller.signal);
        setResults({ status: "done", cities });
        setActive(0);
      } catch (error) {
        if (error.name !== "AbortError") setResults({ status: "error", cities: [] });
      }
    }, DELAY);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [name]);

  useEffect(() => {
    const close = (event) => {
      if (!box.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

  const { cities, status } = results;
  const showPanel = open && status !== "idle";
  const showList = showPanel && cities.length > 0;

  const pick = (city) => {
    onChoose(city);
    setQuery("");
    setResults(IDLE);
    setOpen(false);
  };

  const onKeyDown = (event) => {
    if (event.key === "Escape") setOpen(false);
    if (!showList) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((index) => (index + step + cities.length) % cities.length);
    }
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (showList) pick(cities[active]);
  };

  return (
    <form ref={box} role="search" onSubmit={onSubmit} className="relative min-w-0 flex-1">
      <Search aria-hidden className="pointer-events-none absolute left-3.5 top-3 size-5 text-muted" />
      <input
        type="text"
        role="combobox"
        aria-label="Search for a city"
        aria-autocomplete="list"
        aria-expanded={showList}
        aria-controls={listId}
        aria-activedescendant={showList ? `${listId}-${active}` : undefined}
        autoComplete="off"
        enterKeyHint="search"
        placeholder="Search for a city"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={(event) => {
          if (!box.current?.contains(event.relatedTarget)) setOpen(false);
        }}
        onKeyDown={onKeyDown}
        className="h-11 w-full rounded-xl border border-line bg-surface pl-11 pr-3 placeholder:text-muted hover:border-muted"
      />

      <ul
        id={listId}
        role="listbox"
        aria-label="Cities"
        hidden={!showList}
        className="absolute inset-x-0 top-full z-10 mt-2 max-h-80 overflow-y-auto rounded-xl border border-line bg-surface p-1.5 shadow-lg"
      >
        {cities.map((city, index) => (
          <li
            key={city.id}
            id={`${listId}-${index}`}
            role="option"
            aria-selected={index === active}
            // Keeps focus in the input, so the list doesn't close before the click lands.
            onMouseDown={(event) => event.preventDefault()}
            onMouseMove={() => setActive(index)}
            onClick={() => pick(city)}
            className={`cursor-pointer rounded-lg px-3 py-2 ${index === active ? "bg-page" : ""}`}
          >
            <span className="block font-medium">{city.name}</span>
            <span className="block text-sm text-muted">
              {[city.region, city.country].filter(Boolean).join(", ")}
            </span>
          </li>
        ))}
      </ul>

      <div role="status">
        {showPanel && !showList ? (
          <p className="absolute inset-x-0 top-full z-10 mt-2 rounded-xl border border-line bg-surface px-4 py-3 text-sm text-muted shadow-lg">
            {status === "error"
              ? "The search isn't working right now. Try again in a moment."
              : `No city found for “${name}”.`}
          </p>
        ) : null}
      </div>
    </form>
  );
}
