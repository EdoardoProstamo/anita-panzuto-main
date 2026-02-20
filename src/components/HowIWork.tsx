import { useScrollReveal } from '@/hooks/useScrollReveal';
import studioImage from '@/assets/studio.jpg';

const steps = [
  { number: '01', title: 'Primo contatto', description: 'Mi contatti telefonicamente o via email per fissare un primo appuntamento conoscitivo.' },
  { number: '02', title: 'Colloquio iniziale', description: 'Durante il primo incontro esploriamo insieme la tua situazione e definiamo gli obiettivi del percorso.' },
  { number: '03', title: 'Percorso personalizzato', description: 'Costruiamo un percorso su misura, con incontri regolari e strumenti adatti alle tue esigenze.' },
];

export default function HowIWork() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className="scroll-reveal py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="image-card aspect-square max-w-md mx-auto lg:mx-0">
            <img
              src={studioImage}
              alt="Studio professionale della Dott.ssa Panzuto a Roma"
              className="w-full h-full object-cover rounded-2xl"
              loading="lazy"
            />
          </div>

          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-10">
              Come lavoro
            </h2>

            <div className="space-y-8">
              {steps.map(step => (
                <div key={step.number} className="flex gap-5">
                  <span className="text-3xl font-serif font-bold text-primary/30 shrink-0 leading-none mt-1">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-foreground mb-1">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
