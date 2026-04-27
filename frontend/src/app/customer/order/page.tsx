"use client";

import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { RootState } from "@/store";
import { clearCart } from "@/store/slices/cartSlice";
import { setSessionId } from "@/store/slices/authSlice";
import { createOrder } from "@/lib/api/orderApi";
import { processPayment } from "@/lib/api/paymentApi";
import OrderConfirm from "@/components/customer/OrderConfirm";
import PaymentForm from "@/components/customer/PaymentForm";
import ErrorMessage from "@/components/common/ErrorMessage";

export default function OrderPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { items, totalAmount } = useSelector((s: RootState) => s.cart);
  const { storeId, tableId, sessionId } = useSelector((s: RootState) => s.auth);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  if (items.length === 0 && !success) {
    router.push("/customer");
    return null;
  }

  const handlePay = async () => {
    if (!storeId || !tableId) return;
    setLoading(true);
    setError(null);
    try {
      // 1. Create order
      const orderItems = items.map((i) => ({ menu_id: i.menuId, quantity: i.quantity }));
      const orderRes = await createOrder(storeId, tableId, sessionId, orderItems);
      const orderId = orderRes.data.id;
      if (orderRes.data.session_id) {
        dispatch(setSessionId(orderRes.data.session_id));
      }

      // 2. Process payment
      const payRes = await processPayment(orderId);
      if (payRes.data.status === "success") {
        setSuccess(`주문 완료! 주문번호: ${orderRes.data.order_number}`);
        dispatch(clearCart());
        setTimeout(() => router.push("/customer"), 5000);
      } else {
        setError("결제에 실패했습니다. 다시 시도해 주세요.");
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "주문 처리 중 오류가 발생했습니다.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center py-12" data-testid="order-success">
        <p className="text-5xl mb-4">✅</p>
        <h2 className="text-xl font-bold mb-2">{success}</h2>
        <p className="text-gray-500">5초 후 메뉴 화면으로 이동합니다</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-lg font-bold mb-4">주문 확인 및 결제</h2>
      {error && <ErrorMessage message={error} />}
      <OrderConfirm items={items} totalAmount={totalAmount} />
      <PaymentForm loading={loading} onPay={handlePay} />
    </div>
  );
}
