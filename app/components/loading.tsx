type LoadingProps = {
  label?: string;
  variant?: "default" | "beranda";
};

function Skeleton({ className }: { className: string }) {
  return <div aria-hidden="true" className={`shimmer rounded-lg ${className}`} />;
}

export default function Loading({ label = "halaman", variant = "default" }: LoadingProps) {
  return (
    <div aria-busy="true" className="min-h-screen bg-soft-background">
      <header aria-hidden="true" className="bg-dark-green">
        <div className="mx-auto flex min-h-20 max-w-screen-2xl items-center justify-between gap-12 px-4 sm:mx-10 sm:px-8 lg:px-12">
          <div className="flex shrink-0 items-center gap-1.5">
            <Skeleton className="size-14 rounded-xl" />
            <div className="flex flex-col items-center gap-1.5">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-2.5 w-28" />
            </div>
          </div>
          <div className="hidden w-full max-w-[26rem] flex-1 items-center justify-between lg:flex">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-14" />
          </div>
          <Skeleton className="size-11 rounded-full lg:hidden" />
        </div>
      </header>

      {variant === "beranda" ? (
        <>
          <p role="status" className="sr-only">
            Memuat beranda…
          </p>
          <section
            aria-hidden="true"
            className="flex min-h-[78svh] items-center justify-center px-5 py-16 sm:min-h-[74svh] sm:px-8"
          >
            <div className="flex w-full max-w-[27rem] flex-col items-center gap-3 sm:gap-6">
              <Skeleton className="h-6 w-[68%] sm:h-12" />
              <Skeleton className="h-8 w-full sm:h-[4.5rem]" />
            </div>
          </section>
        </>
      ) : (
        <>
          <p role="status" className="sr-only">
            Memuat {label}…
          </p>

          <section aria-hidden="true" className="relative flex min-h-48 items-center justify-center overflow-hidden px-6 pt-16 sm:min-h-40 sm:pt-14">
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
                <Skeleton className="h-3 w-[88%]" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-[64%]" />
              </div>
            </article>
          </section>
        </>
      )}
    </div>
  );
}
