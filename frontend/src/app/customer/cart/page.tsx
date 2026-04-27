"use client";

import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store";
import { clearCart } from "@/store/slices/cartSlice";
import CartItem from "@/components/customer/CartItem";
import CartSummary from "@/components/customer/CartSummary";
import Button from "@/components/common/Button";

export default function CartPage() {
  const dispatch = useDispatch();
  const { items, totalAmount } = useSelector((s: RootState) => s.cart);

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-4xl mb-4">🛒</p>
        <p className="text-gray-500">장바구니가 비어있습니다</p>
        <a href="/customer" className="btn-primary inline-block mt-4">메뉴 보기</a>
      </div>
    );
  }

  return (
    <div className="pb-32">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold">장바구니</h2>
        <button onClick={() => dispatch(clearCart())} className="text-sm text-gray-400" data-testid="cart-clear">전체 삭제</button>
      </div>
      <div className="space-y-3">
        {items.map((item) => <CartItem key={item.menuId} item={item} />)}
      </div>
      <CartSummary />
    </div>
  );
}
