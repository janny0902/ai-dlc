"use client";

import { useDispatch } from "react-redux";
import { updateQuantity, removeItem } from "@/store/slices/cartSlice";
import { CartItem as CartItemType } from "@/types";

export default function CartItem({ item }: { item: CartItemType }) {
  const dispatch = useDispatch();

  return (
    <div className="card flex items-center gap-3" data-testid={`cart-item-${item.menuId}`}>
      <div className="flex-1">
        <h3 className="font-medium">{item.name}</h3>
        <p className="text-primary font-bold">{(item.price * item.quantity).toLocaleString()}원</p>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => dispatch(updateQuantity({ menuId: item.menuId, quantity: item.quantity - 1 }))}
          className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-lg"
          data-testid={`cart-decrease-${item.menuId}`}
        >−</button>
        <span className="w-8 text-center font-medium">{item.quantity}</span>
        <button
          onClick={() => dispatch(updateQuantity({ menuId: item.menuId, quantity: item.quantity + 1 }))}
          className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-lg"
          data-testid={`cart-increase-${item.menuId}`}
        >+</button>
      </div>
      <button onClick={() => dispatch(removeItem(item.menuId))} className="text-gray-400 p-2" data-testid={`cart-remove-${item.menuId}`}>✕</button>
    </div>
  );
}
