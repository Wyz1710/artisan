# 🇻🇳 Hướng dẫn cấu hình Cổng thanh toán VNPay

Tài liệu này hướng dẫn bạn cách thiết lập và cấu hình cổng thanh toán VNPay thay thế hoàn toàn cho Stripe và PayPal trên dự án Supabase.

---

## 📋 1. Chuẩn bị thông tin cấu hình VNPay

Để kết nối với VNPay (môi trường Sandbox để thử nghiệm), bạn cần đăng ký hoặc sử dụng thông tin cấu hình thử nghiệm tiêu chuẩn của VNPay:

- **VNP_URL**: `https://sandbox.vnpayment.vn/paymentv2/vpcpay.html` (Đã được cấu hình mặc định)
- **VNP_TMN_CODE**: Mã định danh merchant (Terminal ID) do VNPay cung cấp.
- **VNP_HASH_SECRET**: Chuỗi khóa bí mật dùng để tạo chữ ký bảo mật checksum.

> [!NOTE]
> Bạn có thể đăng ký tài khoản test VNPay Sandbox trực tiếp tại trang web quản trị của VNPay dành cho nhà phát triển hoặc liên hệ VNPay để nhận thông tin test nhanh.

---

## 🔑 2. Cài đặt các biến môi trường trên Supabase

Sử dụng Supabase CLI (thông qua `npx`) để thiết lập các thông tin bí mật này lên đám mây nhằm đảm bảo an toàn (không bao giờ lộ key ở frontend):

Chạy lệnh sau trong thư mục dự án của bạn:

```bash
npx supabase secrets set VNP_TMN_CODE=your_tmn_code VNP_HASH_SECRET=your_hash_secret
```

*Thay thế `your_tmn_code` và `your_hash_secret` bằng thông tin của bạn.*

Ví dụ với thông tin Test Sandbox mặc định của VNPay:
```bash
npx supabase secrets set VNP_TMN_CODE=30B8D9N1 VNP_HASH_SECRET=secret
```

---

## 🚀 3. Các hàm Edge Functions đã triển khai

Hệ thống đã được thiết lập tự động triển khai 2 Supabase Edge Functions sau:

1. **`create-vnpay-url`**: Tạo liên kết thanh toán VNPay bảo mật từ thông tin đơn hàng và chữ ký SHA-512.
2. **`verify-vnpay-payment`**: Tiếp nhận và xác thực chữ ký trả về từ VNPay sau giao dịch để cập nhật trạng thái đơn hàng trong Database (`orders` và `payment_status`).

---

## 🧪 4. Quy trình kiểm thử (Testing Flow)

1. Mở trang checkout trên ứng dụng của bạn.
2. Điền thông tin giao hàng và chọn phương thức thanh toán duy nhất là **VNPay**.
3. Bấm **Thanh toán qua VNPay** để được chuyển hướng an toàn sang cổng VNPay Sandbox.
4. Tại trang thanh toán VNPay, sử dụng các thẻ ATM test/thông tin test do VNPay cung cấp:
   - **Ngân hàng**: NCB (Ngân hàng Quốc dân - Thường dùng nhất để test)
   - **Số thẻ**: `9704198526191432198`
   - **Tên chủ thẻ**: `NGUYEN VAN A`
   - **Ngày phát hành**: `07/15`
   - **Mã OTP**: `123456`
5. Sau khi thanh toán thành công hoặc thất bại, bạn sẽ tự động được chuyển hướng về trang: `/checkout/vnpay-return`.
6. Tại đây hệ thống sẽ tự động xác minh giao dịch, làm trống giỏ hàng (nếu thành công) và hiển thị thông tin hóa đơn.
