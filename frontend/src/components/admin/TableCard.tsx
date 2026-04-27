"use client";

import { TableOrderSummary } from "@/types";
import OrderStatusBadge from "./OrderStatusBadge";

interface Props {
  table: TableOrderSummary;
  onDetail: (table: TableOrderSummary) => void;
  onComplete: (tableId: number) => void;
}

export default function TableCard({ table, onDetail, onComplete }: Props) {
  const isActive = table.current_session_id !== null;
  const isNew = table.recent_orders.some((o) => o.status === "pending");

  return (
    <div
      className={`card cursor-pointer transition-all ${isNew ? "ring-2 ring-yellow-400 animate-pulse" : ""} ${isActive ? "border-primary" : "border-gray-200"}`}
      onClick={() => onDetail(table)}
      data-testid={`table-card-${table.table_id}`}
    >
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-bold text-lg">테이블 {table.table_number}</h3>
        {isActive && (
          <button
            onClick={(e) => { e.stopPropagation(); onComplete(table.table_id); }}
            className="text-xs bg-gray-100 px-2 py-1 rounded hover:bg-gray-200"
            data-testid={`table-complete-${table.table_id}`}
          >이용 완료</button>
        )}
      </div>
      <p className="text-2xl font-bold text-primary">{table.total_amount.toLocaleString()}원</p>
      <p className="text-sm text-gray-500">{table.order_count}건 주문</p>
      {table.recent_orders.slice(0, 3).map((order) => (
        <div key={order.id} className="flex justify-between items-center mt-2 text-sm">
          <span className="truncate">{order.order_number}</span>
          <OrderStatusBadge status={order.status} />
        </div>
      ))}
    </div>
  );
}
