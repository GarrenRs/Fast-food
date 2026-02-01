export type OrderMode = 'dine-in' | 'takeaway' | 'delivery' | null;

export type Category = 'pizza' | 'sandwich' | 'burger' | 'plate' | 'drinks';

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  calories?: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  address?: string;
  tableNumber?: string;
  notes?: string;
}

export interface OrderState {
  mode: OrderMode;
  cart: CartItem[];
  customer: CustomerDetails;
  setMode: (mode: OrderMode) => void;
  addToCart: (item: MenuItem) => void;
  removeFromCart: (itemId: number) => void;
  updateQuantity: (itemId: number, delta: number) => void;
  updateCustomer: (details: Partial<CustomerDetails>) => void;
  clearCart: () => void;
  totalPrice: number;
  totalItems: number;
}