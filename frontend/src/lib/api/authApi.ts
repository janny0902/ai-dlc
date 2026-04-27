import apiClient from "./client";

export const adminLogin = (storeCode: string, username: string, password: string) =>
  apiClient.post("/api/admin/login", { store_code: storeCode, username, password });

export const tableAuth = (storeCode: string, tableNumber: number, password: string) =>
  apiClient.post("/api/table/auth", { store_code: storeCode, table_number: tableNumber, password });
