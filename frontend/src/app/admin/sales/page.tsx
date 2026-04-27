"use client";

import { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { getDailySales, getMonthlySales } from "@/lib/api/salesApi";
import { DailySales, MonthlySales } from "@/types";
import { DailySalesChart, MonthlySalesChart } from "@/components/admin/SalesChart";
import { DailySalesSummary, MonthlySalesSummary } from "@/components/admin/SalesSummary";
import Button from "@/components/common/Button";
import Loading from "@/components/common/Loading";

export default function SalesPage() {
  const { storeId } = useSelector((s: RootState) => s.auth);
  const [tab, setTab] = useState<"daily" | "monthly">("daily");
  const [dailyData, setDailyData] = useState<DailySales[]>([]);
  const [monthlyData, setMonthlyData] = useState<MonthlySales[]>([]);
  const [loading, setLoading] = useState(false);
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [year, setYear] = useState(new Date().getFullYear().toString());

  const fetchDaily = async () => {
    if (!storeId || !dateFrom || !dateTo) return;
    setLoading(true);
    const res = await getDailySales(storeId, dateFrom, dateTo);
    setDailyData(res.data);
    setLoading(false);
  };

  const fetchMonthly = async () => {
    if (!storeId) return;
    setLoading(true);
    const res = await getMonthlySales(storeId, parseInt(year));
    setMonthlyData(res.data);
    setLoading(false);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">매출 관리</h1>
      <div className="flex gap-2 mb-6">
        <button onClick={() => setTab("daily")} className={`px-4 py-2 rounded-lg ${tab === "daily" ? "bg-primary text-white" : "bg-gray-100"}`} data-testid="sales-tab-daily">일별</button>
        <button onClick={() => setTab("monthly")} className={`px-4 py-2 rounded-lg ${tab === "monthly" ? "bg-primary text-white" : "bg-gray-100"}`} data-testid="sales-tab-monthly">월별</button>
      </div>

      {tab === "daily" && (
        <div>
          <div className="flex gap-2 mb-4 items-end">
            <div>
              <label className="block text-sm text-gray-500 mb-1">시작일</label>
              <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="border rounded-lg px-3 py-2" data-testid="sales-date-from" />
            </div>
            <div>
              <label className="block text-sm text-gray-500 mb-1">종료일</label>
              <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="border rounded-lg px-3 py-2" data-testid="sales-date-to" />
            </div>
            <Button onClick={fetchDaily} data-testid="sales-daily-search">조회</Button>
          </div>
          {loading ? <Loading /> : (
            <>
              <DailySalesSummary data={dailyData} />
              {dailyData.length > 0 && <DailySalesChart data={dailyData} />}
              {dailyData.length === 0 && <p className="text-center text-gray-400 py-8">조회 결과가 없습니다</p>}
            </>
          )}
        </div>
      )}

      {tab === "monthly" && (
        <div>
          <div className="flex gap-2 mb-4 items-end">
            <div>
              <label className="block text-sm text-gray-500 mb-1">연도</label>
              <input type="number" value={year} onChange={(e) => setYear(e.target.value)} className="border rounded-lg px-3 py-2 w-24" data-testid="sales-year" />
            </div>
            <Button onClick={fetchMonthly} data-testid="sales-monthly-search">조회</Button>
          </div>
          {loading ? <Loading /> : (
            <>
              <MonthlySalesSummary data={monthlyData} />
              {monthlyData.length > 0 && <MonthlySalesChart data={monthlyData} />}
              {monthlyData.length === 0 && <p className="text-center text-gray-400 py-8">조회 결과가 없습니다</p>}
            </>
          )}
        </div>
      )}
    </div>
  );
}
