"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store";
import { logout } from "@/store/slices/authSlice";

const navItems = [
  { href: "/admin/dashboard", label: "주문 현황", icon: "📋" },
  { href: "/admin/tables", label: "테이블 관리", icon: "🪑" },
  { href: "/admin/menus", label: "메뉴 관리", icon: "🍽️" },
  { href: "/admin/sales", label: "매출 관리", icon: "📊" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const dispatch = useDispatch();
  const { token } = useSelector((s: RootState) => s.auth);

  if (!token && !pathname.includes("/login")) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">로그인이 필요합니다</p>
          <Link href="/admin/login" className="btn-primary">로그인</Link>
        </div>
      </div>
    );
  }

  if (pathname.includes("/login")) return <>{children}</>;

  return (
    <div className="min-h-screen flex">
      <aside className="w-56 bg-gray-900 text-white flex flex-col">
        <div className="p-4 border-b border-gray-700">
          <h1 className="font-bold text-lg">테이블오더 관리</h1>
        </div>
        <nav className="flex-1 py-4">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}
              className={`flex items-center gap-3 px-4 py-3 text-sm ${pathname === item.href ? "bg-gray-700" : "hover:bg-gray-800"}`}
              data-testid={`admin-nav-${item.label}`}>
              <span>{item.icon}</span>{item.label}
            </Link>
          ))}
        </nav>
        <button onClick={() => dispatch(logout())} className="p-4 border-t border-gray-700 text-sm text-gray-400 hover:text-white text-left" data-testid="admin-logout">
          로그아웃
        </button>
      </aside>
      <main className="flex-1 bg-gray-50 p-6 overflow-auto">{children}</main>
    </div>
  );
}
