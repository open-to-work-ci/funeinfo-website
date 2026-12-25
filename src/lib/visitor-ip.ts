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
 * En-têtes qui font compter la limite de débit de l'API par visiteur : le secret partagé et son
 * adresse, ensemble ou pas du tout. Serveur seulement ; à n'envoyer qu'à `API_URL`, sans suivre
 * de redirection.
 */
export function siteHeaders(incoming: Headers): Record<string, string> {
  const secret = process.env.SITE_API_SECRET;
  const ip = visitorIp(incoming);
  return secret && ip ? { "X-Site-Secret": secret, "X-Visitor-IP": ip } : {};
}

/**
 * Lectures faites pour un visiteur (actualités, images, offres). `X-Forwarded-For` reste le repli
 * sans secret : l'API ne le croit que si le site est lui-même un de ses proxys de confiance.
 *
 * Les pays et chiffres clés ne passent pas par ici : leur réponse est mise en cache pour tous les
 * visiteurs (voir `site-content.ts`), un en-tête par visiteur la découperait et rendrait chaque
 * page dynamique.
 */
export function visitorHeaders(incoming: Headers): Record<string, string> {
  const ip = visitorIp(incoming);
  return { ...(ip && { "X-Forwarded-For": ip }), ...siteHeaders(incoming) };
}
