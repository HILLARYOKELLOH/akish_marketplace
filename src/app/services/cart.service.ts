import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem, Product } from '../models/product.model';
import { SupabaseService } from 'src/app/core/supabase.service';

@Injectable({ providedIn: 'root' })
export class CartService {
  private itemsSubject = new BehaviorSubject<CartItem[]>([]);
  items$ = this.itemsSubject.asObservable();

  private notificationSubject = new BehaviorSubject<string | null>(null);
  notification$ = this.notificationSubject.asObservable();

  constructor(private supabase: SupabaseService) {
    // Load cart when user logs in, clear when logs out
    this.supabase.currentUser$.subscribe(user => {
      if (user) {
        this.loadCartFromSupabase(user.id);
      } else {
        this.itemsSubject.next([]);
      }
    });
  }

  get items(): CartItem[] { return this.itemsSubject.value; }
  get count(): number { return this.items.reduce((sum, i) => sum + i.quantity, 0); }
  get total(): number { return this.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0); }

  private async loadCartFromSupabase(userId: string) {
    const { data, error } = await this.supabase.getCart(userId);
    console.log('Cart data from Supabase:', data);
    if (error) { console.error('Cart load error:', error); return; }
  
    const items: CartItem[] = (data ?? [])
      .filter((row: any) => row.products) // only include rows where join succeeded
      .map((row: any) => ({
        product: row.products,
        quantity: row.quantity,
        cartItemId: row.id
      }));
  
    console.log('Mapped cart items:', items);
    this.itemsSubject.next(items);
  }

  // ── Add to Cart ─────────────────────────────────
  async addToCart(product: Product, qty = 1): Promise<void> {
    const user = await this.supabase.getUser();

    if (user.data.user) {
      // Logged in — save to Supabase
      await this.supabase.addToCart(user.data.user.id, product.id, qty);
      await this.loadCartFromSupabase(user.data.user.id);
    } else {
      // Not logged in — save in memory only
      const current = this.itemsSubject.value;
      const existing = current.find(i => i.product.id === product.id);
      if (existing) {
        this.itemsSubject.next(current.map(i =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + qty } : i
        ));
      } else {
        this.itemsSubject.next([...current, { product, quantity: qty }]);
      }
    }
    this.showNotification(`"${product.name}" added to cart!`);
  }

  // ── Update Quantity ─────────────────────────────
  async updateQuantity(productId: number, qty: number): Promise<void> {
    if (qty < 1) { this.removeFromCart(productId); return; }

    const user = await this.supabase.getUser();
    const item = this.items.find(i => i.product.id === productId) as any;

    if (user.data.user && item?.cartItemId) {
      await this.supabase.updateCartQuantity(item.cartItemId, qty);
      await this.loadCartFromSupabase(user.data.user.id);
    } else {
      this.itemsSubject.next(
        this.itemsSubject.value.map(i =>
          i.product.id === productId ? { ...i, quantity: qty } : i
        )
      );
    }
  }

  // ── Remove from Cart ────────────────────────────
  async removeFromCart(productId: number): Promise<void> {
    const user = await this.supabase.getUser();
    const item = this.items.find(i => i.product.id === productId) as any;

    if (user.data.user && item?.cartItemId) {
      await this.supabase.removeFromCart(item.cartItemId);
      await this.loadCartFromSupabase(user.data.user.id);
    } else {
      this.itemsSubject.next(this.itemsSubject.value.filter(i => i.product.id !== productId));
    }
  }

  // ── Clear Cart ──────────────────────────────────
  async clearCart(): Promise<void> {
    const user = await this.supabase.getUser();
    if (user.data.user) {
      await this.supabase.clearCart(user.data.user.id);
    }
    this.itemsSubject.next([]);
  }

  private showNotification(msg: string): void {
    this.notificationSubject.next(msg);
    setTimeout(() => this.notificationSubject.next(null), 3000);
  }
  getItems(): CartItem[] {
    return this.itemsSubject.getValue(); // or however you store items
  }
}