"use client";

import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";
import { DailySales, MonthlySales } from "@/types";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface DailyProps { data: DailySales[]; }
interface MonthlyProps { data: MonthlySales[]; }

export function DailySalesChart({ data }: DailyProps) {
  const chartData = {
    labels: data.map((d) => d.date),
    datasets: [{
      label: "일별 매출 (원)",
      data: data.map((d) => d.total_sales),
      backgroundColor: "rgba(37, 99, 235, 0.7)",
      borderRadius: 4,
    }],
  };
  const options = { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } };
  return <div data-testid="daily-sales-chart"><Bar data={chartData} options={options} /></div>;
}

export function MonthlySalesChart({ data }: MonthlyProps) {
  const months = ["1월","2월","3월","4월","5월","6월","7월","8월","9월","10월","11월","12월"];
  const chartData = {
    labels: data.map((d) => months[d.month - 1]),
    datasets: [{
      label: "월별 매출 (원)",
      data: data.map((d) => d.total_sales),
      backgroundColor: "rgba(22, 163, 74, 0.7)",
      borderRadius: 4,
    }],
  };
  const options = { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } };
  return <div data-testid="monthly-sales-chart"><Bar data={chartData} options={options} /></div>;
}
