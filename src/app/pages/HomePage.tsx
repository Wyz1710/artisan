import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import Slider from 'react-slick';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const heroImages = [
  {
    src: 'https://images.unsplash.com/photo-1766096847418-9a2ae64c9621?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxoYW5kbWFkZSUyMGxlYXRoZXIlMjBwcm9kdWN0cyUyMGFydGlzYW4lMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzc4MzkwOTkwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Handcrafted leather workspace'
  },
  {
    src: 'https://images.unsplash.com/photo-1603636489686-2ab6dc08fa8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Premium leather straps'
  },
  {
    src: 'https://images.unsplash.com/photo-1677466892001-91d1904b71bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Exotic leather collection'
  },
  {
    src: 'https://images.unsplash.com/photo-1771440047833-a4240531bb9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGxlYXRoZXIlMjBwcm9kdWN0cyUyMGFydGlzYW4lMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzc4MzkwOTkwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Handcrafted leather goods'
  }
];

export default function HomePage() {
  const sliderRef = useRef<Slider>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    fade: true,
    arrows: false,
    beforeChange: (current: number, next: number) => setCurrentSlide(next),
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Slider ref={sliderRef} {...sliderSettings}>
            {heroImages.map((image, index) => (
              <div key={index} className="relative h-screen">
                <ImageWithFallback
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </Slider>
        </div>

        {/* Welcome text on first slide */}
        {currentSlide === 0 && (
          <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
            <div className="text-center">
              <p className="text-sm tracking-[0.3em] uppercase mb-4" style={{ color: 'var(--color-cream)' }}>
                Welcome to our store
              </p>
              <h1 className="text-6xl tracking-[0.2em] uppercase" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-cream)' }}>
                HDtraps
              </h1>
            </div>
          </div>
        )}

        {/* Explore Collections Button - Bottom Left */}
        <div className="absolute bottom-12 left-12 z-30">
          <Link
            to="/products/straps-high-end"
            className="inline-block px-8 py-4 border text-sm uppercase tracking-widest transition-all hover:bg-white/10"
            style={{ borderColor: 'var(--color-cream)', color: 'var(--color-cream)' }}
          >
            Explore our collections
          </Link>
        </div>

        {/* Navigation Buttons - Bottom Right */}
        <div className="absolute bottom-12 right-12 flex gap-4 z-30">
          <button
            onClick={() => sliderRef.current?.slickPrev()}
            className="w-12 h-12 flex items-center justify-center border transition-all hover:bg-white/10"
            style={{ borderColor: 'var(--color-cream)', color: 'var(--color-cream)' }}
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={() => sliderRef.current?.slickNext()}
            className="w-12 h-12 flex items-center justify-center border transition-all hover:bg-white/10"
            style={{ borderColor: 'var(--color-cream)', color: 'var(--color-cream)' }}
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </section>

      {/* Section 1 - Straps Collection */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-screen">
        {/* Left - Content */}
        <div className="relative flex flex-col items-center justify-center px-16 py-24" style={{ backgroundColor: 'var(--color-dark-chocolate)' }}>
          <div className="max-w-md">
            <p className="text-xs tracking-widest uppercase mb-8" style={{ color: 'var(--color-taupe)' }}>
              Collection
            </p>
            <h2 className="text-4xl mb-6 uppercase tracking-wider" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-cream)' }}>
              Watch Straps
            </h2>
            <p className="text-sm leading-relaxed mb-12" style={{ color: 'var(--color-light-taupe)' }}>
              Handcrafted from the world's finest exotic leathers including crocodile,
              alligator, python, and ostrich. Each strap is made to order with custom
              sizing available.
            </p>
            <Link
              to="/products/straps-high-end"
              className="inline-block text-sm uppercase tracking-wider hover:opacity-70 transition-opacity"
              style={{ color: 'var(--color-cream)' }}
            >
              Explore Straps →
            </Link>
          </div>
        </div>

        {/* Right - Large Image */}
        <Link to="/products/straps-high-end" className="relative overflow-hidden group">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1603636489686-2ab6dc08fa8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Watch straps collection"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>
      </section>

      {/* Section 2 - Handbag Collection */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-screen">
        {/* Left - Large Image */}
        <Link to="/products/handbag" className="relative overflow-hidden group">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1771440047833-a4240531bb9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGxlYXRoZXIlMjBwcm9kdWN0cyUyMGFydGlzYW4lMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzc4MzkwOTkwfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Leather handbags"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        {/* Right - Content */}
        <div className="relative flex flex-col items-center justify-center px-16 py-24" style={{ backgroundColor: 'var(--color-mocha)' }}>
          <div className="max-w-md">
            <p className="text-xs tracking-widest uppercase mb-8" style={{ color: 'var(--color-taupe)' }}>
              Collection
            </p>
            <h2 className="text-4xl mb-6 uppercase tracking-wider" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-cream)' }}>
              Handbags
            </h2>
            <p className="text-sm leading-relaxed mb-12" style={{ color: 'var(--color-light-taupe)' }}>
              Timeless designs crafted from premium leather. Each handbag combines
              functionality with elegance, handmade using traditional techniques.
            </p>
            <Link
              to="/products/handbag"
              className="inline-block text-sm uppercase tracking-wider hover:opacity-70 transition-opacity"
              style={{ color: 'var(--color-cream)' }}
            >
              Explore Handbags →
            </Link>
          </div>
        </div>
      </section>

      {/* Section 3 - Belt Collection */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-screen">
        {/* Left - Content */}
        <div className="relative flex flex-col items-center justify-center px-16 py-24" style={{ backgroundColor: 'var(--color-dark-gray-brown)' }}>
          <div className="max-w-md">
            <p className="text-xs tracking-widest uppercase mb-8" style={{ color: 'var(--color-taupe)' }}>
              Collection
            </p>
            <h2 className="text-4xl mb-6 uppercase tracking-wider" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-cream)' }}>
              Belts
            </h2>
            <p className="text-sm leading-relaxed mb-12" style={{ color: 'var(--color-light-taupe)' }}>
              Classic leather belts crafted with attention to detail. Made from full-grain
              leather with premium hardware finishes.
            </p>
            <Link
              to="/products/belt"
              className="inline-block text-sm uppercase tracking-wider hover:opacity-70 transition-opacity"
              style={{ color: 'var(--color-cream)' }}
            >
              Explore Belts →
            </Link>
          </div>
        </div>

        {/* Right - Large Image */}
        <Link to="/products/belt" className="relative overflow-hidden group">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1603636489554-1349abc8287c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Leather belts"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>
      </section>

      {/* Section 4 - Wallet Collection */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-screen">
        {/* Left - Image */}
        <Link to="/products/wallet" className="relative overflow-hidden group">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1653483735688-0ee91d6504fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Leather wallets"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        {/* Right - Content */}
        <div className="relative flex flex-col items-center justify-center px-16 py-24" style={{ backgroundColor: 'var(--color-olive-brown)' }}>
          <div className="max-w-md">
            <p className="text-xs tracking-widest uppercase mb-8" style={{ color: 'var(--color-taupe)' }}>
              Collection
            </p>
            <h2 className="text-3xl mb-6 uppercase tracking-wider" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-cream)' }}>
              Wallets
            </h2>
            <p className="text-sm leading-relaxed mb-12" style={{ color: 'var(--color-light-taupe)' }}>
              Slim and functional wallet designs that age beautifully. Crafted from
              premium leather with meticulous attention to every stitch.
            </p>
            <Link
              to="/products/wallet"
              className="inline-block text-sm uppercase tracking-widest hover:opacity-70 transition-opacity"
              style={{ color: 'var(--color-cream)' }}
            >
              Explore Wallets →
            </Link>
          </div>
        </div>
      </section>

      {/* Section 5 - Bespoke Service */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-screen">
        {/* Left - Content */}
        <div className="relative flex flex-col items-center justify-center px-16 py-24" style={{ backgroundColor: 'var(--color-terracotta)' }}>
          <div className="max-w-md">
            <p className="text-xs tracking-widest uppercase mb-8" style={{ color: 'var(--color-dark-chocolate)' }}>
              Custom Service
            </p>
            <h2 className="text-3xl mb-6 uppercase tracking-wider" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-cream)' }}>
              Bespoke Orders
            </h2>
            <p className="text-sm leading-relaxed mb-12" style={{ color: 'var(--color-cream)' }}>
              Custom sizing and personalization available for all collections.
              Each piece is handcrafted to your exact specifications using traditional techniques.
            </p>
            <Link
              to="/contact"
              className="inline-block text-sm uppercase tracking-widest hover:opacity-70 transition-opacity"
              style={{ color: 'var(--color-cream)' }}
            >
              Contact us →
            </Link>
          </div>
        </div>

        {/* Right - Image */}
        <Link to="/contact" className="relative overflow-hidden group">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1570610265451-06cf32c3e3e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Bespoke leather service"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>
      </section>

      {/* Final Brand Section */}
      <section className="min-h-screen flex items-center justify-center relative" style={{ backgroundColor: 'var(--color-dark-chocolate)' }}>
        <div className="text-center px-12 max-w-3xl">
          <h2 className="text-6xl mb-8 tracking-[0.2em]" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-sandy-beige)' }}>
            HDtraps
          </h2>
          <p className="text-sm tracking-widest uppercase mb-12" style={{ color: 'var(--color-taupe)' }}>
            Handcrafted Leather Goods
          </p>
          <p className="text-base leading-relaxed mb-8" style={{ color: 'var(--color-light-taupe)' }}>
            Each piece in our collection is meticulously handcrafted from the world's finest leathers,
            including exotic crocodile, python, ostrich, and premium full-grain hides. Our artisans
            combine traditional techniques passed down through generations with modern precision to
            create timeless leather goods that develop unique character with age.
          </p>
          <p className="text-base leading-relaxed" style={{ color: 'var(--color-light-taupe)' }}>
            From bespoke watch straps to handmade belts, wallets, and handbags, every item is made
            to order in our workshop with exceptional attention to detail and craftsmanship.
          </p>
        </div>
      </section>
    </div>
  );
}
