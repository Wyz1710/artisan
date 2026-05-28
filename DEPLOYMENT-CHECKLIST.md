# ✅ Payment Deployment Checklist

Use this checklist to ensure your payment system is set up correctly.

---

## 🎯 Phase 1: Initial Setup (5 minutes)

- [ ] **Install Supabase CLI**
  ```bash
  brew install supabase/tap/supabase
  # or: npm install -g supabase
  ```

- [ ] **Verify installation**
  ```bash
  supabase --version
  ```
  Should show version number

- [ ] **Login to Supabase**
  ```bash
  supabase login
  ```
  Browser opens for authentication

- [ ] **Link your project**
  ```bash
  supabase link --project-ref zsufoqsjmmlctqigrncf
  ```
  Enter database password when prompted

---

## 💳 Phase 2: Stripe Setup (3 minutes)

- [ ] **Create Stripe account** (if you don't have one)
  Go to: https://stripe.com

- [ ] **Get test keys**
  1. Go to: https://dashboard.stripe.com/test/apikeys
  2. Make sure "Test mode" toggle is ON
  3. Copy **Secret key** (starts with `sk_test_`)
  4. Copy **Publishable key** (starts with `pk_test_`)

- [ ] **Set secret key in Supabase**
  ```bash
  supabase secrets set STRIPE_SECRET_KEY=sk_test_YOUR_KEY_HERE
  ```
  Replace with your actual secret key

- [ ] **Verify secret was set**
  ```bash
  supabase secrets list
  ```
  Should show STRIPE_SECRET_KEY in the list

---

## 🚀 Phase 3: Deploy Backend (2 minutes)

- [ ] **Deploy payment function**
  ```bash
  supabase functions deploy create-payment-intent
  ```
  Wait for "Deployed successfully"

- [ ] **Verify deployment**
  ```bash
  supabase functions list
  ```
  Should show `create-payment-intent` in the list

- [ ] **Optional: Deploy PayPal function** (skip if not using PayPal)
  ```bash
  supabase functions deploy verify-paypal-payment
  ```

---

## 💻 Phase 4: Update Frontend (1 minute)

- [ ] **Update Stripe publishable key**
  1. Open `/src/app/pages/Checkout.tsx`
  2. Find line ~20: `const STRIPE_PUBLISHABLE_KEY = '...'`
  3. Replace with your **pk_test_...** key from Phase 2

- [ ] **Save the file**

- [ ] **Restart your dev server**
  ```bash
  # Stop the server (Ctrl+C) then:
  npm run dev
  ```

---

## 🧪 Phase 5: Test Payment (2 minutes)

- [ ] **Add items to cart**
  Browse products and add to cart

- [ ] **Go to checkout**
  Click cart icon → Proceed to Checkout

- [ ] **Fill shipping info**
  Any test data is fine

- [ ] **Select payment method**
  Choose "Credit/Debit Card"

- [ ] **Enter test card**
  - Card: `4242 4242 4242 4242`
  - Expiry: `12/25` (any future date)
  - CVC: `123` (any 3 digits)
  - ZIP: `12345` (any 5 digits)

- [ ] **Submit payment**
  Click "Pay" button

- [ ] **Verify success**
  - Success message appears ✅
  - Order confirmation shows
  - No errors in browser console

---

## ✅ Phase 6: Verify Everything Works

- [ ] **Check Stripe Dashboard**
  1. Go to: https://dashboard.stripe.com/test/payments
  2. Should see your test payment
  3. Amount matches what you paid

- [ ] **Check Supabase Database**
  1. Go to: https://supabase.com/dashboard
  2. Click "Table Editor"
  3. Open "orders" table
  4. Should see new order record

- [ ] **Check function logs**
  ```bash
  supabase functions logs create-payment-intent
  ```
  Should show successful payment creation

- [ ] **Test another payment**
  Repeat Phase 5 to ensure consistency

---

## 🎉 Success Criteria

You're ready when ALL of these are true:

✅ Supabase CLI installed and linked  
✅ Stripe secret key set in Supabase  
✅ Function deployed successfully  
✅ Publishable key updated in code  
✅ Test payment went through  
✅ Payment appears in Stripe Dashboard  
✅ Order saved in database  
✅ No errors in console or logs  

---

## 🐛 If Something Goes Wrong

### Payment fails with "STRIPE_SECRET_KEY is not set"

```bash
# Set it again
supabase secrets set STRIPE_SECRET_KEY=sk_test_YOUR_KEY

# Redeploy
supabase functions deploy create-payment-intent
```

### Payment fails with "Network error"

1. Check Supabase URL in `/src/lib/supabaseClient.ts`
2. Verify you're connected to internet
3. Try redeploying the function

### Payment fails with "Invalid API key"

1. Verify your Stripe key starts with `sk_test_`
2. Check you copied the full key (no spaces)
3. Make sure you're in test mode on Stripe Dashboard

### "Function not found" error

```bash
# List functions
supabase functions list

# If not listed, deploy again
supabase functions deploy create-payment-intent
```

### See error in browser console

1. Copy the full error message
2. Check function logs:
   ```bash
   supabase functions logs create-payment-intent
   ```
3. Look for the same error in logs

---

## 💰 Going to Production (Later)

**When ready for REAL payments:**

- [ y] Complete Stripe account verification
- [ y] Get live keys from https://dashboard.stripe.com/apikeys
- [ ] Switch to "Live mode" in Stripe Dashboard
- [ ] Update secret key:
  ```bash
  supabase secrets set STRIPE_SECRET_KEY=sk_live_YOUR_LIVE_KEY
  ```
- [ ] Update publishable key in code to `pk_live_...`
- [ ] Redeploy function
- [ ] Test with real card (start with $1)
- [ ] Monitor https://dashboard.stripe.com/payments

---

## 📚 Reference Docs

- **Quick Start**: `/QUICK-START-PAYMENTS.md`
- **Full Guide**: `/SUPABASE-EDGE-FUNCTIONS-SETUP.md`
- **Summary**: `/PAYMENT-BACKEND-SUMMARY.md`

---

## 🆘 Need Help?

1. Check function logs: `supabase functions logs create-payment-intent`
2. Check Stripe logs: https://dashboard.stripe.com/test/logs
3. Read troubleshooting: `/SUPABASE-EDGE-FUNCTIONS-SETUP.md`
4. Supabase docs: https://supabase.com/docs/guides/functions
5. Stripe docs: https://stripe.com/docs/testing

---

**Current Status:**

Date completed: _______________

Notes:
_________________________________
_________________________________
_________________________________

✅ **Payment system ready for testing!**
