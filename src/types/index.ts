export interface Product {
  id: string;
  name: string;
  slug: string;
  team_name: string;
  sport: string;
  country?: string;
  category_id?: string;
  jersey_type: string;
  price: number;
  compare_at_price?: number;
  description?: string;
  material?: string;
  images: string[];
  rating: number;
  review_count: number;
  stock: number;
  sizes: Record<string, number>;
  is_featured?: boolean;
  is_best_seller?: boolean;
  is_new_arrival?: boolean;
  created_at: string;
}

export interface User {
  id: string;
  email: string;
  full_name?: string;
  phone?: string;
  avatar_url?: string;
  is_admin?: boolean;
}

export interface CartItem {
  id: string;
  user_id: string;
  product_id: string;
  size: string;
  quantity: number;
  product?: Product;
}
