# 💳 Payment Integration Setup Guide

## Current Status: ⚠️ DEMO MODE

Your Stripe and PayPal integrations are currently in **DEMO MODE** and will **NOT charge real money**.

---

## 🎯 What Works Now (Frontend Only)

### ✅ Stripe (Visa/Mastercard/etc.):
- Card input form with validation
- Creates payment method (tokenizes card)
- **DOES NOT CHARGE** - just simulates success after 2 seconds
- Test mode with publishable key only

### ✅ PayPal:
- PayPal button integration
- Opens PayPal checkout window
- **DOES NOT CHARGE** - sandbox/demo mode
- Requires PayPal account for testing

---

## 🚨 To Enable REAL Payments - You Need a Backend

### Why You Need a Backend:

**Security Reason**: Your Stripe **Secret Key** must NEVER be in frontend code. If exposed, anyone can charge unlimited amounts to your account.

**How it works**:
1. Frontend: Collects card details, creates payment method
2. Backend: Receives payment method ID, creates PaymentIntent with SECRET key
3. Backend: Charges the customer
4. Backend: Returns result to frontend

---

## 🛠️ Option 1: Supabase Edge Functions (Recommended)

Supabase can host your payment backend for free!

### Step 1: Install Supabase CLI
```bash
npm install -g supabase
supabase login
supabase init
```

### Step 2: Create Stripe Payment Function

Create file: `supabase/functions/create-payment-intent/index.ts`

```typescript
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import Stripe from 'https://esm.sh/stripe@12.0.0?target=deno'

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') || '', {
  apiVersion: '2023-10-16',
})

serve(async (req) => {
  try {
    const { amount } = await req.json()

    // Create a PaymentIntent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency: 'usd',
      automatic_payment_methods: {
        enabled: true,
      },
    })

    return new Response(
      JSON.stringify({ clientSecret: paymentIntent.client_secret }),
      { headers: { 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    )
  }
})
```

### Step 3: Set Stripe Secret Key in Supabase

```bash
supabase secrets set STRIPE_SECRET_KEY=sk_live_YOUR_ACTUAL_SECRET_KEY
```

### Step 4: Deploy Function

```bash
supabase functions deploy create-payment-intent
```

### Step 5: Update Frontend Code

Update `/src/app/components/StripeCardForm.tsx`:

```typescript
// Replace lines 32-54 with:
try {
  // Create payment method
  const { error: methodError, paymentMethod } = await stripe.createPaymentMethod({
    type: 'card',
    card: cardElement,
  });

  if (methodError) {
    throw new Error(methodError.message);
  }

  // Call your backend to create PaymentIntent
  const response = await fetch(
    `${SUPABASE_URL}/functions/v1/create-payment-intent`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify({ amount }),
    }
  );

  const { clientSecret, error } = await response.json();
  if (error) throw new Error(error);

  // Confirm the payment on the client
  const { error: confirmError } = await stripe.confirmCardPayment(clientSecret, {
    payment_method: paymentMethod.id,
  });

  if (confirmError) {
    throw new Error(confirmError.message);
  }

  onSuccess();
}
```

---

## 🛠️ Option 2: Node.js/Express Backend

If you want full control, create a separate backend server.

### Step 1: Create Backend Project

```bash
mkdir payment-backend
cd payment-backend
npm init -y
npm install express stripe cors dotenv
```

### Step 2: Create Server

Create `server.js`:

```javascript
const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/create-payment-intent', async (req, res) => {
  try {
    const { amount } = req.body;

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency: 'usd',
      automatic_payment_methods: { enabled: true },
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.listen(3001, () => {
  console.log('Payment server running on port 3001');
});
```

### Step 3: Create `.env` File

```env
STRIPE_SECRET_KEY=sk_live_YOUR_SECRET_KEY_HERE
```

### Step 4: Run Backend

```bash
node server.js
```

### Step 5: Update Frontend

Change the fetch URL in StripeCardForm.tsx to:
```typescript
const response = await fetch('http://localhost:3001/create-payment-intent', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ amount }),
});
```

---

## 🔑 Getting Your Stripe Keys

1. Go to https://dashboard.stripe.com/apikeys
2. **Test Mode**:
   - Use `pk_test_...` and `sk_test_...` for testing
   - Test card: `4242 4242 4242 4242`
3. **Live Mode** (for real payments):
   - Complete Stripe account verification
   - Use `pk_live_...` and `sk_live_...`
   - Real cards will be charged!

---

## 💰 PayPal Setup

### Step 1: Get PayPal Credentials

1. Go to https://developer.paypal.com/dashboard
2. Create an app
3. Get your:
   - **Sandbox** Client ID (for testing)
   - **Live** Client ID (for production)

### Step 2: Update Checkout.tsx

Replace line 21:
```typescript
const PAYPAL_CLIENT_ID = 'YOUR_LIVE_CLIENT_ID'; // For real payments
```

### Step 3: PayPal Backend (Optional)

PayPal can work client-side, but for order verification:

Create Supabase Edge Function: `supabase/functions/paypal-capture/index.ts`

```typescript
serve(async (req) => {
  const { orderID } = await req.json();
  
  // Verify with PayPal API that payment succeeded
  const response = await fetch(
    `https://api.paypal.com/v2/checkout/orders/${orderID}/capture`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${PAYPAL_ACCESS_TOKEN}`,
      },
    }
  );
  
  const data = await response.json();
  return new Response(JSON.stringify(data));
});
```

---

## ⚠️ Important Security Notes

### ❌ NEVER DO THIS:
```typescript
// DON'T put secret keys in frontend!
const stripe = new Stripe('sk_live_SECRET_KEY'); // ❌ WRONG!
```

### ✅ ALWAYS DO THIS:
```typescript
// Frontend only uses publishable key
const stripePromise = loadStripe('pk_live_PUBLISHABLE_KEY'); // ✅ CORRECT

// Backend uses secret key (hidden from users)
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY); // ✅ CORRECT
```

---

## 🧪 Testing Before Going Live

### Test Cards (Stripe):
- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`
- 3D Secure: `4000 0025 0000 3155`

Any future expiry date, any 3-digit CVC works.

### PayPal Sandbox:
1. Create test buyer/seller accounts at https://developer.paypal.com/dashboard
2. Use sandbox credentials for testing
3. Switch to live credentials for production

---

## 📋 Pre-Launch Checklist

Before accepting real payments:

- [ ] Backend server deployed and secured
- [ ] Stripe Secret Key stored as environment variable
- [ ] HTTPS enabled on your domain
- [ ] Stripe account fully verified
- [ ] PayPal account approved for live transactions
- [ ] Test all payment flows thoroughly
- [ ] Set up webhooks for payment confirmations
- [ ] Implement proper error handling
- [ ] Add payment receipt emails
- [ ] Configure refund/dispute handling

---

## 🚀 Quick Summary

**Current State**: Demo mode, no real charges  
**To Go Live**: Need backend with secret keys  
**Easiest Option**: Supabase Edge Functions (free, integrated)  
**Most Control**: Separate Node.js backend  

**Time to implement**: 1-2 hours with Supabase Edge Functions

---

**Need help?** Refer to:
- [Stripe Docs](https://stripe.com/docs/payments/quickstart)
- [Supabase Functions](https://supabase.com/docs/guides/functions)
- [PayPal Integration](https://developer.paypal.com/docs/checkout/)

**Remember**: Start with test mode, verify everything works, then switch to live mode! 💳
