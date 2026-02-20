import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-secondary py-16">
      <div className="container mx-auto px-6 flex justify-center">
        <div className="bg-card rounded-2xl shadow-lg p-8 md:p-12 max-w-lg w-full text-center">
          <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
            Dott.ssa Anita Panzuto
          </h3>
          <p className="text-sm text-muted-foreground mb-4">Psicologa</p>

          <address className="not-italic text-sm text-muted-foreground mb-4 leading-relaxed">
            Via Fanfulla da Lodi, 90 – Roma (RM), Italia
          </address>

          <p className="text-sm text-muted-foreground mb-1">
            <a href="tel:+393476635785" className="hover:text-primary transition-colors duration-200">
              +39 347 663 5785
            </a>
          </p>
          <p className="text-sm text-muted-foreground mb-6">
            <a href="mailto:anitapanzuto96@gmail.com" className="hover:text-primary transition-colors duration-200">
              anitapanzuto96@gmail.com
            </a>
          </p>

          <p className="text-xs text-muted-foreground mb-6">P.IVA: DA INSERIRE</p>

          <div className="flex justify-center gap-4 text-xs text-muted-foreground">
            <Link to="/privacy" className="hover:text-primary transition-colors duration-200">
              Privacy Policy
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/cookie" className="hover:text-primary transition-colors duration-200">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
