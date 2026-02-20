import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/hero.jpg';

export default function Hero() {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => cardRef.current?.classList.add('revealed'), 150);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-end pb-16 md:pb-24">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Studio di psicologia luminoso e accogliente a Roma"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, hsl(var(--background)) 0%, hsl(var(--background) / 0.5) 40%, transparent 100%)'
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div
          ref={cardRef}
          className="stagger rounded-2xl p-8 md:p-12 max-w-xl shadow-xl"
          style={{ background: 'hsl(var(--card) / 0.92)', backdropFilter: 'blur(12px)' }}
        >
          <p className="text-sm font-medium text-accent tracking-widest uppercase mb-3">
            Psicologa a Roma
          </p>
          <h1 className="font-serif text-3xl md:text-5xl font-semibold text-foreground mb-4 leading-tight">
            Dott.ssa Anita Panzuto
          </h1>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Uno spazio sicuro dove esplorare i tuoi pensieri, affrontare le difficoltà
            e riscoprire le tue risorse interiori.
          </p>
          <Link to="/contatti" className="btn-accent">
            Prenota un colloquio
          </Link>
        </div>
      </div>
    </section>
  );
}
