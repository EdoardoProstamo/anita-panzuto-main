import { Link } from 'react-router-dom';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import service1 from '@/assets/service-1.jpg';
import service2 from '@/assets/service-2.jpg';
import service3 from '@/assets/service-3.jpg';
import service4 from '@/assets/service-4.jpg';
import service5 from '@/assets/service-5.jpg';

const services = [
  { title: 'Supporto psicologico', tag: 'Individuale', image: service1, description: 'Un percorso di ascolto e sostegno per affrontare momenti di difficoltà.' },
  { title: 'Colloqui individuali', tag: 'In studio', image: service2, description: 'Incontri personalizzati per esplorare le proprie emozioni in un ambiente protetto.' },
  { title: 'Gestione ansia e stress', tag: 'Benessere', image: service3, description: 'Strategie concrete per ritrovare calma e equilibrio nella quotidianità.' },
  { title: 'Crescita personale', tag: 'Sviluppo', image: service4, description: 'Percorsi per valorizzare le proprie risorse e raggiungere obiettivi personali.' },
  { title: 'Consulenza psicologica', tag: 'Consulenza', image: service5, description: 'Orientamento professionale per comprendere e affrontare situazioni complesse.' },
];

export default function ServicesPreview() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className="scroll-reveal py-20 md:py-28">
      <div className="container mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
            I miei servizi
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Ogni percorso è pensato per rispondere alle tue esigenze specifiche, con professionalità e riservatezza.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, i) => (
            <article
              key={service.title}
              className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="image-card aspect-[4/3]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <span className="inline-block text-xs font-medium tracking-wide uppercase text-accent bg-accent/10 rounded-full px-3 py-1 mb-3">
                  {service.tag}
                </span>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/servizi" className="btn-outline-primary">
            Scopri tutti i servizi
          </Link>
        </div>
      </div>
    </section>
  );
}
