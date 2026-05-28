import { useState, useEffect } from 'react';
import { SlidersHorizontal, Package } from 'lucide-react';
import { Link, useSearchParams } from 'react-router';
import { productsService, categoriesService } from '../../lib/supabaseService';
import { useCurrencySafe } from '../../lib/CurrencyContext';

export function ProductListing() {
  const [searchParams] = useSearchParams();
  const { formatPrice } = useCurrencySafe();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [sortBy, setSortBy] = useState<string>('newest');
  const [showFilters, setShowFilters] = useState(true);
  const [categories, setCategories] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const materials = [
    'Tất cả',
    'Chân đà điểu (Ostrich Leg)',
    'Da Barenia (Barenia Leather)',
    'Da Buttero (Buttero Leather)',
    'Vải bố & Da (Canvas Leather)',
    'Da Togo (Togo Leather)',
    'Da Saffiano (Saffiano Leather)',
    'Đuôi hải ly (Beaver Tail)',
    'Da trăn (Python)',
    'Da cóc/nhái (Toad/Frog)',
    'Da cá sấu (Crocodile/Alligator)',
    'Da thằn lằn (Lizard)',
    'Da cá đuối (Stingray)',
    'Da rắn (Snake)'
  ];

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [searchParams]);

  useEffect(() => {
    loadProducts();
  }, [selectedCategory, priceRange, sortBy]);

  const loadCategories = async () => {
    try {
      const data = await categoriesService.getAll();
      setCategories(data);
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const loadProducts = async () => {
    try {
      setLoading(true);
      
      const categoryId = selectedCategory !== 'all' 
        ? categories.find(c => c.slug === selectedCategory)?.id 
        : undefined;

      const data = await productsService.getAll({
        categoryId,
        minPrice: priceRange[0],
        maxPrice: priceRange[1],
        sortBy: sortBy as any,
        inStock: true
      });
      
      setProducts(data);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-5xl mb-4">Tất cả sản phẩm</h1>
        <p className="text-muted-foreground text-lg">
          Khám phá các sản phẩm thủ công độc đáo từ các nghệ nhân độc lập
        </p>
      </div>

      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-6">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg w-full justify-center"
        >
          <SlidersHorizontal className="w-5 h-5" />
          {showFilters ? 'Ẩn bộ lọc' : 'Hiển thị bộ lọc'}
        </button>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <aside
          className={`${
            showFilters ? 'block' : 'hidden'
          } lg:block w-full lg:w-64 shrink-0 space-y-6`}
        >
          {/* Categories */}
          <div className="bg-card rounded-xl p-6 shadow-sm">
            <h3 className="mb-4">Danh mục</h3>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="radio"
                  name="category"
                  checked={selectedCategory === 'all'}
                  onChange={() => setSelectedCategory('all')}
                  className="w-4 h-4 text-primary focus:ring-primary"
                />
                <span className="capitalize group-hover:text-primary transition-colors">
                  Tất cả sản phẩm
                </span>
              </label>
              {categories.map((category) => (
                <label key={category.id} className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="radio"
                    name="category"
                    checked={selectedCategory === category.slug}
                    onChange={() => setSelectedCategory(category.slug)}
                    className="w-4 h-4 text-primary focus:ring-primary"
                  />
                  <span className="capitalize group-hover:text-primary transition-colors">
                    {category.name}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="bg-card rounded-xl p-6 shadow-sm">
            <h3 className="mb-4">Khoảng giá</h3>
            <div className="space-y-4">
              <div>
                <input
                  type="range"
                  min="0"
                  max="2000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full accent-primary"
                />
                <div className="flex justify-between text-sm text-muted-foreground mt-2">
                  <span>{formatPrice(priceRange[0])}</span>
                  <span>{formatPrice(priceRange[1])}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Materials */}
          <div className="bg-card rounded-xl p-6 shadow-sm">
            <h3 className="mb-4">Chất liệu</h3>
            <div className="space-y-2">
              {materials.map((material) => (
                <label key={material} className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-primary focus:ring-primary rounded"
                  />
                  <span className="group-hover:text-primary transition-colors">{material}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Rating */}
          <div className="bg-card rounded-xl p-6 shadow-sm">
            <h3 className="mb-4">Đánh giá</h3>
            <div className="space-y-2">
              {[5, 4, 3, 2].map((rating) => (
                <label key={rating} className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-primary focus:ring-primary rounded"
                  />
                  <span className="group-hover:text-primary transition-colors">
                    {rating}★ trở lên
                  </span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
          {/* Sort & Results */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <p className="text-muted-foreground">
              Đang hiển thị <span className="text-foreground">{products.length}</span> sản phẩm
            </p>
            <div className="flex items-center gap-2">
              <label className="text-sm text-muted-foreground">Sắp xếp theo:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="newest">Mới nhất</option>
                <option value="price-asc">Giá: Thấp đến Cao</option>
                <option value="price-desc">Giá: Cao đến Thấp</option>
                <option value="rating">Đánh giá cao nhất</option>
              </select>
            </div>
          </div>

          {/* Products or Empty State */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="bg-card rounded-xl overflow-hidden shadow-sm">
                  <div className="aspect-square bg-muted animate-pulse" />
                  <div className="p-4 space-y-2">
                    <div className="h-4 bg-muted rounded animate-pulse" />
                    <div className="h-4 bg-muted rounded w-2/3 animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <Package className="w-20 h-20 text-muted-foreground mx-auto mb-6" />
              <h2 className="text-3xl mb-4">Không tìm thấy sản phẩm nào</h2>
              <p className="text-muted-foreground text-lg mb-8">
                Cửa hàng nghệ nhân của chúng tôi đang được cập nhật với các sản phẩm thủ công tinh xảo.
              </p>
              <Link
                to="/"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
              >
                Quay lại trang chủ
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className="group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="aspect-square overflow-hidden bg-muted">
                    {product.image_url && (
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="mb-1 group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-primary font-serif text-lg">
                        {formatPrice(product.price)}
                      </span>
                      {product.rating > 0 && (
                        <span className="text-sm text-muted-foreground">
                          ★ {product.rating.toFixed(1)} ({product.review_count})
                        </span>
                      )}
                    </div>
                    {product.material && (
                      <p className="text-xs text-muted-foreground">{product.material}</p>
                    )}
                    {!product.in_stock && (
                      <p className="text-xs text-destructive mt-2">Hết hàng</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}