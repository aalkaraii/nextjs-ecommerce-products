export interface Product {
  id: number;
  title: string;
  price: number;
  brand: string;
  category: string;
  thumbnail: string;
  rating: number;
  stock: number;
}

export interface ApiResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}
