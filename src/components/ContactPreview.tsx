import { Link } from 'react-router-dom';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import ctaImage from '@/assets/cta.jpg';

export default function ContactPreview() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className="scroll-reveal relative py-24 md:py-32">
      <div className="absolute inset-0">
        <img
          src={ctaImage}
          alt="Ambiente accogliente dello studio"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'hsl(var(--foreground) / 0.55)' }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-4" style={{ color: 'hsl(0 0% 100%)' }}>
          Inizia il tuo percorso
        </h2>
        <p className="text-lg mb-8 max-w-lg mx-auto" style={{ color: 'hsl(0 0% 100% / 0.85)' }}>
          Il primo passo è il più importante. Contattami per un colloquio conoscitivo senza impegno.
        </p>
        <Link to="/contatti" className="btn-accent text-base px-8 py-4">
          Contattami ora
        </Link>
      </div>
    </section>
  );
}
