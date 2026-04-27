export default function Loading({ message = "로딩중..." }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12" data-testid="loading-spinner">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mb-3" />
      <p className="text-gray-500">{message}</p>
    </div>
  );
}
