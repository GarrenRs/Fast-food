export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

async function request(path: string, init: RequestInit = {}) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(init.headers || {}),
    },
  });
  if (!res.ok) {
    const t = await res.text();
    throw new Error(t || `Request failed: ${res.status}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

export function login(username: string, password: string) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
}

export function logout() {
  return request('/auth/logout', { method: 'POST' });
}

export function getMe() {
  return request('/auth/me');
}

export type AdminMenuItem = {
  id: number;
  name: string;
  description: string;
  category: string;
  price: number;
  image_url: string;
  is_available: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export function listMenuAdmin(): Promise<AdminMenuItem[]> {
  return request('/admin/menu');
}

export function createMenuItem(payload: Partial<AdminMenuItem>) {
  return request('/admin/menu', { method: 'POST', body: JSON.stringify(payload) });
}

export function updateMenuItem(id: number, payload: Partial<AdminMenuItem>) {
  return request(`/admin/menu/${id}`, { method: 'PATCH', body: JSON.stringify(payload) });
}

export function deleteMenuItem(id: number) {
  return request(`/admin/menu/${id}`, { method: 'DELETE' });
}

export type OrderStatus = 'NEW' | 'ACCEPTED' | 'COOKING' | 'READY' | 'COMPLETED' | 'CANCELED';

export type AdminOrder = {
  id: number;
  order_number: number;
  mode: string;
  status: OrderStatus;
  customer_name: string;
  customer_phone: string;
  address: string;
  table_number: string;
  notes: string;
  total_price: number;
  created_at: string;
  accepted_at: string | null;
  completed_at: string | null;
  items: Array<{
    id: number;
    menu_item_id: number | null;
    name: string;
    unit_price: number;
    quantity: number;
    line_total: number;
  }>;
};

export function listOrders(status_filter?: OrderStatus): Promise<AdminOrder[]> {
  const q = status_filter ? `?status_filter=${encodeURIComponent(status_filter)}` : '';
  return request(`/admin/orders${q}`);
}

export function updateOrderStatus(id: number, status: OrderStatus): Promise<AdminOrder> {
  return request(`/admin/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) });
}

export function kitchenWsUrl(): string {
  const base = API_BASE_URL.replace('https://', 'wss://').replace('http://', 'ws://');
  return `${base}/ws/kitchen`;
}
