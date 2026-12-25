import { isIP } from "node:net";

/**
 * Adresse du visiteur, pour que les limites de débit de l'API s'appliquent à lui et non au
 * serveur du site. `null` quand on ne peut pas la connaître avec certitude.
 *
 * Sur Vercel (`VERCEL=1`), `X-Forwarded-For` est réécrit par la plateforme : sa première valeur
 * est le visiteur. Ailleurs, le visiteur peut écrire ce qu'il veut au début de cet en-tête :
 * seule l'entrée ajoutée par notre proxy est fiable, comptée depuis la fin.
 * `TRUSTED_PROXY_HOPS` = nombre de proxys de confiance devant le site ; absent ou 0 : rien.
 */
export function visitorIp(incoming: Headers): string | null {
  const chain = incoming.get("x-forwarded-for")?.split(",") ?? [];
  let ip: string | undefined;
  if (process.env.VERCEL === "1") ip = chain[0]?.trim();
  else {
    const hops = Number(process.env.TRUSTED_PROXY_HOPS ?? 0);
    if (Number.isInteger(hops) && hops >= 1) ip = chain.at(-hops)?.trim();
  }
  return ip && isIP(ip) ? ip : null;
}

/**
 * Lectures publiques : l'API n'y accepte que `X-Forwarded-For`, et ne le croit que si le site
 * est lui-même un de ses proxys de confiance (appel direct, sans autre proxy entre les deux).
 */
export function visitorHeaders(incoming: Headers): Record<string, string> {
  const ip = visitorIp(incoming);
  return ip ? { "X-Forwarded-For": ip } : {};
}
