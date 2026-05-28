import { Link } from 'react-router';
import { ArrowRight, Package } from 'lucide-react';
import { useEffect, useState } from 'react';
import { categoriesService, productsService } from '../../lib/supabaseService';
import { useCurrencySafe } from '../../lib/CurrencyContext';

export function Homepage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { formatPrice } = useCurrencySafe();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [categoriesData, productsData] = await Promise.all([
        categoriesService.getAll(),
        productsService.getFeatured(8)
      ]);
      setCategories(categoriesData);
      setFeaturedProducts(productsData);
    } catch (error) {
      console.error('Error loading homepage data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[600px] bg-gradient-to-br from-accent/20 to-muted overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1764755932155-dabbee87df7e?w=1600"
            alt="Không gian nghệ nhân"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-background/50" />
        </div>
        
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="max-w-2xl">
            <h1 className="text-6xl md:text-7xl mb-6 leading-tight">
              Chế tác thủ công từ Trái tim
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-xl">
              Khám phá các sản phẩm thủ công độc đáo được chế tác bởi các nghệ nhân độc lập.
              Mỗi sản phẩm là một câu chuyện về niềm đam mê, truyền thống và sự tinh xảo.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/products"
                className="bg-primary text-primary-foreground px-8 py-4 rounded-lg hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
              >
                Mua ngay
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/products"
                className="bg-card text-foreground px-8 py-4 rounded-lg hover:bg-muted transition-colors border border-border"
              >
                Khám phá bộ sưu tập
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col items-center">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4">Mua theo danh mục</h2>
          <p className="text-muted-foreground text-lg">
            Khám phá các bộ sưu tập hàng thủ công được tuyển chọn của chúng tôi
          </p>
        </div>

        {loading ? (
          <div className="flex flex-wrap justify-center gap-6 w-full">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="w-[calc(50%-12px)] sm:w-44 md:w-48 lg:w-52 aspect-square rounded-xl bg-muted animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap justify-center gap-6 w-full">
            {categories.slice(0, 5).map((category) => (
              <Link
                key={category.id}
                to={`/products?category=${category.slug}`}
                className="group w-[calc(50%-12px)] sm:w-44 md:w-48 lg:w-52"
              >
                <div className="relative aspect-square rounded-xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center">
                  {category.image_url ? (
                    <>
                      <img
                        src={category.image_url}
                        alt={category.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 absolute inset-0"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 text-left z-10">
                        <h3 className="text-white font-serif text-lg md:text-xl leading-snug">{category.name}</h3>
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-full p-4 bg-muted/40 hover:bg-muted/60 transition-colors flex items-end justify-start text-left">
                      <h3 className="font-serif text-lg md:text-xl text-foreground group-hover:text-primary transition-colors leading-snug">
                        {category.name}
                      </h3>
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Featured Products */}
      <section className="bg-muted/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Sản phẩm nổi bật</h2>
            <p className="text-muted-foreground text-lg">
              Những sản phẩm được yêu thích tuyển chọn từ cộng đồng nghệ nhân của chúng tôi
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-card rounded-xl overflow-hidden shadow-sm">
                  <div className="aspect-square bg-muted animate-pulse" />
                  <div className="p-4 space-y-2">
                    <div className="h-4 bg-muted rounded animate-pulse" />
                    <div className="h-4 bg-muted rounded w-2/3 animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          ) : featuredProducts.length === 0 ? (
            <div className="text-center py-20">
              <Package className="w-20 h-20 text-muted-foreground mx-auto mb-6" />
              <h3 className="text-2xl mb-2">Chưa có sản phẩm nào</h3>
              <p className="text-muted-foreground mb-8">
                Cửa hàng nghệ nhân của chúng tôi đang được cập nhật. Vui lòng quay lại sau để xem những mặt hàng thủ công tuyệt đẹp.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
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
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col items-center">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl mb-6">Câu chuyện của chúng tôi</h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-8">
            Chúng tôi tin vào giá trị của sản phẩm thủ công. Mỗi sản phẩm trong cửa hàng đều được chế tác 
            cẩn thận bởi các nghệ nhân tài năng, những người gửi gắm cả trái tim và tâm hồn vào công việc. 
            Khi mua sắm tại đây, bạn không chỉ mua một sản phẩm – bạn đang hỗ trợ những nghệ nhân độc lập 
            và giữ vững các làng nghề truyền thống.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="bg-card rounded-xl p-6 shadow-sm">
              <h3 className="text-5xl font-serif text-primary mb-2">100%</h3>
              <p className="text-muted-foreground">Thủ công 100%</p>
            </div>
            <div className="bg-card rounded-xl p-6 shadow-sm">
              <h3 className="text-5xl font-serif text-primary mb-2">500+</h3>
              <p className="text-muted-foreground">Nghệ nhân</p>
            </div>
            <div className="bg-card rounded-xl p-6 shadow-sm">
              <h3 className="text-5xl font-serif text-primary mb-2">50k+</h3>
              <p className="text-muted-foreground">Khách hàng hài lòng</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-4">Đăng ký nhận tin</h2>
          <p className="text-primary-foreground/90 text-lg mb-8">
            Đăng ký để nhận thông tin về hàng mới về, ưu đãi độc quyền và câu chuyện nghệ nhân.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Nhập email của bạn"
              className="flex-1 px-6 py-4 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary-foreground"
            />
            <button className="bg-card text-foreground px-8 py-4 rounded-lg hover:bg-card/90 transition-colors whitespace-nowrap">
              Đăng ký
            </button>
          </div>
          <p className="text-sm text-primary-foreground/70 mt-4">
            Chúng tôi tôn trọng quyền riêng tư của bạn. Có thể hủy đăng ký bất kỳ lúc nào.
          </p>
        </div>
      </section>
    </div>
  );
}