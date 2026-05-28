# Supabase Edge Functions

This directory contains the backend payment processing functions for the Artisan Marketplace.

## 📁 Functions

### `create-payment-intent/`
Handles Stripe payment processing. Creates PaymentIntents securely using your Stripe Secret Key.

**Endpoint**: `https://zsufoqsjmmlctqigrncf.supabase.co/functions/v1/create-payment-intent`

**Request**:
```json
{
  "amount": 99.99,
  "currency": "usd",
  "metadata": {
    "orderId": "123",
    "customerId": "456"
  }
}
```

**Response**:
```json
{
  "clientSecret": "pi_xxx_secret_xxx",
  "paymentIntentId": "pi_xxx"
}
```

### `verify-paypal-payment/`
Verifies and captures PayPal payments. Optional - only needed if using PayPal.

**Endpoint**: `https://zsufoqsjmmlctqigrncf.supabase.co/functions/v1/verify-paypal-payment`

**Request**:
```json
{
  "orderID": "PAYPAL_ORDER_ID"
}
```

**Response**:
```json
{
  "success": true,
  "orderID": "PAYPAL_ORDER_ID",
  "status": "COMPLETED"
}
```

## 🚀 Deployment

### Deploy Single Function
```bash
supabase functions deploy create-payment-intent
```

### Deploy All Functions
```bash
supabase functions deploy
```

### Deploy with Environment File
```bash
supabase functions deploy create-payment-intent --env-file ./supabase/.env
```

## 🔑 Required Secrets

These must be set before deploying:

```bash
# Stripe (required)
supabase secrets set STRIPE_SECRET_KEY=sk_test_or_live_YOUR_KEY

# PayPal (optional)
supabase secrets set PAYPAL_CLIENT_ID=your_client_id
supabase secrets set PAYPAL_CLIENT_SECRET=your_secret
supabase secrets set PAYPAL_MODE=sandbox  # or 'live'
```

## 🧪 Local Development

### 1. Create Local .env File
Create `/supabase/.env`:
```env
STRIPE_SECRET_KEY=sk_test_YOUR_KEY
PAYPAL_CLIENT_ID=your_client_id
PAYPAL_CLIENT_SECRET=your_secret
PAYPAL_MODE=sandbox
```

### 2. Serve Locally
```bash
supabase functions serve create-payment-intent --env-file ./supabase/.env
```

### 3. Test Locally
```bash
curl -i --location --request POST \
  'http://localhost:54321/functions/v1/create-payment-intent' \
  --header 'Authorization: Bearer YOUR_ANON_KEY' \
  --header 'Content-Type: application/json' \
  --data '{"amount":99.99,"currency":"usd"}'
```

## 📊 Monitoring

### View Logs
```bash
# All logs
supabase functions logs create-payment-intent

# Follow live
supabase functions logs create-payment-intent --tail

# Last 100 logs
supabase functions logs create-payment-intent --limit 100
```

### List Functions
```bash
supabase functions list
```

### List Secrets
```bash
supabase secrets list
```

## 🔒 Security

- ✅ Secrets never exposed to frontend
- ✅ CORS headers restrict access
- ✅ HTTPS encryption
- ✅ Input validation
- ✅ Error handling

## 🛠️ Useful Commands

```bash
# Delete a function
supabase functions delete create-payment-intent

# Update a secret
supabase secrets set STRIPE_SECRET_KEY=new_value

# Remove a secret
supabase secrets unset STRIPE_SECRET_KEY

# Download function
supabase functions download create-payment-intent
```

## 📚 Documentation

- [Supabase Edge Functions](https://supabase.com/docs/guides/functions)
- [Deno Documentation](https://deno.land/manual)
- [Stripe API](https://stripe.com/docs/api)

## ⚠️ Important Notes

1. **Never commit `.env` files** - they're in `.gitignore`
2. **Always use test keys** for development
3. **Test thoroughly** before deploying to production
4. **Monitor logs** regularly for errors
5. **Set up webhooks** for payment confirmations

## 🎯 Next Steps

After deploying:
1. Test with Stripe test cards
2. Set up Stripe webhooks
3. Add email notifications
4. Implement refund handling
5. Configure production monitoring
