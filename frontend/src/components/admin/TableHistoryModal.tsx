"use client";

import { useState, useEffect } from "react";
import { getTableHistory } from "@/lib/api/tableApi";
import { Order } from "@/types";
import Modal from "@/components/common/Modal";
import Button from "@/components/common/Button";
import Loading from "@/components/common/Loading";

interface Props {
  tableId: number;
  tableNumber: number;
  isOpen: boolean;
  onClose: () => void;
}

export default function TableHistoryModal({ tableId, tableNumber, isOpen, onClose }: Props) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const fetchHistory = async () => {
    setLoading(true);
    const res = await getTableHistory(tableId, dateFrom || undefined, dateTo || undefined);
    setOrders(res.data);
    setLoading(false);
  };

  useEffect(() => { if (isOpen) fetchHistory(); }, [isOpen, tableId]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`테이블 ${tableNumber} 과거 내역`}>
      <div className="flex gap-2 mb-4">
        <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="border rounded px-2 py-1 text-sm flex-1" data-testid="history-date-from" />
        <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="border rounded px-2 py-1 text-sm flex-1" data-testid="history-date-to" />
        <Button variant="secondary" className="text-xs px-3" onClick={fetchHistory}>조회</Button>
      </div>
      <div className="max-h-80 overflow-y-auto space-y-3">
        {loading ? <Loading /> : orders.map((order) => (
          <div key={order.id} className="border rounded p-3 text-sm">
            <div className="flex justify-between font-medium">{order.order_number}<span>{order.total_amount.toLocaleString()}원</span></div>
            <div className="text-gray-400 text-xs">{new Date(order.created_at).toLocaleString("ko-KR")}</div>
          </div>
        ))}
        {!loading && orders.length === 0 && <p className="text-center text-gray-400 py-4">과거 내역이 없습니다</p>}
      </div>
      <Button variant="secondary" onClick={onClose} className="w-full mt-4">닫기</Button>
    </Modal>
  );
}
