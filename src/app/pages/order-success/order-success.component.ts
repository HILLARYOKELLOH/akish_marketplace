import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { SupabaseService } from '../../core/supabase.service';

@Component({
  selector: 'app-order-success',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div style="min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:40px">
      <div>
        <div style="width:80px;height:80px;border-radius:50%;background:rgba(92,184,92,0.15);border:2px solid #5cb85c;display:flex;align-items:center;justify-content:center;margin:0 auto 24px">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#5cb85c" stroke-width="2">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <h1 style="font-size:36px;margin-bottom:12px">Payment Successful!</h1>
        <p style="color:var(--text-secondary);margin-bottom:32px">Your order has been saved!</p>
        <p *ngIf="saving" style="color:var(--text-muted);font-size:13px;margin-bottom:16px">⏳ Saving order...</p>
        <p *ngIf="saved" style="color:#5cb85c;font-size:13px;margin-bottom:16px">✓ Order saved successfully</p>
        <p *ngIf="saveError" style="color:#c94c4c;font-size:13px;margin-bottom:16px">⚠ {{ saveError }}</p>
        <a routerLink="/" class="btn btn-primary">Continue Shopping</a>
      </div>
    </div>
  `
})
export class OrderSuccessComponent implements OnInit {
  saving    = false;
  saved     = false;
  saveError = '';

  constructor(
    private cart: CartService,
    private supabase: SupabaseService,
    private route: ActivatedRoute
  ) {}

  async ngOnInit() {
    const sessionId = this.route.snapshot.queryParamMap.get('session_id');
    console.log('[OrderSuccess] sessionId:', sessionId);

    const userRes = await this.supabase.getUser();
    const user = userRes.data.user;
    console.log('[OrderSuccess] user:', user?.id);

    if (!user) { this.saveError = 'Not logged in.'; return; }
    if (!sessionId) { this.saveError = 'No session ID.'; return; }

    // Check if this session was already saved (prevent duplicates on refresh)
    const { data: existing } = await this.supabase.client
      .from('orders')
      .select('id')
      .eq('stripe_session_id', sessionId)
      .single();

    if (existing) {
      console.log('[OrderSuccess] Order already saved, just clearing cart.');
      this.saved = true;
      await this.supabase.clearCart(user.id);
      this.cart['itemsSubject'].next([]);
      return;
    }

    // Fetch cart items DIRECTLY from Supabase — don't rely on BehaviorSubject
    const { data: cartRows, error: cartError } = await this.supabase.getCart(user.id);
    console.log('[OrderSuccess] cartRows:', cartRows, 'error:', cartError);

    if (cartError) { this.saveError = `Cart fetch failed: ${cartError.message}`; return; }
    if (!cartRows || cartRows.length === 0) { this.saveError = 'Cart was empty.'; return; }

    // Save order
    this.saving = true;
    try {
      const items = cartRows.map((row: any) => ({
        name:     row.products.name,
        brand:    row.products.brand,
        price:    row.products.price,
        quantity: row.quantity,
        subtotal: row.products.price * row.quantity,
      }));

      const total = items.reduce((sum: number, i: any) => sum + i.subtotal, 0);

      const { error } = await this.supabase.createOrder(user.id, sessionId, total, items, 'paid');

      if (error) { this.saveError = `Order save failed: ${error.message}`; return; }

      this.saved = true;
      console.log('[OrderSuccess] Order saved ✓');

      // Clear cart
      await this.supabase.clearCart(user.id);
      this.cart['itemsSubject'].next([]);
      console.log('[OrderSuccess] Cart cleared ✓');

    } catch (e: any) {
      this.saveError = e.message;
    } finally {
      this.saving = false;
    }
  }
}