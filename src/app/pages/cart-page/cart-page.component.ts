import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/product.model';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart-page.component.html',
  styleUrls: ['./cart-page.component.scss']
})
export class CartPageComponent implements OnInit {
  items: CartItem[] = [];

  constructor(public cart: CartService) {}

  ngOnInit(): void {
    this.cart.items$.subscribe(items => this.items = items);
  }

  get subtotal(): number { return this.cart.total; }
  get shipping(): number { return this.subtotal >= 7500 ? 0 : 500; }
  get total(): number { return this.subtotal + this.shipping; }
}
