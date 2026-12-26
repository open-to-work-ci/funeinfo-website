/** Squelettes à la forme du contenu (mêmes proportions que les cartes et l'article). */
import clsx from "clsx";

const Bar = ({ className }: { className: string }) => (
  <div className={clsx("rounded-sm bg-card", className)} />
);

function Skeleton({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div role="status" className={clsx("animate-pulse motion-reduce:animate-none", className)}>
      <span className="sr-only">Chargement…</span>
      <div aria-hidden="true">{children}</div>
    </div>
  );
}

function Card() {
  return (
    <div>
      <Bar className="aspect-[3/2] w-full rounded-md" />
      <Bar className="mt-5 h-4 w-5/6" />
      <Bar className="mt-2 h-3 w-1/4" />
      <Bar className="mt-4 h-3 w-full" />
      <Bar className="mt-2 h-3 w-full" />
      <Bar className="mt-2 h-3 w-2/3" />
      <Bar className="ml-auto mt-4 h-4 w-16" />
    </div>
  );
}

const Cards = () => (
  <div className="grid gap-x-8 gap-y-fi-40 md:grid-cols-2 lg:grid-cols-3">
    <Card />
    <div className="hidden md:block"><Card /></div>
    <div className="hidden lg:block"><Card /></div>
  </div>
);

export function ListSkeleton() {
  return (
    <Skeleton>
      <Bar className="mb-6 h-4 w-24" />
      <Bar className="h-8 w-3/4" />
      <Bar className="mt-4 aspect-[16/9] w-full rounded-md md:mt-6" />
      <Bar className="mt-4 h-4 w-full max-w-[60rem]" />
      <Bar className="mt-3 h-4 w-2/3 max-w-[40rem]" />
      <div className="mt-fi-64"><Cards /></div>
    </Skeleton>
  );
}

export function RelatedSkeleton() {
  return (
    <Skeleton className="container-wide mt-fi-64 border-t border-line pt-fi-40">
      <Bar className="mb-fi-24 h-7 w-48" />
      <Cards />
    </Skeleton>
  );
}

export function ArticleSkeleton() {
  return (
    <Skeleton className="bg-surface pb-fi-64">
      <div className="container-narrow pt-fi-40 md:pt-fi-64">
        <Bar className="aspect-[16/9] w-full rounded-md" />
        <Bar className="mt-8 h-8 w-5/6 md:mt-12 md:h-11" />
        <Bar className="mt-3 h-4 w-24" />
        <div className="mt-8 max-w-[70ch] space-y-3">
          <Bar className="h-4 w-full" />
          <Bar className="h-4 w-full" />
          <Bar className="h-4 w-11/12" />
          <Bar className="h-4 w-2/3" />
        </div>
      </div>
    </Skeleton>
  );
}

export function HomeNewsSkeleton() {
  return (
    <Skeleton>
      <div className="grid gap-fi-24 md:grid-cols-2 lg:grid-cols-3">
        {["", "hidden md:block", "hidden lg:block"].map((visibility) => (
          <div key={visibility} className={clsx("overflow-hidden rounded-md bg-surface shadow-sm", visibility)}>
            <Bar className="aspect-[193/113] w-full rounded-none" />
            <div className="space-y-3 p-fi-24">
              <Bar className="h-3 w-20" />
              <Bar className="h-5 w-full" />
              <Bar className="h-5 w-2/3" />
              <Bar className="h-3 w-full" />
              <Bar className="h-3 w-full" />
              <Bar className="h-3 w-1/2" />
            </div>
          </div>
        ))}
      </div>
      <Bar className="mx-auto mt-fi-24 h-11 w-56 rounded-pill md:mt-fi-40" />
    </Skeleton>
  );
}
