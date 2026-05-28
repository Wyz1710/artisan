import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { Star, Heart, ShoppingCart, Truck, Shield, ArrowLeft, Package, ShoppingBag } from 'lucide-react';
import { useAuth } from '../../lib/AuthContext';
import { useCart } from '../../lib/CartContext';
import { useModal } from '../../lib/ModalContext';
import { useCurrency } from '../../lib/CurrencyContext';
import { productsService, reviewsService, wishlistService } from '../../lib/supabaseService';

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { showSuccess, showWarning } = useModal();
  const { formatPrice } = useCurrency();
  const [product, setProduct] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [reviews, setReviews] = useState<any[]>([]);
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    if (id) {
      loadProduct();
      loadReviews();
    }
  }, [id]);

  useEffect(() => {
    if (user && product) {
      checkWishlistStatus();
    }
  }, [user, product]);

  const checkWishlistStatus = async () => {
    if (!user || !product) return;
    try {
      const inWishlist = await wishlistService.isInWishlist(user.id, product.id);
      setIsWishlisted(inWishlist);
    } catch (error) {
      console.error('Error checking wishlist:', error);
    }
  };

  const loadProduct = async () => {
    try {
      setLoading(true);
      const data = await productsService.getById(id!);
      setProduct(data);
    } catch (error) {
      console.error('Error loading product:', error);
      setProduct(null);
    } finally {
      setLoading(false);
    }
  };

  const loadReviews = async () => {
    try {
      const data = await reviewsService.getProductReviews(id!);
      setReviews(data);
    } catch (error) {
      console.error('Error loading reviews:', error);
      setReviews([]);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <div className="aspect-square bg-muted animate-pulse rounded-xl" />
            <div className="grid grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="aspect-square bg-muted animate-pulse rounded-lg" />
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <div className="h-8 bg-muted animate-pulse rounded w-3/4" />
            <div className="h-6 bg-muted animate-pulse rounded w-1/2" />
            <div className="h-24 bg-muted animate-pulse rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col items-center justify-center text-center">
        <Package className="w-20 h-20 text-muted-foreground mx-auto mb-6" />
        <h1 className="text-4xl mb-4">Không tìm thấy sản phẩm</h1>
        <p className="text-muted-foreground mb-8">
          Sản phẩm này không tồn tại hoặc đã bị xóa khỏi danh mục của chúng tôi.
        </p>
        <Link 
          to="/products" 
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
        >
          Xem các sản phẩm
        </Link>
      </div>
    );
  }

  const allImages = [
    product.image_url,
    ...(product.product_images?.map((img: any) => img.image_url) || [])
  ].filter(Boolean);

  const handleAddToCart = async () => {
    if (!user) {
      // This shouldn't happen as button is disabled, but just in case
      showWarning('Vui lòng đăng nhập để thêm sản phẩm vào giỏ hàng');
      return;
    }
    
    console.log('=== ADD TO CART DEBUG ===');
    console.log('User:', user);
    console.log('Product ID:', product.id);
    console.log('Quantity:', quantity);
    console.log('========================');
    
    try {
      await addToCart(product.id, quantity);
      console.log('✅ Successfully added to cart');
      showSuccess('Đã thêm sản phẩm vào giỏ hàng!');
    } catch (error) {
      console.error('❌ Error adding to cart:', error);
      showWarning('Thêm sản phẩm vào giỏ hàng thất bại. Vui lòng thử lại.');
    }
  };

  const handleBuyNow = () => {
    // Create a temporary cart item for direct checkout
    const checkoutItem = {
      product_id: product.id,
      name: product.name,
      price: product.price,
      quantity: quantity,
      image_url: product.image_url,
    };
    
    // Store in sessionStorage for checkout page
    sessionStorage.setItem('buyNowItem', JSON.stringify(checkoutItem));
    
    // Navigate to checkout
    navigate('/checkout');
  };

  const handleToggleWishlist = async () => {
    if (!user) {
      showWarning('Vui lòng đăng nhập để thêm sản phẩm vào danh sách yêu thích');
      return;
    }
    try {
      if (isWishlisted) {
        await wishlistService.removeItem(user.id, product.id);
        showSuccess('Đã xóa khỏi danh sách yêu thích');
      } else {
        await wishlistService.addItem(user.id, product.id);
        showSuccess('Đã thêm vào danh sách yêu thích');
      }
      setIsWishlisted(!isWishlisted);
    } catch (error) {
      console.error('Error toggling wishlist:', error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-primary">Trang chủ</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-primary">Sản phẩm</Link>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="aspect-square rounded-xl overflow-hidden bg-muted shadow-lg">
            {allImages[selectedImage] && (
              <img
                src={allImages[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          {/* Thumbnail Images */}
          {allImages.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {allImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-lg overflow-hidden bg-muted ${
                    selectedImage === index ? 'ring-2 ring-primary' : ''
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl mb-3">{product.name}</h1>
            
            {/* Rating */}
            {product.rating > 0 && (
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.round(product.rating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating.toFixed(1)} ({product.review_count} đánh giá)
                </span>
              </div>
            )}

            {/* Price */}
            <p className="text-4xl text-primary font-serif mb-4">
              {formatPrice(product.price)}
            </p>

            {/* Stock Status */}
            {product.in_stock ? (
              <p className="text-green-600">Còn hàng (còn {product.stock_quantity} sản phẩm)</p>
            ) : (
              <p className="text-destructive">Hết hàng</p>
            )}
          </div>

          {/* Description */}
          {product.description && (
            <div>
              <h3 className="mb-2">Mô tả</h3>
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>
          )}

          {/* Material */}
          {product.material && (
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Chất liệu:</span>
              <span className="bg-muted px-3 py-1 rounded-full">{product.material}</span>
            </div>
          )}

          {/* Category */}
          {product.categories && (
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Danh mục:</span>
              <Link
                to={`/products?category=${product.categories.slug}`}
                className="bg-muted px-3 py-1 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {product.categories.name}
              </Link>
            </div>
          )}

          {/* Quantity Selector */}
          <div className="flex items-center gap-4">
            <span className="text-muted-foreground">Số lượng:</span>
            <div className="flex items-center border border-border rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 hover:bg-muted transition-colors"
              >
                -
              </button>
              <span className="px-6 py-2 border-x border-border">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stock_quantity, quantity + 1))}
                className="px-4 py-2 hover:bg-muted transition-colors"
                disabled={!product.in_stock}
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            {/* Conditional buttons based on auth status */}
            {user ? (
              // Signed-in users: Show Add to Cart + Buy Now
              <div className="flex gap-4">
                <button
                  onClick={handleAddToCart}
                  disabled={!product.in_stock}
                  className="flex-1 bg-primary text-primary-foreground px-8 py-4 rounded-lg hover:bg-primary/90 transition-colors disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Thêm vào giỏ
                </button>
                <button
                  onClick={handleBuyNow}
                  disabled={!product.in_stock}
                  className="flex-1 bg-secondary text-secondary-foreground px-8 py-4 rounded-lg hover:bg-secondary/90 transition-colors disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Mua ngay
                </button>
                <button
                  onClick={handleToggleWishlist}
                  className="px-6 py-4 border border-border rounded-lg hover:bg-muted transition-colors"
                  aria-label="Thêm vào danh sách yêu thích"
                >
                  <Heart className="w-5 h-5" />
                </button>
              </div>
            ) : (
              // Walk-in users: Only Buy Now button
              <div className="space-y-4">
                <button
                  onClick={handleBuyNow}
                  disabled={!product.in_stock}
                  className="w-full bg-primary text-primary-foreground px-8 py-4 rounded-lg hover:bg-primary/90 transition-colors disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Mua ngay
                </button>
                <div className="bg-muted/50 rounded-lg p-4 text-center">
                  <p className="text-sm text-muted-foreground mb-2">
                    Bạn muốn thêm sản phẩm vào giỏ hàng?
                  </p>
                  <Link 
                    to="/account" 
                    className="text-primary text-sm hover:underline font-medium"
                  >
                    Đăng nhập vào tài khoản của bạn
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Additional Info */}
          <div className="bg-muted/50 rounded-xl p-6 space-y-3 text-sm">
            <div className="flex items-center gap-2">
              <span>✓</span>
              <span>Chế tác thủ công bởi các nghệ nhân độc lập</span>
            </div>
            
            <div className="flex items-center gap-2">
              <span>✓</span>
              <span>Chính sách đổi trả trong vòng 30 ngày</span>
            </div>
          </div>
        </div>
      </div>

      {/* Artisan Story */}
      {product.artisan_stories && (
        <section className="mt-20 bg-card rounded-xl p-8 shadow-sm">
          <h2 className="text-3xl mb-6">Gặp gỡ nghệ nhân</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {product.artisan_stories.artisan_image_url && (
              <div className="md:col-span-1">
                <img
                  src={product.artisan_stories.artisan_image_url}
                  alt={product.artisan_stories.artisan_name}
                  className="w-full aspect-square object-cover rounded-xl"
                />
                <div className="mt-4 text-center">
                  <h3 className="text-xl mb-1">{product.artisan_stories.artisan_name}</h3>
                  <p className="text-muted-foreground">{product.artisan_stories.artisan_location}</p>
                </div>
              </div>
            )}
            <div className={product.artisan_stories.artisan_image_url ? 'md:col-span-2' : 'md:col-span-3'}>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {product.artisan_stories.story}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Reviews Section */}
      <section className="mt-20">
        <h2 className="text-3xl mb-8">Đánh giá từ khách hàng</h2>
        {product.review_count === 0 ? (
          <div className="text-center py-12 bg-muted/30 rounded-xl">
            <p className="text-muted-foreground">Chưa có đánh giá nào. Hãy là người đầu tiên đánh giá sản phẩm này!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="bg-card rounded-lg p-4 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="aspect-square bg-muted rounded-full">
                    <img
                      src={review.user_image_url || 'https://via.placeholder.com/50'}
                      alt={review.user_name}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl mb-1">{review.user_name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {review.rating} sao
                    </p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  {review.comment}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}