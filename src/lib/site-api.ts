/** API publique du site, lectures côté serveur uniquement. `API_URL` inclut le préfixe `/api`. */
export function siteApiUrl(path: string): string {
  const base = process.env.API_URL?.replace(/\/+$/, "");
  if (!base) throw new Error("API_URL n’est pas définie");
  return `${base}/public/site${path}`;
}
