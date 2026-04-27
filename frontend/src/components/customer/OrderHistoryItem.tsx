"use client";

import { Order } from "@/types";

const statusLabels: Record<string, string> = { pending: "대기중", preparing: "준비중", completed: "완료" };
const statusColors: Record<string, string> = { pending: "bg-yellow-100 text-yellow-800", preparing: "bg-blue-100 text-blue-800", completed: "bg-green-100 text-green-800" };

export default function OrderHistoryItem({ order }: { order: Order }) {
  return (
    <div className="card" data-testid={`order-history-${order.id}`}>
      <div className="flex justify-between items-center mb-2">
        <span className="font-medium">{order.order_number}</span>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[order.status] || ""}`}>
          {statusLabels[order.status] || order.status}
        </span>
      </div>
      <div className="text-sm text-gray-500 mb-2">{new Date(order.created_at).toLocaleString("ko-KR")}</div>
      {order.items.map((item) => (
        <div key={item.id} className="flex justify-between text-sm py-1">
          <span>{item.menu_name} × {item.quantity}</span>
          <span>{(item.unit_price * item.quantity).toLocaleString()}원</span>
        </div>
      ))}
      <div className="flex justify-between font-bold mt-2 pt-2 border-t">
        <span>합계</span>
        <span>{order.total_amount.toLocaleString()}원</span>
      </div>
    </div>
  );
}
