/**
 * Envoi d'un formulaire à l'API, depuis le serveur du site uniquement. Le secret partagé ne va
 * jamais au navigateur ; il permet à l'API de compter sa limite de débit par visiteur.
 */
import { headers } from "next/headers";
import { siteApiUrl } from "./site-api";
import { visitorIp } from "./visitor-ip";

const TIMEOUT_MS = 10_000;

async function senderHeaders(): Promise<Record<string, string>> {
  const secret = process.env.SITE_API_SECRET;
  const ip = visitorIp(await headers());
  return secret && ip ? { "X-Site-Secret": secret, "X-Visitor-IP": ip } : {};
}

/** `null` : rien n'est parti ou aucune réponse reçue. Ne journalise jamais le contenu envoyé. */
export async function postToSiteApi(
  path: string,
  body: BodyInit,
  { contentType, timeoutMs = TIMEOUT_MS }: { contentType?: string; timeoutMs?: number } = {},
): Promise<Response | null> {
  try {
    const res = await fetch(siteApiUrl(path), {
      method: "POST",
      body,
      cache: "no-store",
      redirect: "error",
      headers: { ...(contentType && { "Content-Type": contentType }), ...(await senderHeaders()) },
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) console.error(`[envoi] API ${res.status} sur "${path}"`);
    return res;
  } catch (error) {
    console.error(`[envoi] API injoignable sur "${path}" :`, error instanceof Error ? error.message : error);
    return null;
  }
}
