import { Link, useNavigate } from 'react-router';
import { ArrowRight, ShoppingBag, Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../../lib/CartContext';
import { useAuth } from '../../lib/AuthContext';
import { useModal } from '../../lib/ModalContext';
import { useCurrencySafe } from '../../lib/CurrencyContext';

export function Cart() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cart, loading, updateQuantity, removeFromCart, cartTotal, cartCount } = useCart();
  const { showSuccess, showWarning } = useModal();
  const { formatPrice } = useCurrencySafe();

  // Redirect to account if not signed in
  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col items-center justify-center">
        <div className="text-center max-w-md mx-auto">
          <ShoppingBag className="w-20 h-20 text-muted-foreground mx-auto mb-6" />
          <h1 className="text-4xl mb-4">Yêu cầu Đăng nhập</h1>
          <p className="text-muted-foreground mb-8">
            Vui lòng đăng nhập để xem giỏ hàng của bạn.
          </p>
          <Link
            to="/account"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors"
          >
            Đăng nhập
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col items-center justify-center">
        <div className="animate-pulse space-y-4 w-full max-w-3xl">
          <div className="h-8 bg-muted rounded w-1/4" />
          <div className="h-32 bg-muted rounded" />
          <div className="h-32 bg-muted rounded" />
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col items-center justify-center">
        <div className="text-center max-w-md mx-auto">
          <ShoppingBag className="w-20 h-20 text-muted-foreground mx-auto mb-6" />
          <h1 className="text-4xl mb-4">Giỏ hàng trống</h1>
          <p className="text-muted-foreground mb-8">
            Có vẻ như bạn chưa thêm sản phẩm thủ công nào vào giỏ hàng.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors"
          >
            Bắt đầu mua sắm
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    );
  }

  const handleUpdateQuantity = async (itemId: string, currentQuantity: number, change: number) => {
    const newQuantity = currentQuantity + change;
    if (newQuantity < 1) return;

    try {
      await updateQuantity(itemId, newQuantity);
    } catch (error) {
      showWarning('Cập nhật số lượng thất bại. Vui lòng thử lại.');
    }
  };

  const handleRemoveItem = async (itemId: string) => {
    try {
      await removeFromCart(itemId);
      showSuccess('Đã xóa sản phẩm khỏi giỏ hàng');
    } catch (error) {
      showWarning('Xóa sản phẩm thất bại. Vui lòng thử lại.');
    }
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl mb-8">Giỏ hàng</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="bg-card rounded-xl p-6 shadow-sm">
              <div className="flex gap-6">
                {/* Product Image */}
                <Link to={`/products/${item.product_id}`} className="flex-shrink-0">
                  <img
                    src={item.products?.image_url || 'https://via.placeholder.com/150'}
                    alt={item.products?.name || 'Sản phẩm'}
                    className="w-32 h-32 object-cover rounded-lg"
                  />
                </Link>

                {/* Product Info */}
                <div className="flex-1">
                  <Link to={`/products/${item.product_id}`}>
                    <h3 className="text-xl mb-2 hover:text-primary transition-colors">
                      {item.products?.name || 'Sản phẩm chưa biết'}
                    </h3>
                  </Link>
                  <p className="text-2xl text-primary font-serif mb-4">
                    {formatPrice(item.products?.price || 0)}
                  </p>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground">Số lượng:</span>
                    <div className="flex items-center border border-border rounded-lg">
                      <button
                        onClick={() => handleUpdateQuantity(item.id, item.quantity, -1)}
                        className="px-3 py-2 hover:bg-muted transition-colors"
                        aria-label="Giảm số lượng"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-6 py-2 border-x border-border min-w-[60px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleUpdateQuantity(item.id, item.quantity, 1)}
                        className="px-3 py-2 hover:bg-muted transition-colors"
                        aria-label="Tăng số lượng"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      className="ml-auto text-destructive hover:text-destructive/80 flex items-center gap-2 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                      Xóa
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-card rounded-xl p-6 shadow-sm sticky top-24">
            <h2 className="text-2xl mb-6">Tóm tắt đơn hàng</h2>
            
            <div className="space-y-3 mb-6 pb-6 border-b border-border">
              <div className="flex justify-between text-muted-foreground">
                <span>Tạm tính ({cartCount} sản phẩm)</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Vận chuyển</span>
                <span>{cartTotal >= 50 ? 'Miễn phí' : formatPrice(5)}</span>
              </div>
            </div>

            <div className="flex justify-between text-xl mb-6">
              <span>Tổng cộng</span>
              <span className="text-primary font-serif">
                {formatPrice(cartTotal + (cartTotal >= 50 ? 0 : 5))}
              </span>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full bg-primary text-primary-foreground px-8 py-4 rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
            >
              Tiến hành thanh toán
              <ArrowRight className="w-5 h-5" />
            </button>

            <div className="mt-6 pt-6 border-t border-border">
              <Link
                to="/products"
                className="text-primary hover:underline text-sm flex items-center justify-center gap-2"
              >
                Tiếp tục mua sắm
              </Link>
            </div>

            {/* Free Shipping Notice */}
            {cartTotal < 50 && (
              <div className="mt-4 bg-muted/50 rounded-lg p-4 text-sm text-center">
                Mua thêm {formatPrice(50 - cartTotal)} để được miễn phí vận chuyển!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}