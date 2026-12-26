type LoadingProps = {
  label?: string;
};

function Skeleton({ className }: { className: string }) {
  return <div aria-hidden="true" className={`shimmer rounded-lg ${className}`} />;
}

export default function Loading({ label = "halaman" }: LoadingProps) {
  return (
    <div aria-busy="true" className="min-h-screen bg-soft-background">
      <p role="status" className="sr-only">
        Memuat {label}…
      </p>

      <header aria-hidden="true" className="flex min-h-20 items-center justify-between bg-dark-green px-4 sm:px-8 lg:px-12">
        <div className="flex items-center gap-2">
          <Skeleton className="size-12 rounded-full" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-3 w-28" />
            <Skeleton className="h-2.5 w-36" />
          </div>
        </div>
        <div className="hidden items-center gap-8 lg:flex">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-14" />
        </div>
        <Skeleton className="size-10 rounded-full lg:hidden" />
      </header>

      <section aria-hidden="true" className="relative flex min-h-80 items-center justify-center overflow-hidden px-6 pt-20 sm:min-h-70">
        <Skeleton className="absolute inset-0 rounded-none" />
        <div className="relative flex flex-col items-center gap-4">
          <Skeleton className="h-8 w-36 sm:w-48" />
          <Skeleton className="h-10 w-56 sm:h-12 sm:w-72" />
        </div>
      </section>

      <section aria-hidden="true" className="flex w-full flex-col items-center bg-soft-background px-4 py-8 sm:px-6">
        <article className="w-full max-w-6xl rounded-3xl bg-white p-6 shadow-[0_2px_16px_6px_rgba(0,0,0,0.12)] sm:p-10">
          <div className="mb-8 flex flex-col items-center gap-4">
            <Skeleton className="h-7 w-64 sm:h-9 sm:w-80" />
            <Skeleton className="h-1 w-48 sm:w-72" />
          </div>
          <div className="space-y-3">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-[94%]" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-[72%]" />
            <Skeleton className="h-3 w-full" />
          </div>
        </article>
      </section>
    </div>
  );
}
