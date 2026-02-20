import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Star } from 'lucide-react';

const GOOGLE_REVIEWS_URL = 'https://www.google.com/search?sca_esv=cb1b165258e401e5&sxsrf=ANbL-n4eE1zrGkXnIx4mOXSWO7sotCk-DA:1771575788353&q=Psicologa+Roma+-+Dott.ssa+Anita+Panzuto,+Via+Fanfulla+da+Lodi,+Roma,+RM&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOYt8RRG-z49O5aukwKQ_xLfi6v6WPHbGwKinhZ3_w_r0h1LosDN4lQMSMVAxYaOBFpN9ilU%3D&uds=ALYpb_lz9sHas_YdciK4VbgD6MWiXheS_zpLTEHnjk2XVKRmpalk2yQylbYnyTl8HGwhf7-Abrpnj0eEPKq8TPA_jWiPQhQ_ROto-qBdIRkWTeruxm3gcftawPWrJRofWSCHR4hoQGhj52YxjwMJaXJqlHpOeKxjr7kPMTQrtKD3hPAF5UIrtl0&sa=X&ved=2ahUKEwiJwrqM0ueSAxWQ-LsIHc88AXwQ3PALegQILRAF&biw=1528&bih=732&dpr=1.25';

export default function Reviews() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className="scroll-reveal py-20 md:py-28">
      <div className="container mx-auto px-6 text-center max-w-2xl">
        <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-8">
          Valutazioni dei pazienti
        </h2>

        <p className="text-muted-foreground mb-6">
          La fiducia dei pazienti è il risultato più importante
        </p>

        <div className="flex justify-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={28} className="fill-accent text-accent" />
          ))}
        </div>

        <p className="text-2xl font-semibold text-foreground mb-2">4.9 / 5</p>

        <p className="text-sm text-muted-foreground mb-10">
          Basato sulle recensioni verificate dei pazienti
        </p>

        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline-primary"
        >
          Leggi le recensioni su Google
        </a>
      </div>
    </section>
  );
}
