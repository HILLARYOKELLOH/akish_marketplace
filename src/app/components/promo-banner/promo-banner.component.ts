import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-promo-banner',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="promo-section">
      <div class="container">
        <div class="promo-grid">
          <div class="promo-card promo-main" routerLink="/" [queryParams]="{cat:'Kitchen'}">
            <div class="promo-bg">
              <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80" alt="">
              <div class="promo-overlay"></div>
            </div>
            <div class="promo-content">
              <span class="promo-tag">Up to 30% Off</span>
              <h3>Kitchen & Cookware</h3>
              <p>Premium pots, pans, and kitchen tools for every home</p>
              <span class="promo-link">Shop Kitchen →</span>
            </div>
          </div>
          <div class="promo-stack">
            <div class="promo-card promo-sm" routerLink="/" [queryParams]="{cat:'Bedroom'}">
              <div class="promo-bg">
                <img src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=80" alt="">
                <div class="promo-overlay"></div>
              </div>
              <div class="promo-content">
                <span class="promo-tag">New Arrivals</span>
                <h3>Bedroom Essentials</h3>
                <span class="promo-link">Explore →</span>
              </div>
            </div>
            <div class="promo-card promo-sm" routerLink="/" [queryParams]="{cat:'Cleaning'}">
              <div class="promo-bg">
                <img src="https://images.unsplash.com/photo-1563453392212-326f5e854473?w=600&q=80" alt="">
                <div class="promo-overlay"></div>
              </div>
              <div class="promo-content">
                <span class="promo-tag">Trending</span>
                <h3>Cleaning Supplies</h3>
                <span class="promo-link">Shop Now →</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .promo-section { padding: 0 0 80px; }
    .promo-grid { display: grid; grid-template-columns: 1.5fr 1fr; gap: 20px; }
    .promo-stack { display: flex; flex-direction: column; gap: 20px; }
    .promo-card {
      position: relative; border-radius: var(--radius-xl); overflow: hidden; cursor: pointer;
      transition: var(--transition);
      &:hover { transform: scale(1.02); .promo-overlay { opacity: 0.5; } img { transform: scale(1.05); } }
    }
    .promo-main { height: 420px; }
    .promo-sm { height: 200px; }
    .promo-bg { position: absolute; inset: 0; img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s; } }
    .promo-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(10,10,15,0.85) 0%, rgba(10,10,15,0.3) 60%, transparent 100%); transition: opacity 0.3s; }
    .promo-content { position: relative; z-index: 1; height: 100%; display: flex; flex-direction: column; justify-content: flex-end; padding: 28px; }
    .promo-tag { font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent-gold); font-weight: 700; margin-bottom: 6px; }
    h3 { font-size: 24px; font-weight: 700; color: var(--text-primary); margin-bottom: 6px; }
    .promo-sm h3 { font-size: 18px; }
    p { font-size: 13px; color: var(--text-secondary); margin-bottom: 12px; }
    .promo-link { font-size: 13px; color: var(--accent-gold); font-weight: 600; }
    @media (max-width: 768px) { .promo-grid { grid-template-columns: 1fr; } .promo-main { height: 280px; } }
  `]
})
export class PromoBannerComponent {}
