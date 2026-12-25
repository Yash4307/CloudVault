import time
from collections import OrderedDict, deque
from threading import Lock

from fastapi import HTTPException
from starlette.responses import JSONResponse


class UploadBodyLimit:
    def __init__(self, app, maximum):
        self.app, self.maximum = app, maximum

    async def __call__(self, scope, receive, send):
        if scope["type"] != "http" or scope["path"].rstrip("/") != "/files/upload":
            return await self.app(scope, receive, send)
        maximum = self.maximum
        remaining = maximum
        detail = "Upload exceeds the 50 MB file limit"
        length = dict(scope["headers"]).get(b"content-length", b"")
        if length.isdigit() and int(length) > maximum:
            return await JSONResponse({"detail": detail}, 413)(scope, receive, send)

        async def bounded_receive():
            nonlocal remaining
            message = await receive()
            remaining -= len(message.get("body", b""))
            if remaining < 0:
                raise HTTPException(413, detail)
            return message

        await self.app(scope, bounded_receive, send)


# Per-process sliding windows, suitable for the single-worker demo deployment.
_windows = OrderedDict()
_lock = Lock()


def throttle(key, maximum, seconds=60):
    now = time.monotonic()
    with _lock:
        window = _windows.setdefault(key, deque())
        _windows.move_to_end(key)
        while window and window[0] <= now - seconds:
            window.popleft()
        if len(window) >= maximum:
            raise HTTPException(429, "Too many requests. Please try again later.",
                                headers={"Retry-After": str(seconds)})
        window.append(now)
        if len(_windows) > 10000:
            _windows.popitem(last=False)
