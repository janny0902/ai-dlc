import apiClient from "./client";

export const processPayment = (orderId: number, paymentMethod: string = "card") =>
  apiClient.post("/api/payments", { order_id: orderId, payment_method: paymentMethod });
