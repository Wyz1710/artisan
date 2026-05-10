import { Link } from 'react-router';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: 'var(--color-dark-chocolate)' }}>
      <div className="px-8 py-24">
        {/* Top Section - Brand and Newsletter */}
        <div className="max-w-[1600px] mx-auto mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">
            <div>
              <h3 className="text-4xl mb-4" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-cream)' }}>
                HDtraps
              </h3>
              <p className="text-sm leading-relaxed max-w-md" style={{ color: 'var(--color-taupe)' }}>
                Handcrafted leather goods with a deep focus on premium watch straps.
                Each piece is made with precision and care using traditional techniques.
              </p>
            </div>
            <div>
              <h4 className="text-sm uppercase tracking-wider mb-6" style={{ color: 'var(--color-sandy-beige)' }}>
                Newsletter
              </h4>
              <p className="text-sm mb-6" style={{ color: 'var(--color-taupe)' }}>
                Subscribe to receive updates about new collections and exclusive offers.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-transparent border text-sm focus:outline-none"
                  style={{ borderColor: 'var(--color-taupe)', color: 'var(--color-cream)' }}
                />
                <button
                  className="px-6 py-3 text-sm uppercase tracking-wider transition-opacity hover:opacity-70"
                  style={{ backgroundColor: 'var(--color-cream)', color: 'var(--color-dark-chocolate)' }}
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pt-16 border-t" style={{ borderColor: 'rgba(141, 122, 101, 0.3)' }}>
            <div>
              <h4 className="text-xs uppercase tracking-wider mb-6" style={{ color: 'var(--color-sandy-beige)' }}>
                Shop
              </h4>
              <ul className="space-y-3">
                <li>
                  <Link to="/products/straps-high-end" className="text-sm transition-opacity hover:opacity-70" style={{ color: 'var(--color-taupe)' }}>
                    Premium Straps
                  </Link>
                </li>
                <li>
                  <Link to="/products/straps-clearance" className="text-sm transition-opacity hover:opacity-70" style={{ color: 'var(--color-taupe)' }}>
                    Clearance
                  </Link>
                </li>
                <li>
                  <Link to="/products/handbag" className="text-sm transition-opacity hover:opacity-70" style={{ color: 'var(--color-taupe)' }}>
                    Handbags
                  </Link>
                </li>
                <li>
                  <Link to="/products/belt" className="text-sm transition-opacity hover:opacity-70" style={{ color: 'var(--color-taupe)' }}>
                    Belts
                  </Link>
                </li>
                <li>
                  <Link to="/products/wallet" className="text-sm transition-opacity hover:opacity-70" style={{ color: 'var(--color-taupe)' }}>
                    Wallets
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-wider mb-6" style={{ color: 'var(--color-sandy-beige)' }}>
                Help
              </h4>
              <ul className="space-y-3">
                <li>
                  <Link to="/help/strap-size" className="text-sm transition-opacity hover:opacity-70" style={{ color: 'var(--color-taupe)' }}>
                    Sizing Guide
                  </Link>
                </li>
                <li>
                  <Link to="/help/buckle-clasp" className="text-sm transition-opacity hover:opacity-70" style={{ color: 'var(--color-taupe)' }}>
                    Hardware Options
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-sm transition-opacity hover:opacity-70" style={{ color: 'var(--color-taupe)' }}>
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-wider mb-6" style={{ color: 'var(--color-sandy-beige)' }}>
                About
              </h4>
              <ul className="space-y-3">
                <li>
                  <Link to="/blog" className="text-sm transition-opacity hover:opacity-70" style={{ color: 'var(--color-taupe)' }}>
                    Journal
                  </Link>
                </li>
                <li>
                  <a href="#" className="text-sm transition-opacity hover:opacity-70" style={{ color: 'var(--color-taupe)' }}>
                    Our Workshop
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm transition-opacity hover:opacity-70" style={{ color: 'var(--color-taupe)' }}>
                    Craftsmanship
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-wider mb-6" style={{ color: 'var(--color-sandy-beige)' }}>
                Connect
              </h4>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-sm transition-opacity hover:opacity-70" style={{ color: 'var(--color-taupe)' }}>
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm transition-opacity hover:opacity-70" style={{ color: 'var(--color-taupe)' }}>
                    Facebook
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm transition-opacity hover:opacity-70" style={{ color: 'var(--color-taupe)' }}>
                    Pinterest
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="max-w-[1600px] mx-auto pt-12 border-t flex flex-col md:flex-row justify-between items-center gap-6" style={{ borderColor: 'rgba(141, 122, 101, 0.3)' }}>
          <p className="text-xs" style={{ color: 'var(--color-taupe)' }}>
            © 2026 HDtraps. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs transition-opacity hover:opacity-70" style={{ color: 'var(--color-taupe)' }}>
              Privacy Policy
            </a>
            <a href="#" className="text-xs transition-opacity hover:opacity-70" style={{ color: 'var(--color-taupe)' }}>
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
