const statusConfig: Record<string, { label: string; color: string }> = {
  pending: { label: "대기중", color: "bg-yellow-100 text-yellow-800" },
  preparing: { label: "준비중", color: "bg-blue-100 text-blue-800" },
  completed: { label: "완료", color: "bg-green-100 text-green-800" },
};

export default function OrderStatusBadge({ status }: { status: string }) {
  const config = statusConfig[status] || { label: status, color: "bg-gray-100 text-gray-800" };
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.color}`} data-testid={`status-badge-${status}`}>
      {config.label}
    </span>
  );
}
