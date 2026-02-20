import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useHeaderScroll } from '@/hooks/useHeaderScroll';
import { Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Servizi', path: '/servizi' },
  { label: 'Contatti', path: '/contatti' },
];

export default function Header() {
  const scrolled = useHeaderScroll();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className={`header-base ${scrolled ? 'header-solid' : 'header-transparent'}`}>
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <Link to="/" className="font-serif text-xl font-semibold text-foreground tracking-tight">
          Dott.ssa Anita Panzuto
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link text-sm font-medium tracking-wide ${
                location.pathname === item.path ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          className="md:hidden text-foreground p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Apri menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-border" style={{ background: 'hsl(var(--background) / 0.98)', backdropFilter: 'blur(8px)' }}>
          <nav className="container mx-auto px-6 py-4 flex flex-col gap-4">
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium py-1 ${
                  location.pathname === item.path ? 'text-primary' : 'text-muted-foreground'
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
