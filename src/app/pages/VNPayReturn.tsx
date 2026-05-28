import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router';
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';
import { useCart } from '../../lib/CartContext';

export function VNPayReturn() {
  const [searchParams] = useSearchParams();
  const { clearCart } = useCart();
  const [status, setStatus] = useState<'verifying' | 'success' | 'error'>('verifying');
  const [errorMsg, setErrorMsg] = useState('');
  const [orderId, setOrderId] = useState('');

  useEffect(() => {
    verifyPayment();
  }, [searchParams]);

  const verifyPayment = async () => {
    try {
      setStatus('verifying');
      
      const queryParams = Object.fromEntries(searchParams.entries());
      
      if (!queryParams.vnp_SecureHash) {
        throw new Error('Không tìm thấy mã chữ ký bảo mật từ VNPay');
      }

      // Invoke verification Edge Function
      const { data, error } = await supabase.functions.invoke('verify-vnpay-payment', {
        body: { queryParams }
      });

      if (error) throw error;

      if (data && data.success) {
        setOrderId(data.orderId);
        setStatus('success');
        // Clear local cart
        await clearCart().catch(err => console.error('Lỗi khi xóa giỏ hàng:', err));
        // Clear sessionStorage buyNowItem
        sessionStorage.removeItem('buyNowItem');
      } else {
        throw new Error(data?.error || 'Xác thực thanh toán thất bại');
      }
    } catch (error: any) {
      console.error('Lỗi khi xác thực thanh toán:', error);
      setStatus('error');
      setErrorMsg(error.message || 'Có lỗi xảy ra trong quá trình xác thực giao dịch.');
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col items-center justify-center min-h-[500px]">
      <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-sm text-center max-w-md w-full">
        {status === 'verifying' && (
          <div className="space-y-6">
            <div className="flex items-center justify-center">
              <Loader2 className="w-16 h-16 animate-spin text-primary" />
            </div>
            <h2 className="text-2xl font-serif">Đang xác thực giao dịch</h2>
            <p className="text-muted-foreground">
              Vui lòng không đóng trình duyệt hoặc tải lại trang trong khi chúng tôi đang xử lý thanh toán của bạn từ VNPay...
            </p>
          </div>
        )}

        {status === 'success' && (
          <div className="space-y-6">
            <div className="flex items-center justify-center text-green-500">
              <CheckCircle2 className="w-16 h-16" />
            </div>
            <h2 className="text-2xl font-serif text-green-600">Thanh toán thành công!</h2>
            <p className="text-muted-foreground">
              Cảm ơn bạn đã mua sắm! Đơn hàng <strong className="font-mono text-foreground">#{orderId.slice(0, 8)}</strong> của bạn đã được thanh toán thành công và đang được chuẩn bị.
            </p>
            <div className="pt-4 flex flex-col gap-3">
              <Link
                to="/account"
                className="w-full bg-primary text-primary-foreground py-3 rounded-lg hover:bg-primary/90 transition-colors inline-block font-medium"
              >
                Xem chi tiết đơn hàng
              </Link>
              <Link
                to="/"
                className="w-full border border-border py-3 rounded-lg hover:bg-muted transition-colors inline-block text-muted-foreground hover:text-foreground"
              >
                Tiếp tục mua sắm
              </Link>
            </div>
          </div>
        )}

        {status === 'error' && (
          <div className="space-y-6">
            <div className="flex items-center justify-center text-destructive">
              <XCircle className="w-16 h-16" />
            </div>
            <h2 className="text-2xl font-serif text-destructive">Thanh toán thất bại</h2>
            <p className="text-muted-foreground">
              {errorMsg}
            </p>
            <div className="pt-4 flex flex-col gap-3">
              <Link
                to="/checkout"
                className="w-full bg-primary text-primary-foreground py-3 rounded-lg hover:bg-primary/90 transition-colors inline-block font-medium"
              >
                Thử thanh toán lại
              </Link>
              <Link
                to="/cart"
                className="w-full border border-border py-3 rounded-lg hover:bg-muted transition-colors inline-block text-muted-foreground hover:text-foreground"
              >
                Quay lại giỏ hàng
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
