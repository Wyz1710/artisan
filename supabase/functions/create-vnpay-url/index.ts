import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const tmnCode = Deno.env.get('VNP_TMN_CODE') || '30B8D9N1';
    const hashSecret = Deno.env.get('VNP_HASH_SECRET') || 'secret';
    const vnpUrl = Deno.env.get('VNP_URL') || 'https://sandbox.vnpayment.vn/paymentv2/vpcpay.html';

    const { orderId, amount, orderInfo, returnUrl, ipAddr, locale = 'vn' } = await req.json();

    if (!orderId || !amount || !returnUrl) {
      throw new Error('Missing required parameters: orderId, amount, or returnUrl');
    }

    // Convert amount to integer VND (VNPay requires multiplying by 100)
    // E.g., 200,000 VND becomes 20,000,000
    const vnpAmount = Math.round(amount * 100).toString();

    const now = new Date();
    // Adjust to GMT+7 (Vietnam Time)
    const gmt7Offset = 7 * 60 * 60 * 1000;
    const localTimeNow = now.getTime() + (now.getTimezoneOffset() * 60 * 1000) + gmt7Offset;
    const gmt7DateNow = new Date(localTimeNow);

    const pad = (n: number) => n.toString().padStart(2, '0');
    const vnp_CreateDate =
      gmt7DateNow.getFullYear().toString() +
      pad(gmt7DateNow.getMonth() + 1) +
      pad(gmt7DateNow.getDate()) +
      pad(gmt7DateNow.getHours()) +
      pad(gmt7DateNow.getMinutes()) +
      pad(gmt7DateNow.getSeconds());

    // Expire in 15 minutes
    const gmt7DateExpire = new Date(localTimeNow + 15 * 60 * 1000);
    const vnp_ExpireDate =
      gmt7DateExpire.getFullYear().toString() +
      pad(gmt7DateExpire.getMonth() + 1) +
      pad(gmt7DateExpire.getDate()) +
      pad(gmt7DateExpire.getHours()) +
      pad(gmt7DateExpire.getMinutes()) +
      pad(gmt7DateExpire.getSeconds());

    const cleanIpAddr = ipAddr || '127.0.0.1';

    const vnpParams: Record<string, string> = {
      vnp_Version: '2.1.0',
      vnp_Command: 'pay',
      vnp_TmnCode: tmnCode,
      vnp_Amount: vnpAmount,
      vnp_CurrCode: 'VND',
      vnp_TxnRef: orderId,
      vnp_OrderInfo: orderInfo || `Thanh toan don hang ${orderId}`,
      vnp_OrderType: 'other',
      vnp_Locale: locale,
      vnp_ReturnUrl: returnUrl,
      vnp_IpAddr: cleanIpAddr,
      vnp_CreateDate,
      vnp_ExpireDate,
    };

    // Sort parameters alphabetically
    const sortedKeys = Object.keys(vnpParams).sort();
    const signData = sortedKeys
      .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(vnpParams[key])}`)
      .join('&');

    // Compute HMAC-SHA512
    const encoder = new TextEncoder();
    const keyBuffer = encoder.encode(hashSecret);
    const dataBuffer = encoder.encode(signData);

    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      keyBuffer,
      { name: 'HMAC', hash: 'SHA-512' },
      false,
      ['sign']
    );

    const signatureBuffer = await crypto.subtle.sign('HMAC', cryptoKey, dataBuffer);
    const signature = Array.from(new Uint8Array(signatureBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');

    const paymentUrl = `${vnpUrl}?${signData}&vnp_SecureHash=${signature}`;

    return new Response(JSON.stringify({ paymentUrl }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error creating VNPay URL:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
