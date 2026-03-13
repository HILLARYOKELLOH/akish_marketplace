import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../components/hero/hero.component';
import { ProductsComponent } from '../../components/products/products.component';
import { PromoBannerComponent } from '../../components/promo-banner/promo-banner.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, HeroComponent, ProductsComponent, PromoBannerComponent],
  template: `
    <app-hero></app-hero>
    <app-promo-banner></app-promo-banner>
    <app-products></app-products>
  `
})
export class HomePageComponent {}
