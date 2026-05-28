// ============================================
// EXAMPLE INTEGRATION COMPONENTS
// ============================================
// These are example components showing how to integrate the Supabase backend
// Copy and adapt these patterns to your actual components

import { useState, useEffect } from 'react';
import { productsService, categoriesService } from './supabaseService';
import { useAuth } from './AuthContext';
import { useCart } from './CartContext';

// ============================================
// Example: Products List Component
// ============================================
export function ProductsListExample() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await productsService.getAll({
        inStock: true,
        sortBy: 'newest',
        limit: 12
      });
      setProducts(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (productId: string) => {
    try {
      await addToCart(productId, 1);
      alert('Added to cart!');
    } catch (err) {
      alert('Please sign in to add items to cart');
    }
  };

  if (loading) return <div>Loading products...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {products.map((product) => (
        <div key={product.id} className="border rounded-lg p-4">
          <img src={product.image_url} alt={product.name} className="w-full h-48 object-cover" />
          <h3>{product.name}</h3>
          <p>${product.price}</p>
          <button 
            onClick={() => handleAddToCart(product.id)}
            className="bg-primary text-white px-4 py-2 rounded"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

// ============================================
// Example: Product Detail Component
// ============================================
export function ProductDetailExample({ productId }: { productId: string }) {
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    loadProduct();
  }, [productId]);

  const loadProduct = async () => {
    try {
      const data = await productsService.getById(productId);
      setProduct(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!product) return <div>Product not found</div>;

  return (
    <div>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p>${product.price}</p>
      
      {/* Product Images Gallery */}
      <div className="grid grid-cols-4 gap-2">
        {product.product_images?.map((img: any, index: number) => (
          <img key={index} src={img.image_url} alt="" />
        ))}
      </div>

      {/* Artisan Story */}
      {product.artisan_stories && (
        <div>
          <h3>Artisan Story</h3>
          <p>{product.artisan_stories.story}</p>
          <p>By {product.artisan_stories.artisan_name}</p>
          <p>From {product.artisan_stories.artisan_location}</p>
        </div>
      )}

      <button onClick={() => addToCart(product.id)}>
        Add to Cart
      </button>
    </div>
  );
}

// ============================================
// Example: Categories List Component
// ============================================
export function CategoriesExample() {
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await categoriesService.getAll();
      setCategories(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {categories.map((category) => (
        <a key={category.id} href={`/products?category=${category.slug}`}>
          <img src={category.image_url} alt={category.name} />
          <h3>{category.name}</h3>
        </a>
      ))}
    </div>
  );
}

// ============================================
// Example: Login Component
// ============================================
export function LoginExample() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signIn } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signIn(email, password);
      alert('Logged in successfully!');
    } catch (err: any) {
      alert('Error: ' + err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required
      />
      <button type="submit">Sign In</button>
    </form>
  );
}

// ============================================
// Example: Cart Component
// ============================================
export function CartExample() {
  const { cart, loading, updateQuantity, removeFromCart, cartTotal } = useCart();

  if (loading) return <div>Loading cart...</div>;

  return (
    <div>
      <h2>Shopping Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="flex items-center gap-4 border-b py-4">
              <img 
                src={item.products.image_url} 
                alt={item.products.name}
                className="w-20 h-20 object-cover"
              />
              <div className="flex-1">
                <h3>{item.products.name}</h3>
                <p>${item.products.price}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                  -
                </button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                  +
                </button>
              </div>
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          ))}
          <div className="mt-4">
            <h3>Total: ${cartTotal.toFixed(2)}</h3>
            <button className="bg-primary text-white px-6 py-2 rounded">
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

// ============================================
// Example: User Profile Component
// ============================================
export function UserProfileExample() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    if (user) {
      loadProfile();
    }
  }, [user]);

  const loadProfile = async () => {
    try {
      const { userProfileService } = await import('./supabaseService');
      const data = await userProfileService.getProfile(user!.id);
      setProfile(data);
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) return <div>Please sign in</div>;

  return (
    <div>
      <h2>My Profile</h2>
      <p>Email: {user.email}</p>
      {profile && (
        <>
          <p>Name: {profile.first_name} {profile.last_name}</p>
          <p>Phone: {profile.phone}</p>
          <p>Address: {profile.address}</p>
        </>
      )}
    </div>
  );
}

// ============================================
// Example: Wishlist Component
// ============================================
export function WishlistExample() {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState<any[]>([]);

  useEffect(() => {
    if (user) {
      loadWishlist();
    }
  }, [user]);

  const loadWishlist = async () => {
    try {
      const { wishlistService } = await import('./supabaseService');
      const data = await wishlistService.getWishlist(user!.id);
      setWishlist(data);
    } catch (err) {
      console.error(err);
    }
  };

  const removeFromWishlist = async (productId: string) => {
    try {
      const { wishlistService } = await import('./supabaseService');
      await wishlistService.removeItem(user!.id, productId);
      loadWishlist();
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) return <div>Please sign in</div>;

  return (
    <div>
      <h2>My Wishlist</h2>
      {wishlist.length === 0 ? (
        <p>Your wishlist is empty</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {wishlist.map((item) => (
            <div key={item.id} className="border rounded p-4">
              <img src={item.products.image_url} alt={item.products.name} />
              <h3>{item.products.name}</h3>
              <p>${item.products.price}</p>
              <button onClick={() => removeFromWishlist(item.product_id)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
