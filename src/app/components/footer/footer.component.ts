import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  template: `
    <footer class="footer">
      <div class="footer-top">
        <div class="container footer-grid">
          <div class="footer-brand">
            <a routerLink="/" class="footer-logo">
              <span>✦</span> <strong>Nika</strong><em>Households</em>
            </a>
            <p>Your trusted home & lifestyle store. Quality household products for every home since 2020.</p>
            <div class="social-links">
              <a href="#" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/></svg>
              </a>
              <a href="#" aria-label="Twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 16 2a4.48 4.48 0 0 0-4.48 5.63A12.73 12.73 0 0 1 2 3.3a4.48 4.48 0 0 0 1.39 5.98A4.41 4.41 0 0 1 1 8.73v.05a4.49 4.49 0 0 0 3.59 4.4 4.52 4.52 0 0 1-2.02.08 4.49 4.49 0 0 0 4.19 3.12A9 9 0 0 1 1 17.76 12.73 12.73 0 0 0 7.88 20c8.26 0 12.77-6.85 12.77-12.77 0-.2 0-.39-.02-.59A9.12 9.12 0 0 0 23 3z"/></svg>
              </a>
              <a href="#" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
          </div>

          <div class="footer-links-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a routerLink="/">Home</a></li>
              <li><a routerLink="/" [queryParams]="{cat:'Kitchen'}">Kitchen</a></li>
              <li><a routerLink="/" [queryParams]="{cat:'Bedroom'}">Bedroom</a></li>
              <li><a routerLink="/" [queryParams]="{cat:'Cleaning'}">Cleaning</a></li>
              <li><a routerLink="/" [queryParams]="{cat:'Bathroom'}">Bathroom</a></li>
              <li><a routerLink="/" [queryParams]="{cat:'Living Room'}">Living Room</a></li>
            </ul>
          </div>

          <div class="footer-links-col">
            <h4>Customer Service</h4>
            <ul>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Shipping Policy</a></li>
              <li><a href="#">Returns & Refunds</a></li>
              <li><a href="#">Track Your Order</a></li>
              <li><a href="#">Size Guide</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>

          <div class="footer-newsletter">
            <h4>Stay Updated</h4>
            <p>Get exclusive deals, new arrivals, and insider offers.</p>
            <div class="newsletter-form">
              <input type="email" [(ngModel)]="email" placeholder="Your email address">
              <button class="btn btn-primary" (click)="subscribe()">Subscribe</button>
            </div>
            <p class="newsletter-note">No spam, ever. Unsubscribe at any time.</p>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="container footer-bottom-inner">
          <p>© 2025 Nika Households. All rights reserved.</p>
          <div class="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Settings</a>
          </div>
          <div class="payment-icons">
            <span>VISA</span>
            <span>MC</span>
            <span>AMEX</span>
            <span>PayPal</span>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer { background: var(--bg-secondary); border-top: 1px solid var(--border-subtle); }
    .footer-top { padding: 72px 0 48px; }
    .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 2fr; gap: 48px; }
    .footer-logo { display: inline-flex; align-items: center; gap: 8px; font-size: 20px; margin-bottom: 16px; strong { font-family: 'Playfair Display', serif; } em { color: var(--accent-gold); font-style: italic; font-family: 'Playfair Display', serif; } span { color: var(--accent-gold); font-size: 16px; } }
    .footer-brand p { font-size: 14px; color: var(--text-secondary); line-height: 1.6; margin-bottom: 20px; }
    .social-links { display: flex; gap: 12px; a { width: 36px; height: 36px; border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); display: flex; align-items: center; justify-content: center; color: var(--text-muted); transition: var(--transition); &:hover { border-color: var(--accent-gold); color: var(--accent-gold); background: var(--accent-gold-dim); } } }
    .footer-links-col h4 { font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-primary); margin-bottom: 20px; }
    ul { list-style: none; display: flex; flex-direction: column; gap: 10px; li a { font-size: 14px; color: var(--text-secondary); transition: color 0.2s; &:hover { color: var(--accent-gold); } } }
    .footer-newsletter { h4 { font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-primary); margin-bottom: 10px; } p { font-size: 14px; color: var(--text-secondary); margin-bottom: 16px; } }
    .newsletter-form { display: flex; gap: 8px; margin-bottom: 10px; input { flex: 1; background: var(--bg-card); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); padding: 10px 14px; color: var(--text-primary); font-family: 'DM Sans', sans-serif; font-size: 14px; outline: none; &::placeholder { color: var(--text-muted); } &:focus { border-color: var(--accent-gold); } } .btn { padding: 10px 20px; font-size: 12px; white-space: nowrap; } }
    .newsletter-note { font-size: 12px !important; color: var(--text-muted) !important; }
    .footer-bottom { border-top: 1px solid var(--border-subtle); padding: 20px 0; }
    .footer-bottom-inner { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px; p { font-size: 13px; color: var(--text-muted); } }
    .footer-legal { display: flex; gap: 20px; a { font-size: 13px; color: var(--text-muted); transition: color 0.2s; &:hover { color: var(--accent-gold); } } }
    .payment-icons { display: flex; gap: 8px; span { padding: 4px 8px; border: 1px solid var(--border-subtle); border-radius: 4px; font-size: 11px; font-weight: 700; color: var(--text-muted); } }
    @media (max-width: 1024px) { .footer-grid { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 640px) { .footer-grid { grid-template-columns: 1fr; } .footer-bottom-inner { flex-direction: column; text-align: center; } }
  `]
})
export class FooterComponent {
  email = '';
  subscribe(): void { if (this.email) { alert('Thank you for subscribing!'); this.email = ''; } }
}
