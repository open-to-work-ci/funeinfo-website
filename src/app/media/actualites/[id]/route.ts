import { publicApiUrl } from "@/lib/news-api";
import { visitorHeaders } from "@/lib/visitor-ip";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const TIMEOUT_MS = 10_000;

const failure = (status: number) => new Response(null, { status, headers: { "Cache-Control": "no-store" } });

/** Relais d'une image publiée. L'API seule décide qu'elle est visible ; son cache court est repris. */
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!UUID.test(id)) return failure(404);
  try {
    const res = await fetch(publicApiUrl(`/images/${id}`), {
      cache: "no-store",
      redirect: "error",
      headers: visitorHeaders(request.headers),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) return failure(res.status === 404 || res.status === 429 ? res.status : 502);
    return new Response(res.body, {
      headers: {
        "Content-Type": res.headers.get("content-type") ?? "application/octet-stream",
        "Cache-Control": res.headers.get("cache-control") ?? "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return failure(502);
  }
}
