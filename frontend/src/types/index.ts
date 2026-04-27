export interface Category {
  id: number;
  name: string;
  sort_order: number;
}

export interface Menu {
  id: number;
  name: string;
  price: number;
  description: string | null;
  image_url: string | null;
  category_id: number;
  sort_order: number;
  is_available?: boolean;
  category_name?: string;
}

export interface CartItem {
  menuId: number;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string | null;
}

export interface OrderItem {
  id: number;
  menu_id: number;
  menu_name: string;
  quantity: number;
  unit_price: number;
}

export interface Order {
  id: number;
  order_number: string;
  status: string;
  total_amount: number;
  items: OrderItem[];
  payment_status: string | null;
  created_at: string;
}

export interface TableOrderSummary {
  table_id: number;
  table_number: number;
  current_session_id: string | null;
  total_amount: number;
  order_count: number;
  recent_orders: Order[];
}

export interface Payment {
  id: number;
  order_id: number;
  payment_method: string;
  amount: number;
  status: string;
  transaction_id: string | null;
  created_at: string;
}

export interface TableInfo {
  id: number;
  table_number: number;
  current_session_id: string | null;
  session_started_at: string | null;
}

export interface DailySales {
  date: string;
  total_sales: number;
  order_count: number;
}

export interface MonthlySales {
  month: number;
  total_sales: number;
  order_count: number;
}

export interface AuthState {
  token: string | null;
  storeId: number | null;
  tableId: number | null;
  tableNumber: number | null;
  sessionId: string | null;
  isAdmin: boolean;
}
