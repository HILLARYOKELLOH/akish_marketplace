import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent {
  @Input() product!: Product;
  isWishlisted = false;

  constructor(private cart: CartService) {}

  addToCart(e: Event): void {
    e.preventDefault();
    e.stopPropagation();
    this.cart.addToCart(this.product);
  }

  toggleWishlist(e: Event): void {
    e.preventDefault();
    e.stopPropagation();
    this.isWishlisted = !this.isWishlisted;
  }

  get discount(): number {
    if (!this.product.original_price) return 0;
    return Math.round((1 - this.product.price / this.product.original_price) * 100);
  }

  stars(rating: number): string[] {
    return Array.from({ length: 5 }, (_, i) =>
      i < Math.floor(rating) ? 'full' : i < rating ? 'half' : 'empty'
    );
  }
}
