import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { Search, ShoppingCart, User, ChevronDown } from 'lucide-react';

const leatherTypes = [
  'Ostrich Leg',
  'Barenia Leather',
  'Buttero Leather',
  'Canvas Leather',
  'Togo Leather',
  'Saffiano Leather',
  'Beaver Tail',
  'Python',
  'Toad/Frog',
  'Crocodile/Alligator',
  'Lizard',
  'Stingray',
  'Snake'
];

export default function Navigation() {
  const [isProductMenuOpen, setIsProductMenuOpen] = useState(false);
  const [isStrapsMenuOpen, setIsStrapsMenuOpen] = useState(false);
  const [isLeatherMenuOpen, setIsLeatherMenuOpen] = useState(false);
  const [isHelpMenuOpen, setIsHelpMenuOpen] = useState(false);

  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsProductMenuOpen(false);
        setIsStrapsMenuOpen(false);
        setIsLeatherMenuOpen(false);
        setIsHelpMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav ref={navRef} className="fixed top-0 left-0 right-0 z-[100] bg-gradient-to-b from-black/30 to-transparent">
      <div className="mx-auto px-8 py-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-xl tracking-[0.2em]" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-cream)' }}>
            HDtraps
          </Link>

          {/* Main Navigation */}
          <div className="flex items-center gap-12">
            <Link to="/" className="text-sm tracking-wide hover:opacity-60 transition-opacity" style={{ color: 'var(--color-cream)' }}>
              Home
            </Link>

            {/* Product Menu */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsProductMenuOpen(!isProductMenuOpen);
                  setIsHelpMenuOpen(false);
                  if (!isProductMenuOpen) {
                    setIsStrapsMenuOpen(false);
                    setIsLeatherMenuOpen(false);
                  }
                }}
                className="text-sm tracking-wide hover:opacity-60 transition-opacity flex items-center gap-1"
                style={{ color: 'var(--color-cream)' }}
              >
                Product
                <ChevronDown className={`w-3 h-3 transition-transform ${isProductMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {isProductMenuOpen && (
                <div className="absolute top-full left-0 mt-4 bg-background border border-border shadow-lg min-w-[240px]">
                  <Link
                    to="/products/handbag"
                    className="block px-6 py-4 text-sm hover:bg-muted transition-colors"
                  >
                    Handbag
                  </Link>
                  <Link
                    to="/products/belt"
                    className="block px-6 py-4 text-sm hover:bg-muted transition-colors"
                  >
                    Belt
                  </Link>
                  <Link
                    to="/products/wallet"
                    className="block px-6 py-4 text-sm hover:bg-muted transition-colors"
                  >
                    Wallet
                  </Link>
                  <Link
                    to="/products/watchroll"
                    className="block px-6 py-4 text-sm hover:bg-muted transition-colors"
                  >
                    Watchroll
                  </Link>

                  {/* Straps Sub-menu */}
                  <div className="relative">
                    <div
                      onClick={() => {
                        setIsStrapsMenuOpen(!isStrapsMenuOpen);
                        if (!isStrapsMenuOpen) {
                          setIsLeatherMenuOpen(false);
                        }
                      }}
                      className="px-6 py-4 text-sm hover:bg-muted transition-colors flex items-center justify-between cursor-pointer"
                    >
                      Straps
                      <ChevronDown className={`w-3 h-3 -rotate-90 transition-transform ${isStrapsMenuOpen ? 'rotate-0' : ''}`} />
                    </div>

                    {isStrapsMenuOpen && (
                      <div className="absolute left-full top-0 ml-1 bg-background border border-border shadow-lg min-w-[240px]">
                        <Link
                          to="/products/straps-high-end"
                          className="block px-6 py-4 text-sm hover:bg-muted transition-colors"
                        >
                          High-end strap
                        </Link>
                        <Link
                          to="/products/straps-clearance"
                          className="block px-6 py-4 text-sm hover:bg-muted transition-colors"
                        >
                          Clearance
                        </Link>

                        {/* Leather Types Sub-menu */}
                        <div className="relative">
                          <div
                            onClick={() => setIsLeatherMenuOpen(!isLeatherMenuOpen)}
                            className="px-6 py-4 text-sm hover:bg-muted transition-colors flex items-center justify-between cursor-pointer"
                          >
                            Strap by Leather Type
                            <ChevronDown className={`w-3 h-3 -rotate-90 transition-transform ${isLeatherMenuOpen ? 'rotate-0' : ''}`} />
                          </div>

                          {isLeatherMenuOpen && (
                            <div className="absolute left-full top-0 ml-1 bg-background border border-border shadow-lg min-w-[240px] max-h-[500px] overflow-y-auto">
                              {leatherTypes.map((leather) => (
                                <Link
                                  key={leather}
                                  to={`/products/straps-${leather.toLowerCase().replace(/\//g, '-')}`}
                                  className="block px-6 py-4 text-sm hover:bg-muted transition-colors"
                                >
                                  {leather}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <Link to="/contact" className="text-sm tracking-wide hover:opacity-60 transition-opacity" style={{ color: 'var(--color-cream)' }}>
              Contact
            </Link>

            {/* Help Menu */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsHelpMenuOpen(!isHelpMenuOpen);
                  setIsProductMenuOpen(false);
                }}
                className="text-sm tracking-wide hover:opacity-60 transition-opacity flex items-center gap-1"
                style={{ color: 'var(--color-cream)' }}
              >
                Help
                <ChevronDown className={`w-3 h-3 transition-transform ${isHelpMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {isHelpMenuOpen && (
                <div className="absolute top-full left-0 mt-4 bg-background border border-border shadow-lg min-w-[280px]">
                  <Link
                    to="/help/strap-size"
                    className="block px-6 py-4 text-sm hover:bg-muted transition-colors"
                  >
                    How to determine strap length and size
                  </Link>
                  <Link
                    to="/help/buckle-clasp"
                    className="block px-6 py-4 text-sm hover:bg-muted transition-colors"
                  >
                    Buckle and clasp
                  </Link>
                </div>
              )}
            </div>

            <Link to="/blog" className="text-sm tracking-wide hover:opacity-60 transition-opacity" style={{ color: 'var(--color-cream)' }}>
              Blog
            </Link>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-6">
            <button className="hover:opacity-60 transition-opacity" aria-label="Search" style={{ color: 'var(--color-cream)' }}>
              <Search className="w-5 h-5" />
            </button>
            <button className="hover:opacity-60 transition-opacity" aria-label="Account" style={{ color: 'var(--color-cream)' }}>
              <User className="w-5 h-5" />
            </button>
            <button className="hover:opacity-60 transition-opacity" aria-label="Cart" style={{ color: 'var(--color-cream)' }}>
              <ShoppingCart className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
