import { Component, OnInit, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { ProductService } from '../../services/product.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule, FormsModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  cartCount = 0;
  isScrolled = false;
  searchOpen = false;
  searchQuery = '';
  mobileMenuOpen = false;
  notification: string | null = null;

  constructor(private cart: CartService, private productService: ProductService, private router: Router) {}

  ngOnInit(): void {
    this.cart.items$.subscribe(() => this.cartCount = this.cart.count);
    this.cart.notification$.subscribe(msg => this.notification = msg);
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled = window.scrollY > 40;
  }

  toggleSearch(): void { this.searchOpen = !this.searchOpen; if (!this.searchOpen) this.searchQuery = ''; }

  doSearch(): void {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/'], { queryParams: { q: this.searchQuery } });
      this.searchOpen = false;
    }
  }
}
