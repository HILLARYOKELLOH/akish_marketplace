export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  original_price?: number;
  rating: number;
  review_count: number;
  image_url: string;
  images?: string[];
  category: string;
  description: string;
  features?: string[];
  badge?: string;
  in_stock: boolean;
  is_new?: boolean;
  is_featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  cartItemId?: number;
}