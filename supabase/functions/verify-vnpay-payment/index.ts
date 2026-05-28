import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const hashSecret = Deno.env.get('VNP_HASH_SECRET') || 'secret';
    const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';

    const { queryParams } = await req.json();

    if (!queryParams || !queryParams.vnp_SecureHash) {
      throw new Error('vnp_SecureHash is required');
    }

    const secureHash = queryParams.vnp_SecureHash;
    
    // Create copy of parameters without secure hash keys
    const vnpParams: Record<string, string> = {};
    for (const key of Object.keys(queryParams)) {
      if (key !== 'vnp_SecureHash' && key !== 'vnp_SecureHashType') {
        vnpParams[key] = queryParams[key];
      }
    }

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

    const isVerified = signature.toLowerCase() === secureHash.toLowerCase();

    if (!isVerified) {
      return new Response(JSON.stringify({ success: false, error: 'Signature verification failed' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const responseCode = queryParams.vnp_ResponseCode;
    const orderId = queryParams.vnp_TxnRef;

    if (responseCode === '00') {
      // Payment successful! Update order status in database.
      const supabase = createClient(supabaseUrl, supabaseServiceKey);
      const { error } = await supabase
        .from('orders')
        .update({ payment_status: 'completed', status: 'processing' })
        .eq('id', orderId);

      if (error) throw error;

      return new Response(JSON.stringify({ success: true, orderId }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    } else {
      return new Response(JSON.stringify({ success: false, error: `VNPay returned error code: ${responseCode}` }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
  } catch (error) {
    console.error('Error verifying payment:', error);
    return new Response(JSON.stringify({ success: false, error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
