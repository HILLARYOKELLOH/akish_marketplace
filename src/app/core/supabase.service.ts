import { Injectable } from '@angular/core';
import { createClient, SupabaseClient, User } from '@supabase/supabase-js';
import { environment } from 'src/enviroments/environment';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SupabaseService {
  private supabase: SupabaseClient;
  currentUser$ = new BehaviorSubject<User | null>(null);

  constructor() {
    this.supabase = createClient(
      environment.supabaseUrl,
      environment.supabaseKey
    );

    this.supabase.auth.onAuthStateChange((_, session) => {
      this.currentUser$.next(session?.user ?? null);
    });
  }

  // ── AUTH ──────────────────────────────────────────
  signUp(email: string, password: string) {
    return this.supabase.auth.signUp({ email, password });
  }

  signIn(email: string, password: string) {
    return this.supabase.auth.signInWithPassword({ email, password });
  }

  signOut() {
    return this.supabase.auth.signOut();
  }

  getUser() {
    return this.supabase.auth.getUser();
  }

  // ── PRODUCTS ──────────────────────────────────────
  getProducts() {
    return this.supabase.from('products').select('*');
  }

  getFeaturedProducts() {
    return this.supabase.from('products').select('*').eq('is_featured', true);
  }

  getProductById(id: number) {
    return this.supabase.from('products').select('*').eq('id', id).single();
  }

  // ── CART ──────────────────────────────────────────
  getCart(userId: string) {
    return this.supabase
      .from('cart_items')
      .select(`
        id,
        quantity,
        created_at,
        products (
          id, name, brand, price, original_price,
          image_url, images, category, rating,
          review_count, in_stock, is_featured, is_new,
          badge, description, features
        )
      `)
      .eq('user_id', userId);
  }


  async addToCart(userId: string, productId: number, quantity = 1) {
    // Check if item already exists
    const { data: existing } = await this.supabase
      .from('cart_items')
      .select('id, quantity')
      .eq('user_id', userId)
      .eq('product_id', productId)
      .single();
  
    if (existing) {
      // Update quantity
      return this.supabase
        .from('cart_items')
        .update({ quantity: existing.quantity + quantity })
        .eq('id', existing.id);
    } else {
      // Insert new
      return this.supabase
        .from('cart_items')
        .insert({ user_id: userId, product_id: productId, quantity });
    }
  }
  updateCartQuantity(cartItemId: number, quantity: number) {
    return this.supabase
      .from('cart_items')
      .update({ quantity })
      .eq('id', cartItemId);
  }

  removeFromCart(cartItemId: number) {
    return this.supabase.from('cart_items').delete().eq('id', cartItemId);
  }

  clearCart(userId: string) {
    return this.supabase.from('cart_items').delete().eq('user_id', userId);
  }

  // ── ORDERS ────────────────────────────────────────
  createOrder(userId: string, stripeSessionId: string, total: number, items: any[], status = 'paid') {
    return this.supabase.from('orders').insert({
      user_id: userId,
      stripe_session_id: stripeSessionId,
      total,
      items,
      status
    });
  }

  getOrders(userId: string) {
    return this.supabase
      .from('orders')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
  }

  // ── EXPOSE CLIENT (for Edge Functions) ────────────
  get client() {
    return this.supabase;
  }
}