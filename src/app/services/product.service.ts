import { Injectable } from '@angular/core';
import { from, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { SupabaseService } from '../core/supabase.service';

@Injectable({ providedIn: 'root' })
export class ProductService {
  constructor(private sb: SupabaseService) {}

  getAll(): Observable<any[]> {
    return from(this.sb.getProducts()).pipe(
      map(({ data, error }) => {
        if (error) throw error;
        return data ?? [];
      })
    );
  }

  getFeatured(): Observable<any[]> {
    return from(this.sb.getFeaturedProducts()).pipe(
      map(({ data, error }) => {
        if (error) throw error;
        return data ?? [];
      })
    );
  }

  getById(id: number): Observable<any> {
    return from(this.sb.getProductById(id)).pipe(
      map(({ data, error }) => {
        if (error) throw error;
        return data;
      })
    );
  }

  getByCategory(category: string): Observable<any[]> {
    if (category === 'All') return this.getAll();
    return from(
      this.sb.client.from('products').select('*').eq('category', category)
    ).pipe(map(({ data }) => data ?? []));
  }

  getCategories(): Observable<string[]> {
    return this.getAll().pipe(
      map(products => {
        const cats = [...new Set(products.map((p: any) => p.category))];
        return ['All', ...cats] as string[];
      })
    );
  }

  search(query: string): Observable<any[]> {
    const q = query.toLowerCase();
    return from(
      this.sb.client
        .from('products')
        .select('*')
        .or(`name.ilike.%${q}%,brand.ilike.%${q}%,category.ilike.%${q}%`)
    ).pipe(map(({ data }) => data ?? []));
  }
}