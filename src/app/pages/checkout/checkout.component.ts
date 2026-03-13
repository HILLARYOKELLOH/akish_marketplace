import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { OrderService, Order } from '../../services/order.service';
import { SupabaseService } from '../../core/supabase.service';
import { CartItem } from '../../models/product.model';

@Component({
  selector: 'app-checkout-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss']
})
export class CheckoutPageComponent implements OnInit {
  items: CartItem[] = [];
  step = 1;

  isPlacingOrder = false;
  orderPlaced    = false;
  orderError     = false;
  placedOrder?: Order;

  shipping = {
    firstName: '', lastName: '', email: '',
    address: '', city: '', zip: '', country: 'KE'
  };
  payment = { cardNumber: '', expiry: '', cvv: '', name: '' };

  constructor(
    public cart: CartService,
    private orderService: OrderService,
    private supabase: SupabaseService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cart.items$.subscribe(items => this.items = items);
  }

  get subtotal(): number { return this.cart.total; }
  get shippingCost(): number { return this.subtotal >= 7500 ? 0 : 500; }
  get total(): number { return this.subtotal + this.shippingCost; }

  nextStep(): void { if (this.step < 3) this.step++; }
  prevStep(): void { if (this.step > 1) this.step--; }

  async placeOrder(): Promise<void> {
    this.isPlacingOrder = true;
    this.orderError = false;

    try {
      const user = await this.supabase.getUser();

      if (!user.data.user) {
        this.router.navigate(['/auth']);
        return;
      }

      // Redirect to Stripe hosted checkout
      await this.orderService.initiateStripeCheckout(
        this.items,
        user.data.user.id
      );

    } catch (err) {
      console.error('Checkout failed:', err);
      this.orderError = true;
    } finally {
      this.isPlacingOrder = false;
    }
  }
}