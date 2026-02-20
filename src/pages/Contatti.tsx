import { useScrollReveal } from '@/hooks/useScrollReveal';
import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import studioImage from '@/assets/studio.jpg';

export default function Contatti() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <div className="pt-24">
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-6">
            Contatti
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Per informazioni o per prenotare un colloquio, non esitare a contattarmi.
            Sarò felice di rispondere alle tue domande.
          </p>
        </div>
      </section>

      <section ref={ref} className="scroll-reveal pb-20 md:pb-28">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div className="space-y-8">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin size={18} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-1">Indirizzo</h3>
                  <address className="not-italic text-muted-foreground text-sm leading-relaxed">
                    Via Fanfulla da Lodi, 90<br />
                    Roma (RM), Italia
                  </address>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone size={18} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-1">Telefono</h3>
                  <a href="tel:+393476635785" className="text-muted-foreground text-sm hover:text-primary transition-colors duration-200">
                    +39 347 663 5785
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail size={18} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-1">Email</h3>
                  <a href="mailto:anitapanzuto96@gmail.com" className="text-muted-foreground text-sm hover:text-primary transition-colors duration-200">
                    anitapanzuto96@gmail.com
                  </a>
                </div>
              </div>

              <div className="pt-4">
                <a
                  href="https://www.google.com/maps/place/Psicologa+Roma+-+Dott.ssa+Anita+Panzuto/@41.8883294,12.5255573,17z/data=!3m1!4b1!4m6!3m5!1s0x132f63722b42e02f:0xf7f3641ad381f1a1!8m2!3d41.8883295!4d12.5304282!16s%2Fg%2F11yjrv1gxk?entry=ttu&g_ep=EgoyMDI2MDIxOC4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-accent inline-flex gap-2"
                >
                  <ExternalLink size={16} />
                  Apri in Google Maps
                </a>
              </div>
            </div>

            <div className="image-card aspect-[4/3]">
              <img
                src={studioImage}
                alt="Studio della Dott.ssa Panzuto a Roma"
                className="w-full h-full object-cover rounded-2xl"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
