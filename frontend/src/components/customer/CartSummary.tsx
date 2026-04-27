"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import { RootState } from "@/store";

export default function CartSummary() {
  const { totalAmount, items } = useSelector((s: RootState) => s.cart);

  if (items.length === 0) return null;

  return (
    <div className="fixed bottom-16 left-0 right-0 bg-white border-t shadow-lg p-4">
      <div className="max-w-lg mx-auto flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{items.length}개 메뉴</p>
          <p className="text-xl font-bold">{totalAmount.toLocaleString()}원</p>
        </div>
        <Link href="/customer/order" className="btn-primary" data-testid="cart-order-button">
          주문하기
        </Link>
      </div>
    </div>
  );
}
