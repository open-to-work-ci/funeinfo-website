import clsx from "clsx";
import Link from "next/link";
import { NEWS_PATH } from "@/lib/news";

export const pageHref = (page: number) => (page > 1 ? `${NEWS_PATH}?page=${page}` : NEWS_PATH);

const item =
  "inline-flex h-10 min-w-10 items-center justify-center rounded-pill border px-3 text-small font-bold " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2";
const link = "border-brand text-brand hover:bg-brand hover:text-surface";
const off = "border-line text-ink-muted";

/** Précédent, première, voisines, dernière, suivant. */
export default function Pagination({ page, totalPages }: { page: number; totalPages: number }) {
  if (totalPages < 2) return null;
  const pages = [...new Set([1, page - 1, page, page + 1, totalPages])].filter((p) => p >= 1 && p <= totalPages);
  const step = (target: number, label: string, enabled: boolean) =>
    enabled ? (
      <Link href={pageHref(target)} prefetch={false} className={clsx(item, link)}>{label}</Link>
    ) : (
      <span aria-disabled="true" className={clsx(item, off)}>{label}</span>
    );
  return (
    <nav aria-label="Pagination des actualités" className="mt-fi-64 flex flex-wrap items-center justify-center gap-2">
      {step(page - 1, "Précédent", page > 1)}
      {pages.map((p, i) => (
        <span key={p} className="contents">
          {i > 0 && p - pages[i - 1] > 1 && <span aria-hidden="true">…</span>}
          {p === page ? (
            <span aria-current="page" className={clsx(item, "border-brand bg-brand text-surface")}>{p}</span>
          ) : (
            <Link href={pageHref(p)} prefetch={false} className={clsx(item, link)} aria-label={`Page ${p}`}>{p}</Link>
          )}
        </span>
      ))}
      {step(page + 1, "Suivant", page < totalPages)}
    </nav>
  );
}
