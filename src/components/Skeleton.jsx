export default function Skeleton() {
  return (
    <div role="status" className="grid gap-4 lg:grid-cols-3">
      <span className="sr-only">Loading the forecast</span>
      <div className="h-[19rem] animate-pulse rounded-2xl bg-line lg:col-span-2" />
      <div className="h-[19rem] animate-pulse rounded-2xl bg-line" />
      <div className="h-64 animate-pulse rounded-2xl bg-line lg:col-span-2" />
      <div className="h-64 animate-pulse rounded-2xl bg-line" />
    </div>
  );
}
