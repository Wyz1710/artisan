# ⚡ Quick Start: Enable Real Payments (5 Minutes)

## 🎯 What You Need

1. Stripe account (free) - https://stripe.com
2. Terminal access
3. 5 minutes

---

## 🚀 Setup Steps

### 1️⃣ Install Supabase CLI

**macOS/Linux:**
```bash
brew install supabase/tap/supabase
```

**Windows:**
```powershell
scoop install supabase
```

**Or use npm:**
```bash
npm install -g supabase
```

---

### 2️⃣ Login & Link Project

```bash
# Login
supabase login

# Link your project
supabase link --project-ref zsufoqsjmmlctqigrncf
```

---

### 3️⃣ Get Stripe Keys

1. Go to https://dashboard.stripe.com/test/apikeys
2. Make sure you're in **Test mode**
3. Copy your **Secret Key** (starts with `sk_test_`)
4. Copy your **Publishable Key** (starts with `pk_test_`)

---

### 4️⃣ Set Stripe Secret Key

```bash
supabase secrets set STRIPE_SECRET_KEY=sk_test_YOUR_KEY_HERE
```

Replace `sk_test_YOUR_KEY_HERE` with your actual key from Step 3.

---

### 5️⃣ Deploy Payment Function

```bash
supabase functions deploy create-payment-intent
```

Wait for "Deployed successfully" message.

---

### 6️⃣ Update Frontend Publishable Key

1. Open `/src/app/pages/Checkout.tsx`
2. Find line 20:
   ```typescript
   const STRIPE_PUBLISHABLE_KEY = 'pk_test_...';
   ```
3. Replace with your **Publishable Key** from Step 3

---

### 7️⃣ Test It!

1. Start your app: `npm run dev`
2. Add items to cart → Checkout
3. Select "Credit/Debit Card"
4. Use test card: `4242 4242 4242 4242`
   - Expiry: Any future date (12/25)
   - CVC: Any 3 digits (123)
5. Click Pay

✅ **Success!** Check https://dashboard.stripe.com/test/payments

---

## 📋 Test Cards

| Card Number          | Result  |
|---------------------|---------|
| 4242 4242 4242 4242 | Success |
| 4000 0000 0000 0002 | Decline |
| 4000 0025 0000 3155 | 3D Secure |

All test cards work with:
- Any future expiry date
- Any 3-digit CVC
- Any ZIP code

---

## 🔍 Verify Setup

```bash
# Check if function is deployed
supabase functions list

# View function logs
supabase functions logs create-payment-intent

# List secrets (won't show values, just names)
supabase secrets list
```

You should see:
- ✅ `create-payment-intent` in functions list
- ✅ `STRIPE_SECRET_KEY` in secrets list

---

## 🐛 Troubleshooting

### "STRIPE_SECRET_KEY is not set"
```bash
# Set it again
supabase secrets set STRIPE_SECRET_KEY=your_key

# Redeploy
supabase functions deploy create-payment-intent
```

### "Failed to link project"
```bash
# Make sure you're logged in
supabase login

# Try linking again with your project ID
supabase link --project-ref zsufoqsjmmlctqigrncf
```

### "Payment failed"
1. Check your Stripe key is valid
2. Make sure you deployed the function
3. Check function logs: `supabase functions logs create-payment-intent`
4. Try the test card again: 4242 4242 4242 4242

---

## 💰 Going Live (Real Money)

When ready for production:

1. **Complete Stripe verification** (business details, bank account)
2. **Get live keys**: https://dashboard.stripe.com/apikeys (Live mode)
3. **Update secret**:
   ```bash
   supabase secrets set STRIPE_SECRET_KEY=sk_live_YOUR_LIVE_KEY
   ```
4. **Update frontend**: Change `pk_test_` to `pk_live_` in Checkout.tsx
5. **Test with real card** (start with $1 to verify)

---

## 📚 Full Documentation

For detailed setup, PayPal integration, and advanced features:
- See `/SUPABASE-EDGE-FUNCTIONS-SETUP.md`
- See `/PAYMENT-SETUP-INSTRUCTIONS.md`

---

## ✅ Checklist

- [ ] Installed Supabase CLI
- [ ] Logged into Supabase
- [ ] Linked project
- [ ] Got Stripe test keys
- [ ] Set secret key in Supabase
- [ ] Deployed function
- [ ] Updated publishable key in code
- [ ] Tested payment with 4242 card
- [ ] Verified payment in Stripe dashboard

---

**You're all set!** Your app can now process real payments. 🎉

**Questions?** Check the full setup guide or Stripe docs:
- https://supabase.com/docs/guides/functions
- https://stripe.com/docs/payments/quickstart
