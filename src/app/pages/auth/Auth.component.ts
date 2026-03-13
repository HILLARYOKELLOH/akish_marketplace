import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SupabaseService } from 'src/app/core/supabase.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss']
})
export class AuthComponent implements OnInit {
  mode: 'login' | 'signup' = 'login';

  email = '';
  password = '';
  confirmPassword = '';
  fullName = '';

  loading = false;
  errorMessage = '';
  successMessage = '';
  showPassword = false;

  constructor(
    private supabase: SupabaseService,
    private router: Router
  ) {}

  ngOnInit() {
    // If already logged in, redirect to home
    this.supabase.currentUser$.subscribe(user => {
      if (user) this.router.navigate(['/']);
    });
  }

  switchMode(mode: 'login' | 'signup') {
    this.mode = mode;
    this.errorMessage = '';
    this.successMessage = '';
    this.password = '';
    this.confirmPassword = '';
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  async onSubmit() {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.email || !this.password) {
      this.errorMessage = 'Please fill in all fields.';
      return;
    }

    if (this.mode === 'signup') {
      if (this.password !== this.confirmPassword) {
        this.errorMessage = 'Passwords do not match.';
        return;
      }
      if (this.password.length < 6) {
        this.errorMessage = 'Password must be at least 6 characters.';
        return;
      }
    }

    this.loading = true;

    try {
      if (this.mode === 'login') {
        const { error } = await this.supabase.signIn(this.email, this.password);
        if (error) throw error;
        this.router.navigate(['/']);
      } else {
        const { error } = await this.supabase.signUp(this.email, this.password);
        if (error) throw error;
        this.successMessage = 'Account created! Please check your email to confirm.';
        this.email = '';
        this.password = '';
        this.confirmPassword = '';
        this.fullName = '';
      }
    } catch (err: any) {
      this.errorMessage = err.message || 'Something went wrong. Please try again.';
    } finally {
      this.loading = false;
    }
  }

  async signInWithGoogle() {
    const { error } = await this.supabase.client.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin }
    });
    if (error) this.errorMessage = error.message;
  }
}