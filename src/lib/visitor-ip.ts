import { isIP } from "node:net";

/**
 * En-tête `X-Forwarded-For` à transmettre à l'API, pour que sa limite de débit s'applique au
 * visiteur et non au serveur du site.
 *
 * Le visiteur peut écrire ce qu'il veut au début de cet en-tête : seule l'entrée ajoutée par
 * notre proxy est fiable, comptée depuis la fin. `TRUSTED_PROXY_HOPS` = nombre de proxys de
 * confiance devant le site. Absent ou 0 : rien n'est transmis (on ne peut pas savoir).
 */
export function visitorHeaders(incoming: Headers): Record<string, string> {
  const hops = Number(process.env.TRUSTED_PROXY_HOPS ?? 0);
  if (!Number.isInteger(hops) || hops < 1) return {};
  const chain = incoming.get("x-forwarded-for")?.split(",") ?? [];
  const ip = chain.at(-hops)?.trim();
  return ip && isIP(ip) ? { "X-Forwarded-For": ip } : {};
}
