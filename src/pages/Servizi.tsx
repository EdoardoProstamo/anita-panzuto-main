import { useEffect, useRef } from 'react';
import service1 from '@/assets/service-1.jpg';
import service2 from '@/assets/service-2.jpg';
import service3 from '@/assets/service-3.jpg';
import service4 from '@/assets/service-4.jpg';
import service5 from '@/assets/service-5.jpg';
import infoImage from '@/assets/info.jpg';

const services = [
  {
    title: 'Supporto psicologico',
    image: service1,
    tags: ['Individuale', 'In studio'],
    description: 'Il supporto psicologico è un percorso di ascolto empatico e non giudicante, pensato per chi attraversa un momento di difficoltà emotiva. Attraverso colloqui strutturati, lavoriamo insieme per comprendere le cause del disagio e individuare strategie efficaci per affrontarlo.',
  },
  {
    title: 'Colloqui individuali',
    image: service2,
    tags: ['In studio', 'Su appuntamento'],
    description: 'I colloqui individuali offrono uno spazio protetto e riservato in cui esplorare i propri vissuti, emozioni e relazioni. Ogni incontro è un\'opportunità per approfondire la conoscenza di sé e lavorare verso un maggiore equilibrio interiore.',
  },
  {
    title: 'Gestione ansia e stress',
    image: service3,
    tags: ['Benessere', 'Tecniche pratiche'],
    description: 'L\'ansia e lo stress possono influire significativamente sulla qualità della vita. Attraverso tecniche validate e un approccio personalizzato, imparerai a riconoscere i segnali del tuo corpo e a sviluppare risorse per gestire le situazioni più impegnative.',
  },
  {
    title: 'Percorsi di crescita personale',
    image: service4,
    tags: ['Sviluppo', 'Obiettivi'],
    description: 'I percorsi di crescita personale sono pensati per chi desidera sviluppare le proprie potenzialità, migliorare la consapevolezza di sé e raggiungere obiettivi significativi nella propria vita personale e professionale.',
  },
  {
    title: 'Consulenza psicologica',
    image: service5,
    tags: ['Consulenza', 'Orientamento'],
    description: 'La consulenza psicologica offre un supporto mirato per affrontare situazioni specifiche: difficoltà relazionali, scelte importanti, cambiamenti di vita. È un intervento breve e focalizzato, orientato alla comprensione e alla soluzione.',
  },
];

function ServiceSection({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const isEven = index % 2 === 0;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('revealed'); observer.unobserve(el); } },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={`scroll-reveal py-16 md:py-20 ${index % 2 === 1 ? 'bg-secondary' : ''}`}
    >
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className={`image-card aspect-[4/3] ${!isEven ? 'lg:order-2' : ''}`}>
            <img src={service.image} alt={service.title} className="w-full h-full object-cover rounded-2xl" loading="lazy" />
          </div>
          <div className={!isEven ? 'lg:order-1' : ''}>
            <div className="flex flex-wrap gap-2 mb-4">
              {service.tags.map(tag => (
                <span key={tag} className="text-xs font-medium tracking-wide uppercase text-accent bg-accent/10 rounded-full px-3 py-1">
                  {tag}
                </span>
              ))}
            </div>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-4">{service.title}</h2>
            <p className="text-muted-foreground leading-relaxed">{service.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Servizi() {
  return (
    <div className="pt-24">
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-6">I miei servizi</h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Offro percorsi personalizzati di supporto psicologico a Roma, con un approccio empatico e professionale orientato al benessere della persona.
          </p>
        </div>
      </section>

      {services.map((service, i) => (
        <ServiceSection key={service.title} service={service} index={i} />
      ))}

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="image-card aspect-square max-w-sm mx-auto lg:mx-0">
              <img src={infoImage} alt="Dettaglio rilassante dello studio" className="w-full h-full object-cover rounded-2xl" loading="lazy" />
            </div>
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-4">Un approccio su misura</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Ogni persona è unica, e così ogni percorso. Il mio approccio integra diverse metodologie per offrire un supporto realmente calibrato sulle tue esigenze, i tuoi tempi e i tuoi obiettivi.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                La riservatezza, il rispetto e l'assenza di giudizio sono i pilastri del mio lavoro. Il mio studio a Roma è uno spazio sicuro dove poter essere sé stessi.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
