export default function Privacy() {
  return (
    <div className="pt-24">
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-6 max-w-3xl">
          <h1 className="font-serif text-4xl font-semibold text-foreground mb-10">
            Privacy Policy
          </h1>

          <div className="prose-custom space-y-6 text-muted-foreground text-sm leading-relaxed">
            <div>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-3">Titolare del trattamento</h2>
              <p>
                Dott.ssa Anita Panzuto – Psicologa<br />
                Via Fanfulla da Lodi, 90 – Roma (RM), Italia<br />
                Email: anitapanzuto96@gmail.com<br />
                Telefono: +39 347 663 5785<br />
                P.IVA: DA INSERIRE
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-3">Tipologie di dati raccolti</h2>
              <p>
                Il presente sito web non raccoglie dati personali degli utenti in modo diretto.
                Non sono presenti form di contatto, sistemi di registrazione o strumenti di tracciamento.
                I dati di navigazione (indirizzo IP, orari di accesso, pagine visitate) possono essere
                raccolti automaticamente dal server di hosting per finalità tecniche e di sicurezza.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-3">Finalità del trattamento</h2>
              <p>
                I dati eventualmente raccolti sono trattati esclusivamente per garantire il corretto
                funzionamento del sito web e per finalità di sicurezza informatica, nel rispetto
                della normativa vigente in materia di protezione dei dati personali.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-3">Base giuridica</h2>
              <p>
                Il trattamento dei dati si fonda sul legittimo interesse del Titolare a garantire
                il funzionamento e la sicurezza del sito web, ai sensi dell'art. 6, par. 1, lett. f)
                del Regolamento UE 2016/679 (GDPR).
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-3">Diritti dell'interessato</h2>
              <p>
                Ai sensi degli artt. 15-22 del GDPR, l'utente ha diritto di accedere ai propri dati,
                richiederne la rettifica o la cancellazione, limitare il trattamento, opporsi allo stesso
                e richiedere la portabilità dei dati. Per esercitare tali diritti è possibile contattare
                il Titolare del trattamento all'indirizzo email sopra indicato.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-3">Modifiche alla presente policy</h2>
              <p>
                Il Titolare si riserva il diritto di apportare modifiche alla presente Privacy Policy
                in qualsiasi momento. Si consiglia di consultare periodicamente questa pagina.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
