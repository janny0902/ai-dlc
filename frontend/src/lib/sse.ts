/**
 * SSE client for real-time order updates.
 */
export function createSSEConnection(
  storeId: number,
  token: string,
  onMessage: (data: Record<string, unknown>) => void,
  onError?: () => void,
): EventSource {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
  const url = `${baseUrl}/api/admin/stores/${storeId}/orders/stream`;

  const eventSource = new EventSource(url);

  eventSource.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      onMessage(data);
    } catch {
      // ignore parse errors
    }
  };

  eventSource.onerror = () => {
    if (onError) onError();
    // Auto-reconnect is handled by EventSource
  };

  return eventSource;
}
