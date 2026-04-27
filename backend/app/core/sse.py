"""Server-Sent Events manager for real-time order updates."""

import asyncio
import json
from collections import defaultdict
from typing import AsyncGenerator


class SSEManager:
    """Manages per-store SSE channels using asyncio.Queue."""

    def __init__(self):
        self._channels: dict[int, list[asyncio.Queue]] = defaultdict(list)

    async def subscribe(self, store_id: int) -> AsyncGenerator[str, None]:
        """Subscribe to a store's event channel. Yields SSE-formatted strings."""
        queue: asyncio.Queue = asyncio.Queue()
        self._channels[store_id].append(queue)
        try:
            while True:
                data = await queue.get()
                yield f"data: {json.dumps(data, default=str)}\n\n"
        except asyncio.CancelledError:
            pass
        finally:
            self._channels[store_id].remove(queue)
            if not self._channels[store_id]:
                del self._channels[store_id]

    async def publish(self, store_id: int, event_type: str, data: dict) -> None:
        """Publish an event to all subscribers of a store channel."""
        event = {"event": event_type, **data}
        for queue in self._channels.get(store_id, []):
            await queue.put(event)


# Singleton instance
sse_manager = SSEManager()
