import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardComponent } from '../product-card/product-card.component';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  filtered: Product[] = [];
  categories: string[] = [];
  activeCategory = 'All';
  sortBy = 'default';
  loading = true;

  constructor(private service: ProductService, private route: ActivatedRoute) {}
  ngOnInit(): void {
    this.service.getCategories().subscribe(cats => {
      this.categories = cats;
    });
  
    this.service.getAll().subscribe(products => {
      this.products = products;
      this.loading = false;
  
      // Apply category from URL after products are loaded
      const params = this.route.snapshot.queryParams;
      if (params['cat']) this.activeCategory = params['cat'];
      if (params['q']) {
        this.service.search(params['q']).subscribe(results => {
          this.filtered = results;
        });
      } else {
        this.applyFilters();
      }
    });
  
    // React to URL changes AFTER initial load
    this.route.queryParams.subscribe(params => {
      if (this.products.length === 0) return; // wait until products loaded
  
      if (params['cat']) {
        this.activeCategory = params['cat'];
      } else {
        this.activeCategory = 'All';
      }
  
      if (params['q']) {
        this.service.search(params['q']).subscribe(results => {
          this.filtered = results;
        });
      } else {
        this.applyFilters();
      }
    });
  }

  setCategory(cat: string): void {
    this.activeCategory = cat;
    this.applyFilters();
  }

  setSortBy(sort: string): void {
    this.sortBy = sort;
    this.applyFilters();
  }

  applyFilters(): void {
    let list = this.activeCategory === 'All'
      ? [...this.products]
      : this.products.filter(p => p.category === this.activeCategory);
  
    switch (this.sortBy) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'rating': list.sort((a, b) => b.rating - a.rating); break;
      case 'newest': list = list.filter(p => p.is_new).concat(list.filter(p => !p.is_new)); break;
    }
  
    this.filtered = list;
    console.log('Filtered result:', this.filtered); // temporary debug
  }

  searchProducts(q: string): void {
    this.service.search(q).subscribe(results => { this.filtered = results; });
  }

  trackById(_: number, p: Product): number { return p.id; }
}
