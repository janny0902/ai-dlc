import apiClient from "./client";

export const getDailySales = (storeId: number, dateFrom: string, dateTo: string) =>
  apiClient.get(`/api/admin/stores/${storeId}/sales/daily`, { params: { date_from: dateFrom, date_to: dateTo } });

export const getMonthlySales = (storeId: number, year: number) =>
  apiClient.get(`/api/admin/stores/${storeId}/sales/monthly`, { params: { year } });
