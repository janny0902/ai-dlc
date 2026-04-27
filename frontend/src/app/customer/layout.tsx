"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import { RootState } from "@/store";

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  const cart = useSelector((state: RootState) => state.cart);
  const auth = useSelector((state: RootState) => state.auth);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-bold">테이블 {auth.tableNumber || "-"}</h1>
          <Link href="/customer/cart" className="relative p-2" data-testid="cart-link">
            🛒
            {cart.items.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-danger text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cart.items.reduce((sum, i) => sum + i.quantity, 0)}
              </span>
            )}
          </Link>
        </div>
      </header>
      <main className="flex-1 max-w-lg mx-auto w-full px-4 py-4">{children}</main>
      <nav className="bg-white border-t sticky bottom-0">
        <div className="max-w-lg mx-auto flex">
          <Link href="/customer" className="flex-1 py-3 text-center text-sm" data-testid="nav-menu">메뉴</Link>
          <Link href="/customer/orders" className="flex-1 py-3 text-center text-sm" data-testid="nav-orders">주문내역</Link>
        </div>
      </nav>
    </div>
  );
}
