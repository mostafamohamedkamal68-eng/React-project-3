export interface ShopProduct {
  id: string;
  name: string;
  category: string;
  collection: string;
  style: string[];
  description: string;
  price: number;
  originalPrice: number | null;
  rating: number;
  image: string;
  sizes: string[];
  colors: Array<{ name: string; hex: string }>;
  [key: string]: any;
}

export interface ShopCartItem {
  productId: string;
  cartItemId?: string;
  size?: string;
  color?: string;
  quantity: number;
}

export interface ShopReservation {
  id: string;
  productId: string;
  size: string;
  color: string;
  quantity: number;
  createdAt: string;
}

export interface ShopOrder {
  id: string;
  items: Array<ShopProduct & ShopCartItem>;
  total: number;
  customer: { name: string; address: string };
  createdAt: string;
}

export interface ShopStoreState {
  products: ShopProduct[];
  cart: ShopCartItem[];
  favorites: string[];
  reservations: ShopReservation[];
  orders: ShopOrder[];
  [key: string]: any;
}
