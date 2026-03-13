import { Injectable } from '@angular/core';
import { CartItem } from '../models/product.model';
import { SupabaseService } from 'src/app/core/supabase.service';

export interface Order {
  id?: string;
  orderNumber: number;
  customer: {
    firstName: string;
    lastName: string;
    email: string;
    address: string;
    city: string;
    zip: string;
  };
  items: {
    name: string;
    brand: string;
    price: number;
    quantity: number;
    subtotal: number;
  }[];
  subtotal: number;
  shipping: number;
  total: number;
  status: string;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  constructor(private supabase: SupabaseService) {}

  async initiateStripeCheckout(cartItems: CartItem[], userId: string): Promise<void> {
    const items = cartItems.map(item => ({
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity
    }));

    const { data, error } = await this.supabase.client.functions.invoke('create-checkout', {
      body: {
        items,
        userId,
        successUrl: `${window.location.origin}/order-success?session_id={CHECKOUT_SESSION_ID}`,
        cancelUrl: `${window.location.origin}/cart`
      }
    });

    if (error) throw new Error(`Stripe error: ${error.message}`);
    if (!data?.url) throw new Error('No checkout URL returned');

    window.location.href = data.url;
  }
}