"use client";

import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store";
import { setOrders, setLoading } from "@/store/slices/orderSlice";
import { getSessionOrders } from "@/lib/api/orderApi";
import OrderHistoryItem from "@/components/customer/OrderHistoryItem";
import Loading from "@/components/common/Loading";

export default function OrdersPage() {
  const dispatch = useDispatch();
  const { orders, loading } = useSelector((s: RootState) => s.order);
  const { storeId, tableId, sessionId } = useSelector((s: RootState) => s.auth);

  useEffect(() => {
    if (!storeId || !tableId || !sessionId) return;
    dispatch(setLoading(true));
    getSessionOrders(storeId, tableId, sessionId).then((res) => dispatch(setOrders(res.data)));
  }, [storeId, tableId, sessionId, dispatch]);

  if (loading) return <Loading />;

  if (!sessionId) {
    return <div className="text-center py-12 text-gray-500">주문 내역이 없습니다</div>;
  }

  return (
    <div>
      <h2 className="text-lg font-bold mb-4">주문 내역</h2>
      <div className="space-y-3">
        {orders.map((order) => <OrderHistoryItem key={order.id} order={order} />)}
        {orders.length === 0 && <p className="text-center text-gray-400 py-8">주문 내역이 없습니다</p>}
      </div>
    </div>
  );
}
