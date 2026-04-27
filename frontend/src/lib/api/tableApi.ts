import apiClient from "./client";

export const getTables = (storeId: number) =>
  apiClient.get(`/api/admin/stores/${storeId}/tables`);

export const setupTable = (storeId: number, tableNumber: number, password: string) =>
  apiClient.post("/api/admin/tables/setup", { store_id: storeId, table_number: tableNumber, password });

export const completeTable = (tableId: number) =>
  apiClient.post(`/api/admin/tables/${tableId}/complete`);

export const getTableHistory = (tableId: number, dateFrom?: string, dateTo?: string) =>
  apiClient.get(`/api/admin/tables/${tableId}/history`, { params: { date_from: dateFrom, date_to: dateTo } });
