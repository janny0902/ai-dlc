"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { setAdminAuth } from "@/store/slices/authSlice";
import { adminLogin } from "@/lib/api/authApi";
import Button from "@/components/common/Button";
import ErrorMessage from "@/components/common/ErrorMessage";
import jwt from "jsonwebtoken" assert { type: "json" };

export default function AdminLoginPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const [storeCode, setStoreCode] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await adminLogin(storeCode, username, password);
      const token = res.data.access_token;
      // Decode token to get store_id (without verification on client)
      const parts = token.split(".");
      const payload = JSON.parse(atob(parts[1]));
      dispatch(setAdminAuth({ token, storeId: payload.store_id }));
      router.push("/admin/dashboard");
    } catch {
      setError("로그인에 실패했습니다. 정보를 확인해 주세요.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="card max-w-sm w-full mx-4">
        <h1 className="text-2xl font-bold text-center mb-6">관리자 로그인</h1>
        {error && <ErrorMessage message={error} />}
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">매장 코드</label>
            <input type="text" value={storeCode} onChange={(e) => setStoreCode(e.target.value)} required
              className="w-full border rounded-lg px-4 py-3" placeholder="STORE01" data-testid="admin-store-code" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">사용자명</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required
              className="w-full border rounded-lg px-4 py-3" placeholder="admin" data-testid="admin-username" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">비밀번호</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required
              className="w-full border rounded-lg px-4 py-3" data-testid="admin-password" />
          </div>
          <Button type="submit" loading={loading} className="w-full" data-testid="admin-login-submit">로그인</Button>
        </form>
      </div>
    </div>
  );
}
