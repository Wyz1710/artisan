import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { Check, CreditCard, MapPin, Package, Truck, Globe, Loader2 } from 'lucide-react';
import { useCurrencySafe, SUPPORTED_CURRENCIES } from '../../lib/CurrencyContext';
import { useAuth } from '../../lib/AuthContext';
import { getUserProfile, upsertUserProfile } from '../../lib/profile-api';
import { useModal } from '../../lib/ModalContext';
import { supabase } from '../../lib/supabaseClient';
import { useCart } from '../../lib/CartContext';

// Shipping origin: Ha Tinh City, Ha Tinh Province, Vietnam
const ORIGIN = {
  city: 'Ha Tinh City',
  province: 'Ha Tinh Province',
  country: 'Vietnam'
};

// Realistic shipping fee calculator based on destination
const calculateShippingFee = (
  subtotal: number,
  country: string,
  city: string,
  shippingMethod: 'standard' | 'express'
): number => {
  if (subtotal === 0) return 0;

  const isVietnam = country === 'Vietnam';
  
  // All prices are returned in USD for consistency
  // Vietnam Domestic Shipping
  if (isVietnam) {
    const isHaTinh = city.toLowerCase().includes('ha tinh');
    
    if (isHaTinh) {
      // Local delivery within Ha Tinh
      return shippingMethod === 'express' ? 0.80 : 0.60; // USD
    } else {
      // Domestic shipping to other provinces
      const distance = estimateDistanceInVietnam(city);
      
      if (shippingMethod === 'express') {
        // Express: $1.20-$3.20 based on distance
        if (distance === 'near') return 1.20;
        if (distance === 'medium') return 2.00;
        return 3.20;
      } else {
        // Standard: $0.80-$2.00 based on distance
        if (distance === 'near') return 0.80;
        if (distance === 'medium') return 1.40;
        return 2.00;
      }
    }
  }
  
  // International Shipping
  const region = getRegion(country);
  const weightClass = getWeightClass(subtotal);
  
  if (shippingMethod === 'express') {
    // International Express (DHL, FedEx)
    if (region === 'asia') {
      if (weightClass === 'light') return 18;
      if (weightClass === 'medium') return 26;
      return 36;
    } else if (region === 'oceania') {
      if (weightClass === 'light') return 22;
      if (weightClass === 'medium') return 32;
      return 44;
    } else if (region === 'europe' || region === 'americas') {
      if (weightClass === 'light') return 28;
      if (weightClass === 'medium') return 40;
      return 56;
    } else {
      // Africa, Middle East
      if (weightClass === 'light') return 32;
      if (weightClass === 'medium') return 48;
      return 64;
    }
  } else {
    // International Standard (Air Mail)
    if (region === 'asia') {
      if (weightClass === 'light') return 8;
      if (weightClass === 'medium') return 14;
      return 20;
    } else if (region === 'oceania') {
      if (weightClass === 'light') return 11;
      if (weightClass === 'medium') return 18;
      return 26;
    } else if (region === 'europe' || region === 'americas') {
      if (weightClass === 'light') return 14;
      if (weightClass === 'medium') return 22;
      return 32;
    } else {
      // Africa, Middle East
      if (weightClass === 'light') return 16;
      if (weightClass === 'medium') return 26;
      return 38;
    }
  }
};

// Estimate distance within Vietnam based on city
const estimateDistanceInVietnam = (city: string): 'near' | 'medium' | 'far' => {
  const cityLower = city.toLowerCase();
  
  // Near: Central Vietnam cities close to Ha Tinh
  const nearCities = ['hue', 'da nang', 'quang binh', 'quang tri', 'nghe an', 'thanh hoa'];
  if (nearCities.some(c => cityLower.includes(c))) return 'near';
  
  // Medium: Northern and some southern cities
  const mediumCities = ['hanoi', 'hai phong', 'ninh binh', 'nam dinh', 'vinh', 'hue', 'nha trang', 'quy nhon'];
  if (mediumCities.some(c => cityLower.includes(c))) return 'medium';
  
  // Far: Ho Chi Minh and southern cities
  return 'far';
};

// Get region for international shipping
const getRegion = (country: string): string => {
  const countryLower = country.toLowerCase();
  
  // Asia
  const asia = ['thailand', 'singapore', 'malaysia', 'indonesia', 'philippines', 'cambodia', 'laos', 'myanmar', 'china', 'japan', 'korea', 'south korea', 'taiwan', 'hong kong', 'india', 'bangladesh', 'pakistan', 'sri lanka'];
  if (asia.some(c => countryLower.includes(c))) return 'asia';
  
  // Oceania
  const oceania = ['australia', 'new zealand', 'fiji'];
  if (oceania.some(c => countryLower.includes(c))) return 'oceania';
  
  // Europe
  const europe = ['united kingdom', 'uk', 'france', 'germany', 'italy', 'spain', 'netherlands', 'belgium', 'switzerland', 'austria', 'poland', 'czech', 'portugal', 'greece', 'sweden', 'norway', 'denmark', 'finland'];
  if (europe.some(c => countryLower.includes(c))) return 'europe';
  
  // Americas
  const americas = ['united states', 'usa', 'canada', 'mexico', 'brazil', 'argentina', 'chile', 'colombia', 'peru'];
  if (americas.some(c => countryLower.includes(c))) return 'americas';
  
  // Default: other regions (Africa, Middle East)
  return 'other';
};

// Estimate weight class based on order value
const getWeightClass = (subtotal: number): 'light' | 'medium' | 'heavy' => {
  if (subtotal < 500000) return 'light'; // Under $20
  if (subtotal < 1250000) return 'medium'; // $20-50
  return 'heavy'; // Over $50
};

export function Checkout() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [buyNowItem, setBuyNowItem] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState<'vnpay'>('vnpay');
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  const { currency, setCurrency, formatPrice, exchangeRates } = useCurrencySafe();
  const { user } = useAuth();
  const { showSuccess } = useModal();
  const { items: cartItems, clearCart } = useCart();
  const [formData, setFormData] = useState({
    // Shipping
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'Vietnam',
  });

  useEffect(() => {
    // Check if there's a "Buy Now" item in sessionStorage
    const item = sessionStorage.getItem('buyNowItem');
    if (item) {
      setBuyNowItem(JSON.parse(item));
    }

    // Load user profile if authenticated
    if (user) {
      loadUserProfile();
    }
  }, [user]);

  const loadUserProfile = async () => {
    if (!user) return;

    try {
      const profile = await getUserProfile(user.id);
      if (profile) {
        setFormData(prev => ({
          ...prev,
          firstName: profile.first_name || '',
          lastName: profile.last_name || '',
          email: profile.email || user.email || '',
          phone: profile.phone || '',
          address: profile.address || '',
          city: profile.city || '',
          state: profile.state || '',
          zipCode: profile.zip_code || '',
          country: profile.country || 'Vietnam',
        }));

        // Set preferred payment method
        if (profile.preferred_payment_method === 'vnpay') {
          setPaymentMethod('vnpay');
        }
      } else {
        // No profile exists, use auth data
        setFormData(prev => ({
          ...prev,
          email: user.email || '',
          firstName: user.user_metadata?.first_name || '',
          lastName: user.user_metadata?.last_name || '',
        }));
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  };

  const saveUserProfile = async () => {
    if (!user) return;

    try {
      await upsertUserProfile(user.id, {
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        zip_code: formData.zipCode,
        country: formData.country,
        preferred_payment_method: paymentMethod,
      });
    } catch (error) {
      console.error('Error saving profile:', error);
    }
  };

  // Calculate items to display and process
  const displayItems = buyNowItem 
    ? [{ 
        id: buyNowItem.id,
        name: buyNowItem.name,
        image: buyNowItem.image_url,
        price: buyNowItem.price,
        quantity: buyNowItem.quantity
      }]
    : (cartItems || []);

  // Calculate subtotal, shipping, and total
  const subtotal = displayItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingFee = calculateShippingFee(
    subtotal,
    formData.country,
    formData.city,
    shippingMethod
  );
  const total = subtotal + shippingFee;

  // Available countries
  const countries = [
    'Vietnam',
    'Thailand',
    'Singapore',
    'Malaysia',
    'Indonesia',
    'Philippines',
    'Cambodia',
    'Laos',
    'Myanmar',
    'China',
    'Japan',
    'South Korea',
    'Taiwan',
    'Hong Kong',
    'India',
    'Australia',
    'New Zealand',
    'United States',
    'United Kingdom',
    'Canada',
    'France',
    'Germany',
    'Italy',
    'Spain',
    'Netherlands',
  ].sort();

  const steps = [
    { num: 1, title: 'Giao hàng', icon: MapPin },
    { num: 2, title: 'Thanh toán', icon: CreditCard },
    { num: 3, title: 'Xác nhận', icon: Package },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Handle order submission
      handlePlaceOrder();
    }
  };

  const handlePlaceOrder = async () => {
    try {
      setIsRedirecting(true);
      // Get current user
      const { data: { user } } = await supabase.auth.getUser();
      
      // Calculate totals
      const finalShippingFee = calculateShippingFee(
        subtotal,
        formData.country,
        formData.city,
        shippingMethod
      );

      const finalTotal = subtotal + finalShippingFee;

      // Create order in database
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_id: user?.id || null,
          status: 'pending',
          total: finalTotal,
          subtotal: subtotal,
          shipping_cost: finalShippingFee,
          tax: 0,
          shipping_first_name: formData.firstName,
          shipping_last_name: formData.lastName,
          shipping_email: formData.email,
          shipping_phone: formData.phone,
          shipping_address: formData.address,
          shipping_city: formData.city,
          shipping_state: formData.state,
          shipping_zip_code: formData.zipCode,
          shipping_country: formData.country,
          payment_method: paymentMethod,
          payment_status: 'pending',
        })
        .select()
        .single();

      if (orderError) throw orderError;

      // Create order items
      const orderItems = displayItems.map(item => ({
        order_id: order.id,
        product_id: item.id,
        product_name: item.name,
        product_image_url: item.image,
        quantity: item.quantity,
        price: item.price,
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

      if (itemsError) throw itemsError;

      // Save user profile (async, don't block the user)
      saveUserProfile().catch(err => {
        console.error('Failed to save profile, but order was successful:', err);
      });

      // Calculate amount in VND (VNPay only supports VND)
      const vndRate = exchangeRates['VND'] || 25400;
      const amountVND = Math.round(finalTotal * vndRate);

      // Call Edge Function to create VNPay URL
      const { data: funcData, error: funcError } = await supabase.functions.invoke('create-vnpay-url', {
        body: {
          orderId: order.id,
          amount: amountVND,
          orderInfo: `Thanh toan don hang ${order.id.slice(0, 8)}`,
          returnUrl: `${window.location.origin}/checkout/vnpay-return`,
          ipAddr: '127.0.0.1',
        }
      });

      if (funcError || !funcData?.paymentUrl) {
        throw new Error(funcError?.message || 'Không thể tạo liên kết thanh toán VNPay');
      }

      // Redirect to VNPay Gateway
      window.location.href = funcData.paymentUrl;
    } catch (error: any) {
      console.error('Error placing order:', error);
      alert(error.message || 'Đặt hàng thất bại. Vui lòng thử lại.');
      setIsRedirecting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-5xl font-serif">Thanh toán</h1>
        
        {/* Currency Selector */}
        <div className="flex items-center gap-3">
          <Globe className="w-5 h-5 text-muted-foreground" />
          <select
            value={currency.code}
            onChange={(e) => {
              const selected = SUPPORTED_CURRENCIES.find(c => c.code === e.target.value);
              if (selected) setCurrency(selected);
            }}
            className="px-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm"
          >
            {SUPPORTED_CURRENCIES.map((curr) => (
              <option key={curr.code} value={curr.code}>
                {curr.code} - {curr.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="mb-12">
        <div className="flex items-center justify-center gap-4">
          {steps.map((s, index) => (
            <div key={s.num} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                    step > s.num
                      ? 'bg-primary text-primary-foreground'
                      : step === s.num
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {step > s.num ? (
                    <Check className="w-6 h-6" />
                  ) : (
                    <s.icon className="w-6 h-6" />
                  )}
                </div>
                <span
                  className={`text-sm mt-2 ${
                    step >= s.num ? 'text-foreground' : 'text-muted-foreground'
                  }`}
                >
                  {s.title}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`w-24 h-0.5 mx-4 transition-colors ${
                    step > s.num ? 'bg-primary' : 'bg-muted'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-card rounded-xl p-8 shadow-sm">
            {/* Step 1: Shipping */}
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl mb-6 font-medium">Thông tin giao hàng</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-2 text-sm font-medium">Tên</label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-sm font-medium">Họ</label>
                    <input
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-2 text-sm font-medium">Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-sm font-medium">Số điện thoại</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-sm font-medium">Địa chỉ nhận hàng</label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block mb-2 text-sm font-medium">Thành phố</label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-sm font-medium">Tỉnh / Thành phố (Không bắt buộc)</label>
                    <input
                      type="text"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-sm font-medium">Mã bưu chính</label>
                    <input
                      type="text"
                      required
                      value={formData.zipCode}
                      onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                      className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-2 text-sm font-medium">Quốc gia</label>
                    <select
                      required
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      {countries.map(country => (
                        <option key={country} value={country}>{country === 'Vietnam' ? 'Việt Nam' : country}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block mb-2 text-sm font-medium">Phương thức vận chuyển</label>
                    <select
                      required
                      value={shippingMethod}
                      onChange={(e) => setShippingMethod(e.target.value as 'standard' | 'express')}
                      className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="standard">Tiêu chuẩn (3-5 ngày)</option>
                      <option value="express">Hỏa tốc (1-2 ngày)</option>
                    </select>
                  </div>
                </div>

                {/* Shipping Info Panel */}
                <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Truck className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                    <div className="flex-1 text-sm">
                      <p className="font-medium text-blue-900 dark:text-blue-100 mb-2">Thông tin vận chuyển</p>
                      <div className="space-y-1 text-blue-800 dark:text-blue-200">
                        <p><span className="font-medium">Gửi từ:</span> Thành phố Hà Tĩnh, Tỉnh Hà Tĩnh, Việt Nam</p>
                        <p><span className="font-medium">Phương thức:</span> {shippingMethod === 'express' ? 'Hỏa tốc (1-2 ngày)' : 'Tiêu chuẩn (3-5 ngày)'}</p>
                        {formData.country && formData.city && (
                          <p><span className="font-medium">Phí ước tính:</span> {formatPrice(shippingFee)}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Payment */}
            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl mb-6 font-medium">Thông tin thanh toán</h2>
                
                {/* Payment Method Selection */}
                <div className="space-y-4">
                  <label className="block mb-2 text-sm font-medium">Chọn phương thức thanh toán</label>
                  <div className="grid grid-cols-1 gap-4">
                    <button
                      type="button"
                      className="p-6 border-2 border-primary bg-primary/5 rounded-lg transition-all flex flex-col items-center gap-3 w-full text-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center text-primary text-xl font-bold">
                        VN
                      </div>
                      <span className="font-semibold text-lg">Cổng thanh toán VNPay</span>
                      <span className="text-sm text-muted-foreground text-center">
                        Thanh toán an toàn qua ATM nội địa, Thẻ quốc tế (Visa, Mastercard, JCB), hoặc quét mã QR VNPay-QR.
                      </span>
                      <Check className="w-6 h-6 text-primary mt-1" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl mb-6 font-medium">Kiểm tra lại đơn hàng</h2>
                
                {/* Shipping Info */}
                <div className="bg-muted/50 rounded-lg p-6">
                  <h3 className="mb-4 flex items-center gap-2 font-medium">
                    <MapPin className="w-5 h-5" />
                    Địa chỉ nhận hàng
                  </h3>
                  <p className="text-muted-foreground">
                    {formData.firstName} {formData.lastName}<br />
                    {formData.address}<br />
                    {formData.city}, {formData.state} {formData.zipCode}<br />
                    {formData.email} | {formData.phone}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-primary text-sm mt-2 hover:underline"
                  >
                    Chỉnh sửa
                  </button>
                </div>

                {/* Payment Info */}
                <div className="bg-muted/50 rounded-lg p-6">
                  <h3 className="mb-4 flex items-center gap-2 font-medium">
                    <CreditCard className="w-5 h-5" />
                    Phương thức thanh toán
                  </h3>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-primary font-bold">
                      VN
                    </div>
                    <div>
                      <p className="text-muted-foreground">VNPay</p>
                      <p className="text-sm text-muted-foreground">Chuyển hướng sang cổng thanh toán VNPay để xử lý giao dịch an toàn.</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-primary text-sm mt-2 hover:underline"
                  >
                    Chỉnh sửa
                  </button>
                </div>

                {/* Order Items */}
                <div className="bg-muted/50 rounded-lg p-6">
                  <h3 className="mb-4 flex items-center gap-2 font-medium">
                    <Package className="w-5 h-5" />
                    Sản phẩm trong đơn hàng
                  </h3>
                  {displayItems.length > 0 ? (
                    <div className="space-y-3">
                      {displayItems.map((item) => (
                        <div key={item.id} className="flex items-center gap-4">
                          {item.image && (
                            <img 
                              src={item.image} 
                              alt={item.name}
                              className="w-16 h-16 object-cover rounded-lg"
                            />
                          )}
                          <div className="flex-1">
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-muted-foreground">Số lượng: {item.quantity}</p>
                          </div>
                          <p className="font-medium">{formatPrice(item.price * item.quantity)}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">Không có sản phẩm nào trong giỏ hàng</p>
                  )}
                </div>

                {/* Payment Processing Section */}
                <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-6 border-2 border-primary/20">
                  <h3 className="mb-4 text-lg font-medium">Hoàn tất thanh toán</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Nhấp vào nút bên dưới để chuyển hướng sang cổng thanh toán VNPay. Số tiền thanh toán sẽ được quy đổi sang VND: <strong className="text-foreground">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(total * (exchangeRates['VND'] || 25400))}</strong>.
                  </p>
                  
                  <button
                    type="button"
                    onClick={handlePlaceOrder}
                    disabled={isRedirecting}
                    className="w-full bg-primary text-primary-foreground py-3 rounded-lg hover:bg-primary/90 transition-colors font-medium flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isRedirecting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Đang chuyển hướng sang VNPay...
                      </>
                    ) : (
                      'Thanh toán qua VNPay'
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-4 mt-8">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-8 py-3 border border-border rounded-lg hover:bg-muted transition-colors cursor-pointer"
                >
                  Quay lại
                </button>
              )}
              {step < 3 && (
                <button
                  type="submit"
                  className="flex-1 bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors cursor-pointer"
                >
                  Tiếp tục
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-card rounded-xl p-6 shadow-sm sticky top-24">
            <h2 className="text-2xl mb-6 font-serif">Tóm tắt đơn hàng</h2>

            {/* Order Items */}
            {displayItems.length > 0 ? (
              <div className="space-y-4 mb-4 pb-4 border-b border-border">
                {displayItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    {item.image && (
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                    )}
                    <div className="flex-1">
                      <p className="font-medium text-sm">{item.name}</p>
                      <p className="text-xs text-muted-foreground">SL: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-medium">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-4 text-muted-foreground text-sm mb-4 border-b border-border">
                <p>Không có sản phẩm nào trong giỏ hàng</p>
              </div>
            )}

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tạm tính</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Phí vận chuyển</span>
                <span className={shippingFee === 0 ? 'text-green-600 font-medium' : ''}>
                  {shippingFee === 0 ? 'Miễn phí' : formatPrice(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between items-baseline pt-3 border-t border-border">
                <span className="text-xl">Tổng cộng</span>
                <span className="text-3xl font-serif text-primary">{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}