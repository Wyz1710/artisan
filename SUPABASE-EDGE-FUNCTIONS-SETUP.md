# 🚀 Supabase Edge Functions Setup Guide

## What We're Setting Up

You now have **real payment processing** integrated with Supabase Edge Functions! This guide will help you deploy the backend and configure your Stripe/PayPal credentials.

---

## 📋 Prerequisites

- Supabase project (you already have this)
- Stripe account (free at https://stripe.com)
- PayPal developer account (optional, for PayPal payments)
- Terminal/Command Line access

---

## 🛠️ Step 1: Install Supabase CLI

### macOS / Linux:
```bash
brew install supabase/tap/supabase
```

### Windows:
```powershell
scoop bucket add supabase https://github.com/supabase/scoop-bucket.git
scoop install supabase
```

### Alternative (npm):
```bash
npm install -g supabase
```

### Verify Installation:
```bash
supabase --version
```

---

## 🔐 Step 2: Login to Supabase

```bash
supabase login
```

This will open your browser to authenticate. Follow the prompts.

---

## 📂 Step 3: Link Your Project

In your project directory (where this README is):

```bash
supabase link --project-ref zsufoqsjmmlctqigrncf
```

When prompted, enter your database password (the one you created when setting up Supabase).

**Don't remember your password?**
1. Go to https://supabase.com/dashboard/project/zsufoqsjmmlctqigrncf/settings/database
2. Reset your database password

---

## 💳 Step 4: Get Your Stripe Keys

### For Testing (Recommended to Start):

1. Go to https://dashboard.stripe.com/test/apikeys
2. Click "Developers" → "API keys"
3. Make sure you're in **"Test mode"** (toggle in top right)
4. Copy your **Secret key** (starts with `sk_test_...`)

### For Production (Real Payments):

1. Complete Stripe account verification
2. Go to https://dashboard.stripe.com/apikeys
3. Switch to **"Live mode"**
4. Copy your **Secret key** (starts with `sk_live_...`)

⚠️ **NEVER share or commit your secret key!**

---

## 🔑 Step 5: Set Your Stripe Secret Key

In your terminal:

```bash
supabase secrets set STRIPE_SECRET_KEY=sk_test_YOUR_KEY_HERE
```

Replace `sk_test_YOUR_KEY_HERE` with your actual Stripe secret key.

**Example:**
```bash
supabase secrets set STRIPE_SECRET_KEY=sk_test_51QdnJQP3pP3pP3pP3pP3pP3pP3pP3pP3pP3pP3pP3pP3pP3pP3pP
```

✅ **Success!** Your secret key is now securely stored in Supabase.

---

## 💰 Step 6: PayPal Setup (Optional)

Only if you want to enable PayPal payments:

### Get PayPal Credentials:

1. Go to https://developer.paypal.com/dashboard
2. Create an app or use existing one
3. Copy your **Client ID** and **Secret**

### For Testing (Sandbox):
```bash
supabase secrets set PAYPAL_CLIENT_ID=your_sandbox_client_id
supabase secrets set PAYPAL_CLIENT_SECRET=your_sandbox_secret
supabase secrets set PAYPAL_MODE=sandbox
```

### For Production (Live):
```bash
supabase secrets set PAYPAL_CLIENT_ID=your_live_client_id
supabase secrets set PAYPAL_CLIENT_SECRET=your_live_secret
supabase secrets set PAYPAL_MODE=live
```

---

## 🚀 Step 7: Deploy Edge Functions

Deploy the Stripe payment function:

```bash
supabase functions deploy create-payment-intent
```

If you set up PayPal, also deploy:

```bash
supabase functions deploy verify-paypal-payment
```

You should see output like:
```
Deploying function create-payment-intent...
Deployed create-payment-intent (version: v1)
```

✅ **Your backend is now live!**

---

## ✅ Step 8: Verify Deployment

Check your deployed functions:

```bash
supabase functions list
```

You should see:
- `create-payment-intent` - deployed
- `verify-paypal-payment` - deployed (if you set up PayPal)

---

## 🧪 Step 9: Test Your Payment Integration

### Update Your Stripe Publishable Key:

1. Open `/src/app/pages/Checkout.tsx`
2. Find line 20:
   ```typescript
   const STRIPE_PUBLISHABLE_KEY = 'pk_test_...';
   ```
3. Replace with your **publishable key** from https://dashboard.stripe.com/test/apikeys
   - Use `pk_test_...` for testing
   - Use `pk_live_...` for production

### Test the Payment:

1. Start your app: `npm run dev`
2. Add items to cart
3. Go to checkout
4. Select "Credit/Debit Card"
5. Use test card: **4242 4242 4242 4242**
   - Expiry: Any future date (e.g., 12/25)
   - CVC: Any 3 digits (e.g., 123)
   - ZIP: Any 5 digits (e.g., 12345)
6. Click "Pay"

### What Should Happen:

✅ Payment processes (you'll see "Processing..." spinner)  
✅ Success message appears  
✅ Order is created in your database  
✅ Check Stripe Dashboard to see the payment!

Go to: https://dashboard.stripe.com/test/payments

---

## 🔍 Troubleshooting

### Error: "STRIPE_SECRET_KEY is not set"

**Solution:**
```bash
supabase secrets set STRIPE_SECRET_KEY=your_actual_key
supabase functions deploy create-payment-intent
```

### Error: "Failed to create payment intent"

**Check:**
1. Is your Stripe key valid? Test at https://dashboard.stripe.com/test/apikeys
2. Did you deploy the function? Run `supabase functions list`
3. Check function logs:
   ```bash
   supabase functions logs create-payment-intent
   ```

### Error: "Network request failed"

**Check:**
1. Is your Supabase project URL correct in `/src/lib/supabaseClient.ts`?
2. Are you connected to the internet?
3. Try redeploying:
   ```bash
   supabase functions deploy create-payment-intent
   ```

### CORS Error:

The functions already include CORS headers. If you still see CORS errors:
1. Check that you're using the correct Supabase URL
2. Verify your anon key is correct
3. Redeploy the function

---

## 🔒 Security Checklist

Before going to production:

- [ ] Stripe Secret Key is stored in Supabase (not in code)
- [ ] Using HTTPS (Supabase provides this automatically)
- [ ] Test mode works correctly
- [ ] Switch to live keys only when ready for real payments
- [ ] Set up Stripe webhooks for payment confirmations
- [ ] Enable 3D Secure for European customers
- [ ] Configure payment receipt emails

---

## 💰 Going Live (Real Payments)

When ready to accept real money:

### 1. Complete Stripe Verification
- Business details
- Bank account
- Tax information

### 2. Get Live Keys
- Go to https://dashboard.stripe.com/apikeys
- Switch to "Live mode"
- Copy your live keys

### 3. Update Supabase Secrets
```bash
supabase secrets set STRIPE_SECRET_KEY=sk_live_YOUR_LIVE_KEY
```

### 4. Update Frontend
In `/src/app/pages/Checkout.tsx`:
```typescript
const STRIPE_PUBLISHABLE_KEY = 'pk_live_YOUR_LIVE_KEY';
```

### 5. Test with Real Card
Use a real card with a small amount ($1) to verify everything works.

### 6. Monitor Payments
https://dashboard.stripe.com/payments

---

## 📊 Viewing Secrets

You can't view secrets directly (for security), but you can list them:

```bash
supabase secrets list
```

To update a secret:
```bash
supabase secrets set SECRET_NAME=new_value
```

---

## 🔄 Local Development

To test Edge Functions locally:

### 1. Start Local Supabase:
```bash
supabase start
```

### 2. Create Local `.env` File:
Create `/supabase/.env`:
```env
STRIPE_SECRET_KEY=sk_test_your_test_key
PAYPAL_CLIENT_ID=your_client_id
PAYPAL_CLIENT_SECRET=your_secret
PAYPAL_MODE=sandbox
```

### 3. Serve Functions Locally:
```bash
supabase functions serve create-payment-intent --env-file ./supabase/.env
```

### 4. Update Frontend for Local Testing:
In StripeCardForm.tsx, temporarily change:
```typescript
const response = await fetch(
  'http://localhost:54321/functions/v1/create-payment-intent',
  // ... rest of config
);
```

⚠️ **Remember to change back to production URL before deploying!**

---

## 📚 Useful Commands

```bash
# List all functions
supabase functions list

# View function logs
supabase functions logs create-payment-intent

# View recent logs
supabase functions logs create-payment-intent --tail

# Delete a function
supabase functions delete create-payment-intent

# List secrets
supabase secrets list

# Unset a secret
supabase secrets unset STRIPE_SECRET_KEY
```

---

## 🎯 Next Steps

After successful setup:

1. ✅ Test with Stripe test cards
2. ✅ Set up Stripe webhooks (for payment confirmations)
3. ✅ Add order confirmation emails
4. ✅ Implement refund functionality
5. ✅ Set up payment analytics
6. ✅ Configure tax calculation (Stripe Tax)
7. ✅ Add subscription support (if needed)

---

## 📞 Support Resources

- **Supabase Edge Functions**: https://supabase.com/docs/guides/functions
- **Stripe API**: https://stripe.com/docs/api
- **Stripe Testing**: https://stripe.com/docs/testing
- **PayPal Integration**: https://developer.paypal.com/docs/checkout/

---

## ✨ What You've Accomplished

🎉 **Congratulations!** You now have:

✅ Secure payment processing with Stripe  
✅ Backend hosted on Supabase Edge Functions  
✅ Secret keys protected (never exposed to frontend)  
✅ Ready for both test and live payments  
✅ Scalable infrastructure that handles thousands of transactions  

**Your customers can now make real purchases!** 💳

---

## 🚨 Important Reminders

1. **Never commit secret keys to Git**
2. Always start with test mode
3. Test thoroughly before going live
4. Monitor your Stripe dashboard regularly
5. Set up proper error handling and logging
6. Configure payment dispute handling
7. Comply with local payment regulations

---

**Need Help?** 
- Check Supabase docs: https://supabase.com/docs
- Join Stripe Discord: https://discord.gg/stripe
- Check your function logs: `supabase functions logs create-payment-intent`

Happy selling! 🚀
