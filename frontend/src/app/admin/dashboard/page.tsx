"use client";

import { useEffect, useState, useCallback } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { getOrderDashboard, updateOrderStatus, deleteOrder } from "@/lib/api/orderApi";
import { completeTable } from "@/lib/api/tableApi";
import { createSSEConnection } from "@/lib/sse";
import { TableOrderSummary } from "@/types";
import TableCard from "@/components/admin/TableCard";
import OrderDetailModal from "@/components/admin/OrderDetailModal";
import Loading from "@/components/common/Loading";
import Modal from "@/components/common/Modal";
import Button from "@/components/common/Button";

export default function DashboardPage() {
  const { storeId, token } = useSelector((s: RootState) => s.auth);
  const [tables, setTables] = useState<TableOrderSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTable, setSelectedTable] = useState<TableOrderSummary | null>(null);
  const [confirmComplete, setConfirmComplete] = useState<number | null>(null);

  const fetchData = useCallback(async () => {
    if (!storeId) return;
    const res = await getOrderDashboard(storeId);
    setTables(res.data);
    setLoading(false);
  }, [storeId]);

  useEffect(() => { fetchData(); }, [fetchData]);

  // SSE connection
  useEffect(() => {
    if (!storeId || !token) return;
    const es = createSSEConnection(storeId, token, () => fetchData());
    return () => es.close();
  }, [storeId, token, fetchData]);

  const handleStatusChange = async (orderId: number, status: string) => {
    await updateOrderStatus(orderId, status);
    fetchData();
  };

  const handleDelete = async (orderId: number) => {
    if (!confirm("이 주문을 삭제하시겠습니까?")) return;
    await deleteOrder(orderId);
    fetchData();
    setSelectedTable(null);
  };

  const handleComplete = async (tableId: number) => {
    setConfirmComplete(tableId);
  };

  const confirmCompleteAction = async () => {
    if (confirmComplete === null) return;
    await completeTable(confirmComplete);
    setConfirmComplete(null);
    fetchData();
  };

  if (loading) return <Loading />;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">주문 현황</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {tables.map((table) => (
          <TableCard key={table.table_id} table={table} onDetail={setSelectedTable} onComplete={handleComplete} />
        ))}
      </div>
      {tables.length === 0 && <p className="text-center text-gray-400 py-12">등록된 테이블이 없습니다</p>}

      {selectedTable && (
        <OrderDetailModal
          table={selectedTable} isOpen={!!selectedTable} onClose={() => setSelectedTable(null)}
          onStatusChange={handleStatusChange} onDelete={handleDelete}
        />
      )}

      {confirmComplete !== null && (
        <Modal isOpen={true} onClose={() => setConfirmComplete(null)} title="이용 완료 확인">
          <p className="mb-4">이 테이블의 이용을 완료하시겠습니까? 모든 주문이 과거 이력으로 이동됩니다.</p>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => setConfirmComplete(null)} className="flex-1">취소</Button>
            <Button onClick={confirmCompleteAction} className="flex-1" data-testid="confirm-complete">확인</Button>
          </div>
        </Modal>
      )}
    </div>
  );
}
