"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { setTableAuth } from "@/store/slices/authSlice";
import { tableAuth } from "@/lib/api/authApi";
import Button from "@/components/common/Button";
import ErrorMessage from "@/components/common/ErrorMessage";

export default function SetupPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const [storeCode, setStoreCode] = useState("");
  const [tableNumber, setTableNumber] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await tableAuth(storeCode, parseInt(tableNumber), password);
      dispatch(setTableAuth(res.data));
      router.push("/customer");
    } catch {
      setError("인증에 실패했습니다. 정보를 확인해 주세요.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-sm mx-auto py-12">
      <h1 className="text-2xl font-bold text-center mb-8">테이블 설정</h1>
      {error && <ErrorMessage message={error} />}
      <form onSubmit={handleSubmit} className="space-y-4 mt-4">
        <div>
          <label className="block text-sm font-medium mb-1">매장 코드</label>
          <input type="text" value={storeCode} onChange={(e) => setStoreCode(e.target.value)} required
            className="w-full border rounded-lg px-4 py-3 min-h-[44px]" placeholder="STORE01" data-testid="setup-store-code" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">테이블 번호</label>
          <input type="number" value={tableNumber} onChange={(e) => setTableNumber(e.target.value)} required min="1"
            className="w-full border rounded-lg px-4 py-3 min-h-[44px]" placeholder="1" data-testid="setup-table-number" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">비밀번호</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required
            className="w-full border rounded-lg px-4 py-3 min-h-[44px]" placeholder="****" data-testid="setup-password" />
        </div>
        <Button type="submit" loading={loading} className="w-full" data-testid="setup-submit">설정 완료</Button>
      </form>
    </div>
  );
}
