// const corsHeaders = {
//     'Access-Control-Allow-Origin': '*',
//     'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
//   };
  
//   async function stripeRequest(secretKey: string, path: string, flatBody: Record<string, string | number>) {
//     const encoded = new URLSearchParams();
//     for (const [key, value] of Object.entries(flatBody)) {
//       encoded.append(key, String(value));
//     }
  
//     const response = await fetch(`https://api.stripe.com/v1/${path}`, {
//       method: 'POST',
//       headers: {
//         'Authorization': `Bearer ${secretKey}`,
//         'Content-Type': 'application/x-www-form-urlencoded',
//       },
//       body: encoded.toString(),
//     });
  
//     const data = await response.json();
//     if (!response.ok) {
//       throw new Error(data?.error?.message ?? 'Stripe request failed');
//     }
//     return data;
//   }
  
//   Deno.serve(async (req) => {
//     if (req.method === 'OPTIONS') {
//       return new Response('ok', { headers: corsHeaders });
//     }
  
//     try {
//       const stripeKey = Deno.env.get('STRIPE_SECRET_KEY');
//       if (!stripeKey) throw new Error('STRIPE_SECRET_KEY is not set');
  
//       const { items, userId, successUrl, cancelUrl } = await req.json();
//       if (!items?.length) throw new Error('No items provided');
  
//       const lineItemsBody: Record<string, string | number> = {};
//       items.forEach((item: { name: string; price: number; quantity: number }, i: number) => {
//         lineItemsBody[`line_items[${i}][price_data][currency]`] = 'kes';
//         lineItemsBody[`line_items[${i}][price_data][product_data][name]`] = item.name;
//         lineItemsBody[`line_items[${i}][price_data][unit_amount]`] = Math.round(item.price * 100);
//         lineItemsBody[`line_items[${i}][quantity]`] = item.quantity;
//       });
  
//       const session = await stripeRequest(stripeKey, 'checkout/sessions', {
//         'payment_method_types[0]': 'card',
//         mode: 'payment',
//         success_url: successUrl,
//         cancel_url: cancelUrl,
//         'metadata[userId]': userId,
//         ...lineItemsBody,
//       });
  
//       return new Response(JSON.stringify({ url: session.url }), {
//         headers: { ...corsHeaders, 'Content-Type': 'application/json' },
//       });
  
//     } catch (error) {
//       const message = error instanceof Error ? error.message : 'Unknown error';
//       console.error('Error:', message);
//       return new Response(JSON.stringify({ error: message }), {
//         status: 400,
//         headers: { ...corsHeaders, 'Content-Type': 'application/json' },
//       });
//     }
//   }); 
