"use client";

import { CartItem } from "@/types";

interface Props {
  items: CartItem[];
  totalAmount: number;
}

export default function OrderConfirm({ items, totalAmount }: Props) {
  return (
    <div className="card mb-4" data-testid="order-confirm">
      <h3 className="font-bold mb-3">주문 내역 확인</h3>
      {items.map((item) => (
        <div key={item.menuId} className="flex justify-between py-2 border-b last:border-0">
          <span>{item.name} × {item.quantity}</span>
          <span className="font-medium">{(item.price * item.quantity).toLocaleString()}원</span>
        </div>
      ))}
      <div className="flex justify-between pt-3 mt-2 border-t-2 font-bold text-lg">
        <span>총 금액</span>
        <span className="text-primary">{totalAmount.toLocaleString()}원</span>
      </div>
    </div>
  );
}
