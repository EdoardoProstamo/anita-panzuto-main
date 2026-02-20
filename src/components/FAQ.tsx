import { useState } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Come si svolge il primo colloquio?',
    answer: 'Il primo colloquio è un incontro conoscitivo in cui esploriamo insieme la tua situazione, le tue esigenze e gli obiettivi che vorresti raggiungere. Non c\'è alcun obbligo di proseguire il percorso.'
  },
  {
    question: 'Quanto dura un percorso psicologico?',
    answer: 'La durata varia in base alle esigenze individuali. Alcuni percorsi possono durare poche settimane, altri diversi mesi. La frequenza e la durata vengono concordate insieme.'
  },
  {
    question: 'È necessaria la prescrizione medica?',
    answer: 'No, non è necessaria alcuna prescrizione medica per rivolgersi a uno psicologo. Puoi contattarmi direttamente per fissare un appuntamento.'
  },
  {
    question: 'Come posso prenotare un appuntamento?',
    answer: 'Puoi prenotare telefonicamente al numero +39 347 663 5785 oppure scrivendo un\'email a anitapanzuto96@gmail.com. Ti risponderò il prima possibile.'
  },
  {
    question: 'I colloqui sono riservati?',
    answer: 'Assolutamente sì. La riservatezza è un principio fondamentale della professione. Tutto ciò che viene condiviso durante i colloqui è strettamente confidenziale, nel rispetto del Codice Deontologico degli Psicologi.'
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-border">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left group"
        aria-expanded={open}
      >
        <span className="font-serif text-base font-medium text-foreground pr-4">{question}</span>
        <ChevronDown
          size={20}
          className="text-muted-foreground shrink-0 transition-transform duration-250"
          style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
        />
      </button>
      <div
        className="overflow-hidden transition-all duration-300 ease-out"
        style={{
          maxHeight: open ? '200px' : '0px',
          opacity: open ? 1 : 0,
        }}
      >
        <p className="text-sm text-muted-foreground leading-relaxed pb-5">{answer}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className="scroll-reveal py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-6 max-w-2xl">
        <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-10 text-center">
          Domande frequenti
        </h2>

        <div>
          {faqs.map(faq => (
            <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}
