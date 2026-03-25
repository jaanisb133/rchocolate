import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prodOpen, setProdOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-chocolate-800 border border-chocolate-600/30 rounded flex items-center justify-center">
              <span className="font-serif text-gold-400 text-xl italic">R</span>
            </div>
            <span className="text-white font-serif text-lg tracking-wide">R Chocolate</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className={`text-sm tracking-[0.15em] uppercase transition-colors ${
                isActive('/') ? 'text-gold-400' : 'text-gray-300 hover:text-gold-400'
              }`}
            >
              Sākums
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setProdOpen(true)}
              onMouseLeave={() => setProdOpen(false)}
            >
              <Link
                to="/produkcija"
                className={`text-sm tracking-[0.15em] uppercase transition-colors flex items-center gap-1 ${
                  location.pathname.startsWith('/produkcija') ? 'text-gold-400' : 'text-gray-300 hover:text-gold-400'
                }`}
              >
                Produkcija
                <ChevronDown className="w-3 h-3" />
              </Link>
              {prodOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-[#1a1a1a] border border-white/10 rounded-lg shadow-2xl py-2">
                  <Link to="/produkcija/trifeles" className="block px-4 py-2.5 text-sm text-gray-300 hover:text-gold-400 hover:bg-white/5 transition-colors">
                    Trifeles
                  </Link>
                  <Link to="/produkcija/sokolades-tafeles" className="block px-4 py-2.5 text-sm text-gray-300 hover:text-gold-400 hover:bg-white/5 transition-colors">
                    Šokolādes tāfeles
                  </Link>
                  <Link to="/produkcija/davanu-komplekti" className="block px-4 py-2.5 text-sm text-gray-300 hover:text-gold-400 hover:bg-white/5 transition-colors">
                    Dāvanu komplekti
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/par-mums"
              className={`text-sm tracking-[0.15em] uppercase transition-colors ${
                isActive('/par-mums') ? 'text-gold-400' : 'text-gray-300 hover:text-gold-400'
              }`}
            >
              Par mums
            </Link>

            <Link
              to="/kontakti"
              className={`text-sm tracking-[0.15em] uppercase transition-colors ${
                isActive('/kontakti') ? 'text-gold-400' : 'text-gray-300 hover:text-gold-400'
              }`}
            >
              Kontakti
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0a0a0a] border-t border-white/5 px-6 py-6 space-y-4">
          <Link to="/" onClick={() => setMobileOpen(false)} className="block text-sm tracking-[0.15em] uppercase text-gray-300 hover:text-gold-400">
            Sākums
          </Link>
          <Link to="/produkcija" onClick={() => setMobileOpen(false)} className="block text-sm tracking-[0.15em] uppercase text-gray-300 hover:text-gold-400">
            Produkcija
          </Link>
          <Link to="/produkcija/trifeles" onClick={() => setMobileOpen(false)} className="block text-sm tracking-[0.15em] uppercase text-gray-400 hover:text-gold-400 pl-4">
            Trifeles
          </Link>
          <Link to="/produkcija/sokolades-tafeles" onClick={() => setMobileOpen(false)} className="block text-sm tracking-[0.15em] uppercase text-gray-400 hover:text-gold-400 pl-4">
            Šokolādes tāfeles
          </Link>
          <Link to="/produkcija/davanu-komplekti" onClick={() => setMobileOpen(false)} className="block text-sm tracking-[0.15em] uppercase text-gray-400 hover:text-gold-400 pl-4">
            Dāvanu komplekti
          </Link>
          <Link to="/par-mums" onClick={() => setMobileOpen(false)} className="block text-sm tracking-[0.15em] uppercase text-gray-300 hover:text-gold-400">
            Par mums
          </Link>
          <Link to="/kontakti" onClick={() => setMobileOpen(false)} className="block text-sm tracking-[0.15em] uppercase text-gray-300 hover:text-gold-400">
            Kontakti
          </Link>
        </div>
      )}
    </nav>
  );
}
