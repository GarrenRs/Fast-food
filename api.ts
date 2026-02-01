export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export type PublicMenuItem = {
  id: number;
  name: string;
  description: string;
  category: string;
  price: number;
  image_url: string;
  is_available: boolean;
  is_active: boolean;
};

export async function fetchMenu(): Promise<PublicMenuItem[]> {
  const res = await fetch(`${API_BASE_URL}/menu`);
  if (!res.ok) {
    throw new Error('Failed to load menu');
  }
  return res.json();
}

export type CreateOrderPayload = {
  mode: 'dine-in' | 'takeaway' | 'delivery';
  customer: {
    name: string;
    phone: string;
    address: string;
    table_number: string;
    notes: string;
  };
  items: Array<{
    menu_item_id: number;
    name: string;
    unit_price: number;
    quantity: number;
  }>;
};

export async function createOrder(payload: CreateOrderPayload): Promise<any> {
  const res = await fetch(`${API_BASE_URL}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const t = await res.text();
    throw new Error(t || 'Failed to create order');
  }
  return res.json();
}
