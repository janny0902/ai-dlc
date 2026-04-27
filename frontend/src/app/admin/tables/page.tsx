"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { getTables, setupTable, completeTable } from "@/lib/api/tableApi";
import { TableInfo } from "@/types";
import Button from "@/components/common/Button";
import Modal from "@/components/common/Modal";
import TableHistoryModal from "@/components/admin/TableHistoryModal";
import Loading from "@/components/common/Loading";

export default function TablesPage() {
  const { storeId } = useSelector((s: RootState) => s.auth);
  const [tables, setTables] = useState<TableInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [showSetup, setShowSetup] = useState(false);
  const [newTableNum, setNewTableNum] = useState("");
  const [newTablePw, setNewTablePw] = useState("");
  const [historyTable, setHistoryTable] = useState<TableInfo | null>(null);

  const fetchTables = async () => {
    if (!storeId) return;
    const res = await getTables(storeId);
    setTables(res.data);
    setLoading(false);
  };

  useEffect(() => { fetchTables(); }, [storeId]);

  const handleSetup = async () => {
    if (!storeId) return;
    await setupTable(storeId, parseInt(newTableNum), newTablePw);
    setShowSetup(false);
    setNewTableNum("");
    setNewTablePw("");
    fetchTables();
  };

  const handleComplete = async (tableId: number) => {
    if (!confirm("이용 완료 처리하시겠습니까?")) return;
    await completeTable(tableId);
    fetchTables();
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">테이블 관리</h1>
        <Button onClick={() => setShowSetup(true)} data-testid="table-setup-btn">테이블 추가</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tables.map((table) => (
          <div key={table.id} className="card" data-testid={`admin-table-${table.id}`}>
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold text-lg">테이블 {table.table_number}</h3>
              <span className={`text-xs px-2 py-1 rounded-full ${table.current_session_id ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-600"}`}>
                {table.current_session_id ? "사용중" : "비어있음"}
              </span>
            </div>
            <div className="flex gap-2 mt-3">
              {table.current_session_id && (
                <Button variant="secondary" className="text-xs flex-1" onClick={() => handleComplete(table.id)} data-testid={`admin-table-complete-${table.id}`}>
                  이용 완료
                </Button>
              )}
              <Button variant="secondary" className="text-xs flex-1" onClick={() => setHistoryTable(table)} data-testid={`admin-table-history-${table.id}`}>
                과거 내역
              </Button>
            </div>
          </div>
        ))}
      </div>

      {showSetup && (
        <Modal isOpen={showSetup} onClose={() => setShowSetup(false)} title="테이블 추가">
          <div className="space-y-3">
            <input type="number" placeholder="테이블 번호" value={newTableNum} onChange={(e) => setNewTableNum(e.target.value)}
              className="w-full border rounded-lg px-4 py-3" data-testid="new-table-number" />
            <input type="password" placeholder="비밀번호" value={newTablePw} onChange={(e) => setNewTablePw(e.target.value)}
              className="w-full border rounded-lg px-4 py-3" data-testid="new-table-password" />
            <Button onClick={handleSetup} className="w-full" data-testid="new-table-submit">추가</Button>
          </div>
        </Modal>
      )}

      {historyTable && (
        <TableHistoryModal tableId={historyTable.id} tableNumber={historyTable.table_number} isOpen={!!historyTable} onClose={() => setHistoryTable(null)} />
      )}
    </div>
  );
}
