import Button from "@/components/ui/button";
import Kicker from "@/components/ui/kicker";

/** Article inconnu ou dépublié. */
export default function ArticleNotFound() {
  return (
    <div className="flex min-h-[60svh] items-center bg-navy py-fi-64 text-surface">
      <div className="container-wide space-y-4">
        <Kicker>Erreur 404</Kicker>
        <h1 className="font-poppins text-section font-bold md:text-page md:leading-[3rem]">
          Article introuvable
        </h1>
        <p className="max-w-3xl text-lead">Cet article n’existe pas ou n’est plus en ligne.</p>
        <div className="flex flex-wrap gap-4 pt-fi-16">
          <Button href="/actualites" variant="primary">
            Toutes les actualités
          </Button>
          <Button href="/" variant="white">
            Retour à l’accueil
          </Button>
        </div>
      </div>
    </div>
  );
}
