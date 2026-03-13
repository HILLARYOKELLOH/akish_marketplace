import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home/home.component';
import { ProductDetailPageComponent } from './pages/product-detail/product-detail.component';
import { CartPageComponent } from './pages/cart-page/cart-page.component';
import { CheckoutPageComponent } from './pages/checkout/checkout.component';
import { AuthComponent } from './pages/auth/Auth.component';
import{authGuard} from './pages/auth/auth.guard';
import {OrderSuccessComponent} from './pages/order-success/order-success.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'product/:id', component: ProductDetailPageComponent },
  { path: 'cart', component: CartPageComponent, canActivate: [authGuard] },
  { path: 'checkout', component: CheckoutPageComponent, canActivate: [authGuard] },
  { path: 'auth', component: AuthComponent },
  { path: 'order-success', component: OrderSuccessComponent },
  { path: '**', redirectTo: '' },

];