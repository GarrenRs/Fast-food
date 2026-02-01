from __future__ import annotations

from .ws_hub import WebSocketHub

hub = WebSocketHub()


def get_hub() -> WebSocketHub:
    return hub
