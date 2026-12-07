export function HealthCheckSkeleton() {
  return (
    <div className="placeholder-card p-6 sm:p-8" aria-busy="true" aria-live="polite">
      <div className="h-3 w-24 animate-pulse rounded bg-slate-200" />
      <div className="mt-6 space-y-5">
        <div className="h-10 animate-pulse rounded bg-slate-100" />
        <div className="h-10 animate-pulse rounded bg-slate-100" />
        <div className="h-16 animate-pulse rounded bg-slate-100" />
      </div>
      <span className="sr-only">Loading health-check data</span>
    </div>
  );
}
