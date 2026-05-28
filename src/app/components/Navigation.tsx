import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router';
import { BiSearch, BiCart, BiUser, BiHeart } from 'react-icons/bi';
import { ChevronDown, Watch, Wallet, ShoppingBag, Tag } from 'lucide-react';
import { CurrencySelector } from './CurrencySelector';
import { useCartSafe } from '../../lib/hooks/useCartSafe';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Use safe hook that won't throw errors if provider isn't ready
  const cartContext = useCartSafe();
  const cartCount = cartContext?.cartCount || 0;

  const categoryItems = [
    { name: 'Dây đồng hồ', href: '/products?category=day-dong-ho', description: 'Đồ da thủ công cao cấp cho đồng hồ', icon: Watch },
    { name: 'Ví', href: '/products?category=vi', description: 'Ví da nam nữ thiết kế tinh tế', icon: Wallet },
    { name: 'Túi Xách Tay', href: '/products?category=tui-xach-tay', description: 'Túi xách thời trang chế tác tinh xảo', icon: ShoppingBag },
    { name: 'Dây Lưng', href: '/products?category=day-lung', description: 'Thắt lưng da thật bền bỉ sang trọng', icon: Tag },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <h1 className="text-3xl tracking-tight">Artisan</h1>
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <BiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Tìm kiếm sản phẩm thủ công..."
                className="w-full pl-10 pr-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            <Link
              to="/products"
              className="hidden lg:block text-foreground hover:text-primary transition-colors"
            >
              Cửa hàng
            </Link>
            
            {/* Vietnamese Categories Dropdown Menu */}
            <div 
              className="relative hidden lg:block" 
              ref={dropdownRef}
              onMouseEnter={() => setIsOpen(true)}
              onMouseLeave={() => setIsOpen(false)}
            >
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-1 text-foreground hover:text-primary transition-colors cursor-pointer py-2 font-medium"
                aria-expanded={isOpen}
                aria-haspopup="true"
              >
                <span>Danh mục</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180 text-primary' : ''}`} />
              </button>

              {isOpen && (
                <div className="absolute left-0 mt-1 w-64 bg-card border border-border rounded-xl shadow-xl z-50 p-2 animate-in fade-in slide-in-from-top-1 duration-200">
                  <div className="grid gap-1">
                    {categoryItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          to={item.href}
                          onClick={() => setIsOpen(false)}
                          className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-muted/70 hover:text-primary transition-all duration-200 group/item"
                        >
                          <div className="flex items-center justify-center w-8 h-8 rounded-md bg-primary/10 text-primary group-hover/item:bg-primary group-hover/item:text-primary-foreground transition-colors duration-200">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="text-left">
                            <p className="text-sm font-medium leading-none text-foreground group-hover/item:text-primary transition-colors">{item.name}</p>
                            {item.description && (
                              <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{item.description}</p>
                            )}
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/account"
              className="hidden lg:block text-foreground hover:text-primary transition-colors"
            >
              Giới thiệu
            </Link>
            
            {/* Icons */}
            <CurrencySelector />
            <Link
              to="/account"
              className="text-foreground hover:text-primary transition-colors"
              aria-label="Tài khoản"
            >
              <BiUser className="w-6 h-6" />
            </Link>
            <button
              className="text-foreground hover:text-primary transition-colors"
              aria-label="Danh sách yêu thích"
            >
              <BiHeart className="w-6 h-6" />
            </button>
            <Link
              to="/cart"
              className="relative text-foreground hover:text-primary transition-colors"
              aria-label="Giỏ hàng"
            >
              <BiCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="md:hidden px-4 pb-4">
        <div className="relative">
          <BiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Tìm kiếm..."
            className="w-full pl-10 pr-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>
    </nav>
  );
}