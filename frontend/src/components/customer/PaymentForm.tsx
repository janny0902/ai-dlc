"use client";

import Button from "@/components/common/Button";

interface Props {
  loading: boolean;
  onPay: () => void;
}

export default function PaymentForm({ loading, onPay }: Props) {
  return (
    <div className="card" data-testid="payment-form">
      <h3 className="font-bold mb-3">결제 수단</h3>
      <div className="flex items-center gap-3 p-3 border-2 border-primary rounded-lg bg-blue-50 mb-4">
        <span className="text-2xl">💳</span>
        <span className="font-medium">카드 결제</span>
      </div>
      <Button onClick={onPay} loading={loading} className="w-full text-lg" data-testid="payment-submit">
        결제하기
      </Button>
    </div>
  );
}
