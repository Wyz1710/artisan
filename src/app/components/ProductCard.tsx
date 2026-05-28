import { Link } from 'react-router';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { useState } from 'react';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    image_url: string | null;
    material: string | null;
    rating: number;
    review_count: number;
    in_stock: boolean;
  };
}

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      to={`/product/${product.id}`}
      className="group block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-muted">
          {product.image_url && (
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          )}
          
          {/* Overlay with buttons on hover */}
          <div 
            className={`absolute inset-0 bg-black/20 flex items-center justify-center gap-2 transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <button
              onClick={(e) => {
                e.preventDefault();
                // Add to cart logic
              }}
              className="bg-card p-3 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
              aria-label="Thêm vào giỏ"
              disabled={!product.in_stock}
            >
              <ShoppingCart className="w-5 h-5" />
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                // Add to wishlist logic
              }}
              className="bg-card p-3 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
              aria-label="Thêm vào danh sách yêu thích"
            >
              <Heart className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-serif line-clamp-1">{product.name}</h3>
            {product.rating > 0 && (
              <div className="flex items-center gap-1 text-sm shrink-0">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span>{product.rating.toFixed(1)}</span>
              </div>
            )}
          </div>
          
          {product.material && (
            <p className="text-sm text-muted-foreground mb-2">{product.material}</p>
          )}
          
          <div className="flex items-center justify-between">
            <span className="text-xl font-serif text-primary">
              ${product.price.toFixed(2)}
            </span>
            {product.review_count > 0 && (
              <span className="text-xs text-muted-foreground">
                {product.review_count} đánh giá
              </span>
            )}
          </div>

          {!product.in_stock && (
            <div className="mt-2">
              <span className="text-xs text-destructive">Hết hàng</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}