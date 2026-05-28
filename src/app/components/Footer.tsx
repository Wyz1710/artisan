import { Link } from 'react-router';
import { BsFacebook, BsInstagram, BsTwitterX } from 'react-icons/bs';
import { BiEnvelope } from 'react-icons/bi';

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl mb-4">Artisan</h3>
            <p className="text-muted-foreground mb-4">
              Các sản phẩm thủ công tinh xảo được chế tác với tình yêu từ các nghệ nhân độc lập trên toàn thế giới.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-foreground hover:text-primary transition-colors">
                <BsFacebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-foreground hover:text-primary transition-colors">
                <BsInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-foreground hover:text-primary transition-colors">
                <BsTwitterX className="w-5 h-5" />
              </a>
              <a href="#" className="text-foreground hover:text-primary transition-colors">
                <BiEnvelope className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="mb-4">Cửa hàng</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/products" className="text-muted-foreground hover:text-primary transition-colors">
                  Tất cả sản phẩm
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-muted-foreground hover:text-primary transition-colors">
                  Hàng mới về
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-muted-foreground hover:text-primary transition-colors">
                  Bán chạy nhất
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-muted-foreground hover:text-primary transition-colors">
                  Khuyến mãi
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="mb-4">Dịch vụ khách hàng</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Liên hệ
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Thông tin vận chuyển
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Chính sách đổi trả
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Câu hỏi thường gặp
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="mb-4">Kết nối với chúng tôi</h4>
            <p className="text-muted-foreground mb-4">
              Đăng ký nhận thông tin cập nhật và ưu đãi độc quyền.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email của bạn"
                className="flex-1 px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                Tham gia
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
          <p>&copy; 2026 Artisan. Bảo lưu mọi quyền. Chế tác thủ công với tình yêu.</p>
          <Link 
            to="/admin" 
            className="text-xs hover:text-primary transition-colors mt-2 inline-block"
          >
            Quyền truy cập quản trị
          </Link>
        </div>
      </div>
    </footer>
  );
}