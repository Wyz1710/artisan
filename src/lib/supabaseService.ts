import { supabase } from './supabaseClient';

// ============================================
// AUTHENTICATION SERVICE
// ============================================

export const authService = {
  // Sign up new user
  async signUp(email: string, password: string, metadata?: { firstName?: string; lastName?: string }) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: metadata,
      },
    });

    if (error) throw error;

    // Create user profile
    if (data.user) {
      const { error: profileError } = await supabase
        .from('user_profiles')
        .insert({
          id: data.user.id,
          first_name: metadata?.firstName || null,
          last_name: metadata?.lastName || null,
        });

      if (profileError) console.error('Profile creation error:', profileError);
    }

    return data;
  },

  // Sign in existing user
  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    return data;
  },

  // Sign out
  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  // Get current user
  async getCurrentUser() {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    return user;
  },

  // Reset password
  async resetPassword(email: string) {
    const { data, error } = await supabase.auth.resetPasswordForEmail(email);
    if (error) throw error;
    return data;
  },

  // Update password
  async updatePassword(newPassword: string) {
    const { data, error } = await supabase.auth.updateUser({
      password: newPassword,
    });
    if (error) throw error;
    return data;
  },

  // Listen to auth state changes
  onAuthStateChange(callback: (event: string, session: any) => void) {
    return supabase.auth.onAuthStateChange(callback);
  },
};

// ============================================
// USER PROFILE SERVICE
// ============================================

export const userProfileService = {
  // Get user profile
  async getProfile(userId: string) {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) throw error;
    return data;
  },

  // Update user profile
  async updateProfile(userId: string, updates: any) {
    const { data, error } = await supabase
      .from('user_profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },
};

// ============================================
// CATEGORIES SERVICE
// ============================================

export const categoriesService = {
  // Get all categories
  async getAll() {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name');

    if (error) throw error;
    return data;
  },

  // Get category by slug
  async getBySlug(slug: string) {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('slug', slug)
      .single();

    if (error) throw error;
    return data;
  },
};

// ============================================
// PRODUCTS SERVICE
// ============================================

export const productsService = {
  // Get all products with optional filters
  async getAll(filters?: {
    categoryId?: string;
    minPrice?: number;
    maxPrice?: number;
    material?: string;
    inStock?: boolean;
    search?: string;
    sortBy?: 'price-asc' | 'price-desc' | 'rating' | 'newest';
    limit?: number;
    offset?: number;
  }) {
    let query = supabase
      .from('products')
      .select(`
        *,
        categories(name, slug)
      `);

    // Apply filters
    if (filters?.categoryId) {
      query = query.eq('category_id', filters.categoryId);
    }
    if (filters?.minPrice !== undefined) {
      query = query.gte('price', filters.minPrice);
    }
    if (filters?.maxPrice !== undefined) {
      query = query.lte('price', filters.maxPrice);
    }
    if (filters?.material) {
      query = query.eq('material', filters.material);
    }
    if (filters?.inStock !== undefined) {
      query = query.eq('in_stock', filters.inStock);
    }
    if (filters?.search) {
      query = query.or(`name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
    }

    // Apply sorting
    switch (filters?.sortBy) {
      case 'price-asc':
        query = query.order('price', { ascending: true });
        break;
      case 'price-desc':
        query = query.order('price', { ascending: false });
        break;
      case 'rating':
        query = query.order('rating', { ascending: false });
        break;
      case 'newest':
        query = query.order('created_at', { ascending: false });
        break;
      default:
        query = query.order('created_at', { ascending: false });
    }

    // Apply pagination
    if (filters?.limit) {
      query = query.limit(filters.limit);
    }
    if (filters?.offset) {
      query = query.range(filters.offset, filters.offset + (filters.limit || 10) - 1);
    }

    const { data, error } = await query;

    if (error) throw error;
    return data;
  },

  // Get single product with images and story
  async getById(id: string) {
    const { data, error } = await supabase
      .from('products')
      .select(`
        *,
        categories(name, slug),
        product_images(image_url, display_order),
        artisan_stories(story, artisan_name, artisan_location, artisan_image_url)
      `)
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  },

  // Get featured products
  async getFeatured(limit = 8) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('in_stock', true)
      .order('rating', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data;
  },
};

// ============================================
// CART SERVICE
// ============================================

export const cartService = {
  // Get user's cart
  async getCart(userId: string) {
    const { data, error } = await supabase
      .from('cart_items')
      .select(`
        *,
        products(*)
      `)
      .eq('user_id', userId);

    if (error) throw error;
    return data;
  },

  // Add item to cart
  async addItem(userId: string, productId: string, quantity = 1) {
    // Check if item already exists
    const { data: existing } = await supabase
      .from('cart_items')
      .select('*')
      .eq('user_id', userId)
      .eq('product_id', productId)
      .single();

    if (existing) {
      // Update quantity
      const { data, error } = await supabase
        .from('cart_items')
        .update({ quantity: existing.quantity + quantity })
        .eq('id', existing.id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } else {
      // Insert new item
      const { data, error } = await supabase
        .from('cart_items')
        .insert({ user_id: userId, product_id: productId, quantity })
        .select()
        .single();

      if (error) throw error;
      return data;
    }
  },

  // Update cart item quantity
  async updateQuantity(cartItemId: string, quantity: number) {
    if (quantity <= 0) {
      return cartService.removeItem(cartItemId);
    }

    const { data, error } = await supabase
      .from('cart_items')
      .update({ quantity })
      .eq('id', cartItemId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Remove item from cart
  async removeItem(cartItemId: string) {
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('id', cartItemId);

    if (error) throw error;
  },

  // Clear entire cart
  async clearCart(userId: string) {
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('user_id', userId);

    if (error) throw error;
  },

  // Get cart count
  async getCartCount(userId: string) {
    const { count, error } = await supabase
      .from('cart_items')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId);

    if (error) throw error;
    return count || 0;
  },
};

// ============================================
// WISHLIST SERVICE
// ============================================

export const wishlistService = {
  // Get user's wishlist
  async getWishlist(userId: string) {
    const { data, error } = await supabase
      .from('wishlist_items')
      .select(`
        *,
        products(*)
      `)
      .eq('user_id', userId);

    if (error) throw error;
    return data;
  },

  // Add item to wishlist
  async addItem(userId: string, productId: string) {
    const { data, error } = await supabase
      .from('wishlist_items')
      .insert({ user_id: userId, product_id: productId })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Remove item from wishlist
  async removeItem(userId: string, productId: string) {
    const { error } = await supabase
      .from('wishlist_items')
      .delete()
      .eq('user_id', userId)
      .eq('product_id', productId);

    if (error) throw error;
  },

  // Check if product is in wishlist
  async isInWishlist(userId: string, productId: string) {
    const { data, error } = await supabase
      .from('wishlist_items')
      .select('id')
      .eq('user_id', userId)
      .eq('product_id', productId)
      .single();

    if (error && error.code !== 'PGRST116') throw error; // PGRST116 = not found
    return !!data;
  },
};

// ============================================
// ORDERS SERVICE
// ============================================

export const ordersService = {
  // Create new order
  async createOrder(orderData: {
    userId: string;
    cartItems: any[];
    shippingInfo: any;
    paymentMethod: string;
  }) {
    // Calculate totals
    const subtotal = orderData.cartItems.reduce(
      (sum, item) => sum + item.products.price * item.quantity,
      0
    );
    const shippingCost = subtotal > 50 ? 0 : 5.99; // Free shipping over $50
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + shippingCost + tax;

    // Create order
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: orderData.userId,
        subtotal,
        shipping_cost: shippingCost,
        tax,
        total,
        status: 'pending',
        payment_method: orderData.paymentMethod,
        payment_status: 'pending',
        ...orderData.shippingInfo,
      })
      .select()
      .single();

    if (orderError) throw orderError;

    // Create order items
    const orderItems = orderData.cartItems.map((item) => ({
      order_id: order.id,
      product_id: item.product_id,
      product_name: item.products.name,
      product_image_url: item.products.image_url,
      quantity: item.quantity,
      price: item.products.price,
    }));

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems);

    if (itemsError) throw itemsError;

    // Clear cart
    await cartService.clearCart(orderData.userId);

    return order;
  },

  // Get user's orders
  async getUserOrders(userId: string) {
    const { data, error } = await supabase
      .from('orders')
      .select(`
        *,
        order_items(*)
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  // Get single order
  async getOrderById(orderId: string) {
    const { data, error } = await supabase
      .from('orders')
      .select(`
        *,
        order_items(*)
      `)
      .eq('id', orderId)
      .single();

    if (error) throw error;
    return data;
  },

  // Update order status
  async updateOrderStatus(orderId: string, status: string) {
    const { data, error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', orderId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },
};

// ============================================
// REVIEWS SERVICE
// ============================================

export const reviewsService = {
  // Get product reviews
  async getProductReviews(productId: string) {
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .eq('product_id', productId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  // Alias for getProductReviews
  async getByProductId(productId: string) {
    return this.getProductReviews(productId);
  },

  // Create review
  async createReview(review: {
    productId: string;
    userId: string;
    rating: number;
    comment?: string;
  }) {
    const { data, error } = await supabase
      .from('reviews')
      .insert({
        product_id: review.productId,
        user_id: review.userId,
        rating: review.rating,
        comment: review.comment,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Update review
  async updateReview(reviewId: string, updates: { rating?: number; comment?: string }) {
    const { data, error } = await supabase
      .from('reviews')
      .update(updates)
      .eq('id', reviewId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Delete review
  async deleteReview(reviewId: string) {
    const { error } = await supabase
      .from('reviews')
      .delete()
      .eq('id', reviewId);

    if (error) throw error;
  },
};

// ============================================
// TESTIMONIALS SERVICE
// ============================================

export const testimonialsService = {
  // Get featured testimonials
  async getFeatured(limit = 6) {
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .eq('is_featured', true)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data;
  },
};

// ============================================
// STORAGE SERVICE (for product images)
// ============================================

export const storageService = {
  // Upload product image
  async uploadProductImage(file: File, fileName: string) {
    const { data, error } = await supabase.storage
      .from('product-images')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (error) throw error;

    // Get public URL
    const { data: publicData } = supabase.storage
      .from('product-images')
      .getPublicUrl(fileName);

    return publicData.publicUrl;
  },

  // Delete product image
  async deleteProductImage(fileName: string) {
    const { error } = await supabase.storage
      .from('product-images')
      .remove([fileName]);

    if (error) throw error;
  },
};