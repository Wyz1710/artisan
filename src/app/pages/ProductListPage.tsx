import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { ChevronDown } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const leatherTypes = [
  'All Leathers',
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

const products = [
  { id: 1, name: 'Classic Crocodile Strap', price: 450, category: 'straps-high-end', image: 'https://images.unsplash.com/photo-1603636489686-2ab6dc08fa8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 2, name: 'Python Leather Strap', price: 380, category: 'straps-high-end', image: 'https://images.unsplash.com/photo-1603636489554-1349abc8287c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 3, name: 'Ostrich Leg Strap', price: 420, category: 'straps-high-end', image: 'https://images.unsplash.com/photo-1677466892001-91d1904b71bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 4, name: 'Barenia Leather Strap', price: 320, category: 'straps-high-end', image: 'https://images.unsplash.com/photo-1570610265451-06cf32c3e3e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 5, name: 'Buttero Leather Strap', price: 240, category: 'straps-clearance', image: 'https://images.unsplash.com/photo-1653483735688-0ee91d6504fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 6, name: 'Canvas Leather Strap', price: 180, category: 'straps-clearance', image: 'https://images.unsplash.com/photo-1690392377059-0c30032ca433?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 7, name: 'Stingray Leather Strap', price: 390, category: 'straps-high-end', image: 'https://images.unsplash.com/photo-1567015711662-285be623fb9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 8, name: 'Alligator Strap', price: 520, category: 'straps-high-end', image: 'https://images.unsplash.com/photo-1704536917568-af87f9a87312?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 9, name: 'Handmade Leather Belt', price: 180, category: 'belt', image: 'https://images.unsplash.com/photo-1603636489686-2ab6dc08fa8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 10, name: 'Leather Card Wallet', price: 95, category: 'wallet', image: 'https://images.unsplash.com/photo-1653483735688-0ee91d6504fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 11, name: 'Leather Handbag', price: 420, category: 'handbag', image: 'https://images.unsplash.com/photo-1771440047833-a4240531bb9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGxlYXRoZXIlMjBwcm9kdWN0cyUyMGFydGlzYW4lMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzc4MzkwOTkwfDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 12, name: 'Watch Roll Case', price: 280, category: 'watchroll', image: 'https://images.unsplash.com/photo-1570610265451-06cf32c3e3e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080' },
];

export default function ProductListPage() {
  const { category } = useParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('All Leathers');
  const [selectedSort, setSelectedSort] = useState('Featured');

  const filteredProducts = products.filter(p =>
    category ? p.category === category : true
  );

  const categoryTitle = category
    ?.split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ') || 'All Products';

  return (
    <div className="px-8 py-24 pt-32">
      {/* Header Bar */}
      <div className="max-w-[1600px] mx-auto flex items-center justify-between mb-20 pb-8 border-b border-border">
        <div>
          <h1 className="text-4xl mb-2" style={{ fontFamily: 'var(--font-serif)' }}>
            {categoryTitle}
          </h1>
          <p className="text-sm text-muted-foreground">
            {filteredProducts.length} products
          </p>
        </div>

        <div className="flex items-center gap-8">
          {/* Filter */}
          <div className="relative">
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="text-sm tracking-wide hover:opacity-60 transition-opacity flex items-center gap-2"
            >
              Filter
              <ChevronDown className="w-4 h-4" />
            </button>

            {isFilterOpen && (
              <div className="absolute top-full right-0 mt-4 bg-background border border-border shadow-lg min-w-[240px] max-h-[400px] overflow-y-auto z-10">
                {leatherTypes.map((leather) => (
                  <button
                    key={leather}
                    onClick={() => {
                      setSelectedFilter(leather);
                      setIsFilterOpen(false);
                    }}
                    className="w-full text-left px-6 py-3 text-sm hover:bg-muted transition-colors"
                  >
                    {leather}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sort */}
          <div className="relative">
            <button
              onClick={() => setIsSortOpen(!isSortOpen)}
              className="text-sm tracking-wide hover:opacity-60 transition-opacity flex items-center gap-2"
            >
              Sort: {selectedSort}
              <ChevronDown className="w-4 h-4" />
            </button>

            {isSortOpen && (
              <div className="absolute top-full right-0 mt-4 bg-background border border-border shadow-lg min-w-[200px] z-10">
                {['Featured', 'Price: Low to High', 'Price: High to Low', 'Alphabetical'].map((sort) => (
                  <button
                    key={sort}
                    onClick={() => {
                      setSelectedSort(sort);
                      setIsSortOpen(false);
                    }}
                    className="w-full text-left px-6 py-3 text-sm hover:bg-muted transition-colors"
                  >
                    {sort}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-2">
        {filteredProducts.map((product) => (
          <Link
            key={product.id}
            to={`/products/${product.category}/${product.id}`}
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
            <div className="p-4">
              <h3 className="text-sm mb-1">{product.name}</h3>
              <p className="text-sm" style={{ color: 'var(--color-mocha)' }}>${product.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
