This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Variables d'environnement

| Variable | Rôle | Valeur par défaut |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL publique du site (sans slash final) : `metadataBase`, canonical, sitemap, JSON-LD | `https://fune.info` (provisoire, à remplacer par le domaine de production) |
| `NEXT_PUBLIC_ETERNITY_URL` | Lien externe « ETERNITY » du header | `https://example.com` (à fournir) |
| `API_URL` | Serveur seulement, lue à l'exécution. Adresse de l'API, préfixe `/api` compris : `http://127.0.0.1:3001/api` | aucune (actualités et offres s'affichent comme indisponibles, aucun envoi n'aboutit) |
| `SITE_API_SECRET` | Serveur seulement, jamais `NEXT_PUBLIC_`. Secret partagé avec l'API, envoyé avec les formulaires et les lectures (actualités, images, offres) pour que la limite de débit porte sur chaque visiteur. Pays et chiffres clés, mis en cache pour tous, ne l'envoient pas | aucune (les visiteurs partagent les limites) |
| `TRUSTED_PROXY_HOPS` | Serveur seulement. Nombre de proxys de confiance devant le site (`1` derrière un nginx qui ajoute `X-Forwarded-For`), pour transmettre l'adresse du visiteur à l'API. Inutile sur Vercel | `0` hors Vercel (rien n'est transmis : tous les visiteurs partagent la limite de débit) |

Les déploiements Vercel hors production (`VERCEL_ENV` ≠ `production`) renvoient un `robots.txt` qui interdit tout et une balise `noindex`.
