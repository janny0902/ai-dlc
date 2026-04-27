"use client";

import { DailySales, MonthlySales } from "@/types";

interface DailyProps { data: DailySales[]; }
interface MonthlyProps { data: MonthlySales[]; }

export function DailySalesSummary({ data }: DailyProps) {
  const totalSales = data.reduce((sum, d) => sum + d.total_sales, 0);
  const totalOrders = data.reduce((sum, d) => sum + d.order_count, 0);

  return (
    <div className="grid grid-cols-2 gap-4 mb-6" data-testid="daily-sales-summary">
      <div className="card text-center">
        <p className="text-sm text-gray-500">총 매출</p>
        <p className="text-2xl font-bold text-primary">{totalSales.toLocaleString()}원</p>
      </div>
      <div className="card text-center">
        <p className="text-sm text-gray-500">총 주문</p>
        <p className="text-2xl font-bold">{totalOrders}건</p>
      </div>
    </div>
  );
}

export function MonthlySalesSummary({ data }: MonthlyProps) {
  const totalSales = data.reduce((sum, d) => sum + d.total_sales, 0);
  const totalOrders = data.reduce((sum, d) => sum + d.order_count, 0);

  return (
    <div className="grid grid-cols-2 gap-4 mb-6" data-testid="monthly-sales-summary">
      <div className="card text-center">
        <p className="text-sm text-gray-500">연간 매출</p>
        <p className="text-2xl font-bold text-primary">{totalSales.toLocaleString()}원</p>
      </div>
      <div className="card text-center">
        <p className="text-sm text-gray-500">연간 주문</p>
        <p className="text-2xl font-bold">{totalOrders}건</p>
      </div>
    </div>
  );
}
