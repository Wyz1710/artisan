import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const productData = {
  id: 1,
  name: 'Classic Crocodile Watch Strap',
  price: 450,
  description: 'Handcrafted from genuine crocodile leather, this premium watch strap features a refined grain pattern and exceptional durability. Each strap is made to order in our workshop using traditional leatherworking techniques.',
  category: 'straps-high-end',
  images: [
    'https://images.unsplash.com/photo-1603636489686-2ab6dc08fa8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1603636489554-1349abc8287c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1677466892001-91d1904b71bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080',
  ]
};

const relatedProducts = [
  { id: 2, name: 'Python Leather Strap', price: 380, image: 'https://images.unsplash.com/photo-1570610265451-06cf32c3e3e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 3, name: 'Ostrich Leg Strap', price: 420, image: 'https://images.unsplash.com/photo-1653483735688-0ee91d6504fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 4, name: 'Barenia Leather Strap', price: 320, image: 'https://images.unsplash.com/photo-1690392377059-0c30032ca433?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 5, name: 'Stingray Leather Strap', price: 390, image: 'https://images.unsplash.com/photo-1567015711662-285be623fb9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080' },
];

const strapLengthOptions = [
  '100/55', '105/60', '105/65', '110/65', '110/70', '115/70', '115/75',
  '120/75', '125/80', '125/85', '130/85', '135/85', '135/90', '140/90', '140/95', "Don't Know"
];

const buckleOptions = [
  { value: 'none', label: 'none', price: 0 },
  { value: 'tang-ms2', label: 'Tang buckle ms2 (free)', price: 0 },
  { value: 'tang-ms6', label: 'Tang buckle ms6 (free)', price: 0 },
  { value: 'tang-ms7', label: 'Tang buckle ms7 (free)', price: 0 },
  { value: 'butterfly', label: 'Butterfly clasp +10$', price: 10 },
  { value: 'omega', label: 'Omega clasp +30$', price: 30 },
];

export default function ProductDetailPage() {
  const { category, productId } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);

  // Strap-specific fields
  const [lugWidth, setLugWidth] = useState('');
  const [strapLength, setStrapLength] = useState('');
  const [wristSize, setWristSize] = useState('');
  const [buckleWidth, setBuckleWidth] = useState('');
  const [buckleType, setBuckleType] = useState('');
  const [customization, setCustomization] = useState('');
  const [quickRelease, setQuickRelease] = useState(false);
  const [rushOrder, setRushOrder] = useState(false);

  // Belt-specific fields
  const [waistLength, setWaistLength] = useState('');
  const [overallBeltLength, setOverallBeltLength] = useState('');

  // Check if this is a strap product (not clearance, wallet, handbag, ready-to-wear)
  const isStrapProduct = category &&
    (category.includes('straps') || category.includes('strap')) &&
    !category.includes('clearance');

  // Check if this is a belt product
  const isBeltProduct = category && category.includes('belt');

  return (
    <div>
      {/* 50/50 Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        {/* Left Column - Sticky Image */}
        <div className="lg:sticky lg:top-0 lg:h-screen flex items-center justify-center p-0" style={{ backgroundColor: 'var(--color-sandy-beige)' }}>
          <div className="w-full max-w-2xl">
            <div className="aspect-square mb-4 overflow-hidden">
              <ImageWithFallback
                src={productData.images[selectedImage]}
                alt={productData.name}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex gap-2 justify-center">
              {productData.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-16 h-16 overflow-hidden transition-opacity ${
                    selectedImage === index ? 'opacity-100' : 'opacity-40 hover:opacity-70'
                  }`}
                >
                  <ImageWithFallback
                    src={image}
                    alt={`Product view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Scrollable Content */}
        <div className="p-12 lg:p-20 pt-32">
          {/* Breadcrumbs */}
          <nav className="text-xs tracking-wider text-muted-foreground mb-12" style={{ color: 'var(--color-mocha)' }}>
            <Link to="/" className="hover:text-foreground">Home</Link>
            {' / '}
            <Link to={`/products/${category}`} className="hover:text-foreground">Straps</Link>
            {' / '}
            <Link to={`/products/${category}`} className="hover:text-foreground">High-end</Link>
          </nav>

          {/* Product Title */}
          <h1 className="text-5xl mb-6 tracking-wide" style={{ fontFamily: 'var(--font-serif)' }}>
            {productData.name}
          </h1>

          {/* Price */}
          <p className="text-xl mb-12" style={{ color: 'var(--color-mocha)' }}>${productData.price}</p>

          {/* Description */}
          <p className="text-base leading-relaxed text-muted-foreground mb-12">
            {productData.description}
          </p>

          {/* Variant Inputs - Conditional based on product type */}
          {isBeltProduct ? (
            <div className="space-y-6 mb-12">
              {/* Waist Length */}
              <div>
                <label className="block text-sm mb-3">
                  Waist Length <span style={{ color: 'var(--color-burgundy)' }}>*</span>
                </label>
                <input
                  type="text"
                  value={waistLength}
                  onChange={(e) => setWaistLength(e.target.value)}
                  className="w-full px-4 py-3 text-sm border focus:outline-none"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--input-background)' }}
                />
              </div>

              {/* Overall Belt Length */}
              <div>
                <label className="block text-sm mb-3">
                  Overall Belt Length <span style={{ color: 'var(--color-burgundy)' }}>*</span>
                </label>
                <input
                  type="text"
                  value={overallBeltLength}
                  onChange={(e) => setOverallBeltLength(e.target.value)}
                  className="w-full px-4 py-3 text-sm border focus:outline-none"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--input-background)' }}
                />
              </div>

              {/* Help Text */}
              <div className="text-sm" style={{ color: 'var(--color-taupe)' }}>
                <p className="mb-2">
                  Please input your customization info : A = Waist Length, B = Overall Belt Length.
                  If you are not sure, just input your waist size, we will handle the belt size by our own standard.
                </p>
                <p className="text-xs italic">
                  (Scroll down to see example).
                </p>
              </div>
            </div>
          ) : isStrapProduct ? (
            <div className="space-y-6 mb-12">
              {/* Lug width */}
              <div>
                <label className="block text-sm mb-3">
                  Lug width (mm) <span style={{ color: 'var(--color-burgundy)' }}>*</span>
                </label>
                <input
                  type="text"
                  value={lugWidth}
                  onChange={(e) => setLugWidth(e.target.value)}
                  className="w-full px-4 py-3 text-sm border focus:outline-none"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--input-background)' }}
                />
              </div>

              {/* Long/Short Strap length */}
              <div>
                <label className="block text-sm mb-3">
                  Long/Short Strap length (mm) <span style={{ color: 'var(--color-burgundy)' }}>*</span>
                </label>
                <select
                  value={strapLength}
                  onChange={(e) => setStrapLength(e.target.value)}
                  className="w-full px-4 py-3 text-sm border focus:outline-none"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--input-background)' }}
                >
                  <option value="">Please choose</option>
                  {strapLengthOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>

              {/* Wrist size */}
              <div>
                <label className="block text-sm mb-3">Wrist size</label>
                <input
                  type="text"
                  value={wristSize}
                  onChange={(e) => setWristSize(e.target.value)}
                  className="w-full px-4 py-3 text-sm border focus:outline-none"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--input-background)' }}
                />
                <p className="text-xs mt-2" style={{ color: 'var(--color-taupe)' }}>
                  If you don't know your Long/Short strap length, please input your wrist size here.
                </p>
              </div>

              {/* Buckle width */}
              <div>
                <label className="block text-sm mb-3">
                  Buckle width (mm) <span style={{ color: 'var(--color-burgundy)' }}>*</span>
                </label>
                <input
                  type="text"
                  value={buckleWidth}
                  onChange={(e) => setBuckleWidth(e.target.value)}
                  className="w-full px-4 py-3 text-sm border focus:outline-none"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--input-background)' }}
                />
              </div>

              {/* Buckle or clasp */}
              <div>
                <label className="block text-sm mb-3">
                  Buckle or clasp <span style={{ color: 'var(--color-burgundy)' }}>*</span>
                </label>
                <select
                  value={buckleType}
                  onChange={(e) => setBuckleType(e.target.value)}
                  className="w-full px-4 py-3 text-sm border focus:outline-none"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--input-background)' }}
                >
                  <option value="">Please choose</option>
                  {buckleOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                      {option.price > 0 ? ` + $${option.price}.00` : ''}
                    </option>
                  ))}
                </select>
              </div>

              {/* Customization */}
              <div>
                <label className="block text-sm mb-3">Customization</label>
                <textarea
                  value={customization}
                  onChange={(e) => setCustomization(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 text-sm border focus:outline-none resize-none"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--input-background)' }}
                />
              </div>

              {/* Add quick-release spring bars */}
              <div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={quickRelease}
                    onChange={(e) => setQuickRelease(e.target.checked)}
                    className="w-5 h-5"
                  />
                  <span className="text-sm">
                    Add quick-release spring bars (Not for Panerai) - yes + $10.00
                  </span>
                </label>
              </div>

              {/* Finish and ship within 1-3 days */}
              <div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rushOrder}
                    onChange={(e) => setRushOrder(e.target.checked)}
                    className="w-5 h-5"
                  />
                  <span className="text-sm">
                    Finish and ship within 1-3 days - yes + $30.00
                  </span>
                </label>
              </div>
            </div>
          ) : (
            // Default simple inputs for non-strap products
            <div className="space-y-6 mb-12">
              <div>
                <label className="block text-xs uppercase tracking-wider mb-3" style={{ color: 'var(--color-mocha)' }}>Color</label>
                <select
                  className="w-full px-4 py-3 text-sm border focus:outline-none"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--input-background)' }}
                >
                  <option>Brown</option>
                  <option>Black</option>
                  <option>Tan</option>
                </select>
              </div>
            </div>
          )}

          {/* Add to Cart Button */}
          <button className="w-full px-8 py-4 text-sm uppercase tracking-widest transition-opacity hover:opacity-80 mb-16" style={{ backgroundColor: 'var(--color-dark-chocolate)', color: 'var(--color-cream)' }}>
            Add to Cart
          </button>

          {/* Product Details */}
          <div className="border-t pt-12 space-y-6" style={{ borderColor: 'var(--border)' }}>
            <div>
              <h3 className="text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--color-mocha)' }}>Materials</h3>
              <p className="text-sm" style={{ color: 'var(--color-taupe)' }}>
                {isBeltProduct
                  ? 'Full-grain leather, premium buckle hardware'
                  : 'Genuine crocodile leather, stainless steel hardware'}
              </p>
            </div>
            <div>
              <h3 className="text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--color-mocha)' }}>Handmade</h3>
              <p className="text-sm" style={{ color: 'var(--color-taupe)' }}>
                {isBeltProduct
                  ? 'Each belt is individually crafted in our workshop'
                  : 'Each strap is individually crafted in our workshop'}
              </p>
            </div>
            <div>
              <h3 className="text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--color-mocha)' }}>Lead Time</h3>
              <p className="text-sm" style={{ color: 'var(--color-taupe)' }}>
                {isStrapProduct || isBeltProduct ? '2-3 weeks for custom orders' : '1-2 weeks'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="px-8 py-24" style={{ backgroundColor: 'var(--color-muted)' }}>
        <div className="max-w-[1600px] mx-auto">
          <h2 className="text-3xl mb-16" style={{ fontFamily: 'var(--font-serif)' }}>
            You May Also Like
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
          {relatedProducts.map((product) => (
            <Link
              key={product.id}
              to={`/products/straps-high-end/${product.id}`}
              className="group relative overflow-hidden"
            >
              <div className="aspect-[3/4] overflow-hidden relative">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>
              <div className="p-4 bg-background">
                <h3 className="text-sm mb-1">{product.name}</h3>
                <p className="text-sm" style={{ color: 'var(--color-mocha)' }}>${product.price}</p>
              </div>
            </Link>
          ))}
        </div>
        </div>
      </section>
    </div>
  );
}
