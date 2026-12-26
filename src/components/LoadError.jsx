export default function LoadError({ place, onRetry }) {
  return (
    <div role="alert" className="card mb-4 flex flex-wrap items-center justify-between gap-4">
      <p>The forecast for {place.name} didn&apos;t load. Check your connection and try again.</p>
      <button type="button" onClick={onRetry} className="control px-4 font-medium">
        Try again
      </button>
    </div>
  );
}
