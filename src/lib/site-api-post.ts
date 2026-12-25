/**
 * Envoi d'un formulaire à l'API, directement depuis le navigateur et sans cookies. L'API doit
 * autoriser l'origine du site (CORS), y compris sur ses refus, et compte sa limite de débit
 * d'après l'adresse du visiteur.
 */
const TIMEOUT_MS = 10_000;

/** `null` : API non configurée, ou aucune réponse lisible (réseau, CORS, délai dépassé). */
export async function postToSiteApi(
  path: string,
  body: BodyInit,
  { contentType, timeoutMs = TIMEOUT_MS }: { contentType?: string; timeoutMs?: number } = {},
): Promise<Response | null> {
  // Écrite en toutes lettres : Next la remplace par sa valeur à la construction du site.
  const base = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");
  if (!base) return null;
  try {
    return await fetch(`${base}/public/site${path}`, {
      method: "POST",
      body,
      credentials: "omit",
      cache: "no-store",
      redirect: "error",
      headers: contentType ? { "Content-Type": contentType } : undefined,
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch {
    return null;
  }
}
