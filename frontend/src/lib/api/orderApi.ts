import apiClient from "./client";

export const createOrder = (storeId: number, tableId: number, sessionId: string | null, items: { menu_id: number; quantity: number }[]) =>
  apiClient.post(`/api/stores/${storeId}/orders`, { table_id: tableId, session_id: sessionId, items });

export const getSessionOrders = (storeId: number, tableId: number, sessionId: string) =>
  apiClient.get(`/api/stores/${storeId}/tables/${tableId}/orders`, { params: { session_id: sessionId } });

export const getOrderDashboard = (storeId: number) =>
  apiClient.get(`/api/admin/stores/${storeId}/orders`);

export const updateOrderStatus = (orderId: number, status: string) =>
  apiClient.patch(`/api/admin/orders/${orderId}/status`, { status });

export const deleteOrder = (orderId: number) =>
  apiClient.delete(`/api/admin/orders/${orderId}`);
