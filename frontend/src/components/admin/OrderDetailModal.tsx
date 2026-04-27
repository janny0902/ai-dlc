"use client";

import { TableOrderSummary } from "@/types";
import Modal from "@/components/common/Modal";
import Button from "@/components/common/Button";
import OrderStatusBadge from "./OrderStatusBadge";

interface Props {
  table: TableOrderSummary;
  isOpen: boolean;
  onClose: () => void;
  onStatusChange: (orderId: number, status: string) => void;
  onDelete: (orderId: number) => void;
}

export default function OrderDetailModal({ table, isOpen, onClose, onStatusChange, onDelete }: Props) {
  const nextStatus: Record<string, string> = { pending: "preparing", preparing: "completed" };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`테이블 ${table.table_number} 주문 상세`}>
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {table.recent_orders.map((order) => (
          <div key={order.id} className="border rounded-lg p-3" data-testid={`order-detail-${order.id}`}>
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium">{order.order_number}</span>
              <OrderStatusBadge status={order.status} />
            </div>
            <div className="text-sm text-gray-500 mb-2">{new Date(order.created_at).toLocaleString("ko-KR")}</div>
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>{item.menu_name} × {item.quantity}</span>
                <span>{(item.unit_price * item.quantity).toLocaleString()}원</span>
              </div>
            ))}
            <div className="flex justify-between font-bold mt-2 pt-2 border-t text-sm">
              <span>합계</span>
              <span>{order.total_amount.toLocaleString()}원</span>
            </div>
            <div className="flex gap-2 mt-3">
              {nextStatus[order.status] && (
                <Button variant="primary" className="text-xs px-3 py-1" onClick={() => onStatusChange(order.id, nextStatus[order.status])}
                  data-testid={`order-status-change-${order.id}`}>
                  {nextStatus[order.status] === "preparing" ? "준비 시작" : "완료 처리"}
                </Button>
              )}
              <Button variant="danger" className="text-xs px-3 py-1" onClick={() => onDelete(order.id)}
                data-testid={`order-delete-${order.id}`}>삭제</Button>
            </div>
          </div>
        ))}
        {table.recent_orders.length === 0 && <p className="text-center text-gray-400 py-4">주문이 없습니다</p>}
      </div>
      <div className="mt-4">
        <Button variant="secondary" onClick={onClose} className="w-full">닫기</Button>
      </div>
    </Modal>
  );
}
