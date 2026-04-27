import apiClient from "./client";

export const getCategories = (storeId: number) =>
  apiClient.get(`/api/stores/${storeId}/categories`);

export const getMenus = (storeId: number, categoryId?: number) =>
  apiClient.get(`/api/stores/${storeId}/menus`, { params: categoryId ? { category_id: categoryId } : {} });

export const getMenuDetail = (storeId: number, menuId: number) =>
  apiClient.get(`/api/stores/${storeId}/menus/${menuId}`);

export const getAdminMenus = (storeId: number) =>
  apiClient.get(`/api/admin/stores/${storeId}/menus`);

export const createMenu = (storeId: number, data: Record<string, unknown>) =>
  apiClient.post(`/api/admin/stores/${storeId}/menus`, data);

export const updateMenu = (menuId: number, data: Record<string, unknown>) =>
  apiClient.put(`/api/admin/menus/${menuId}`, data);

export const deleteMenu = (menuId: number) =>
  apiClient.delete(`/api/admin/menus/${menuId}`);

export const updateMenuOrder = (storeId: number, items: { menu_id: number; sort_order: number }[]) =>
  apiClient.put(`/api/admin/stores/${storeId}/menus/order`, { items });

export const uploadImage = (file: File) => {
  const formData = new FormData();
  formData.append("file", file);
  return apiClient.post("/api/admin/upload/image", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};
