import { Injectable } from '@angular/core';
import { SupabaseService } from './supabase.service';

@Injectable({ providedIn: 'root' })
export class CheckoutService {
  constructor(private sb: SupabaseService) {}

  async initiateCheckout(cartItems: any[], userId: string) {
    const items = cartItems.map(item => ({
      name: item.products.name,
      image: item.products.image_url,
      price: item.products.price,
      quantity: item.quantity
    }));

    const { data, error } = await this.sb.client.functions.invoke('create-checkout', {
      body: {
        items,
        userId,
        successUrl: `${window.location.origin}/order-success`,
        cancelUrl: `${window.location.origin}/cart`
      }
    });

    if (error) throw error;

    // Redirect to Stripe hosted checkout page
    window.location.href = data.url;
  }
}