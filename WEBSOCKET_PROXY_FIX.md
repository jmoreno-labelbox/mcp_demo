# WebSocket Proxy Fix

## Problem
The WebSocket connection was failing silently because:

1. **Missing Vite Proxy Configuration**: The Vite dev server was only configured to proxy HTTP requests to `/api`, but NOT WebSocket connections to `/stream`
2. **Direct Connection Attempts**: The frontend was trying to connect directly to `ws://localhost:3002/stream`, which was being blocked
3. **Multiple Backend Servers**: Several duplicate backend processes were running, causing port conflicts

## Solution

### 1. Added WebSocket Proxy to Vite Config

**File**: `apps/web/vite.config.ts`

```typescript
server: {
  port: 5173,
  proxy: {
    '/api': {
      target: 'http://localhost:3002',
      changeOrigin: true,
    },
    '/stream': {
      target: 'ws://localhost:3002',
      ws: true,  // Enable WebSocket proxying
      changeOrigin: true,
    },
  },
}
```

### 2. Updated WebSocket Client URL

**File**: `apps/web/src/store/app-store.ts`

```typescript
// Use Vite proxy for WebSocket connections in development
const WS_URL = import.meta.env.DEV 
  ? `ws://${window.location.host}/stream`  // Proxied through Vite
  : `ws://localhost:3002/stream`;           // Direct connection in production
```

This ensures:
- In development: `ws://localhost:5173/stream` → Vite proxy → `ws://localhost:3002/stream`
- In production: Direct connection to backend

### 3. Cleaned Up Server Processes

Killed duplicate backend server processes that were causing `EADDRINUSE` errors.

## Why This Matters

**Vite Dev Server** runs on a different port (5173) than the backend (3002). Browsers enforce same-origin policy for WebSocket connections, so:

- ✅ **With Proxy**: Browser connects to `ws://localhost:5173/stream`, Vite forwards to backend
- ❌ **Without Proxy**: Browser tries to connect to `ws://localhost:3002/stream`, which may fail due to CORS or connection issues

## Verification

Test the connection:
```
http://localhost:5173/ws-minimal.html
```

You should see:
```
✅ CONNECTED!
readyState: 1
📨 Message: {"type":"control","data":{"action":"connected"}}
```

Backend logs should show:
```
✅ Client connected: client_xxxxx from ::ffff:127.0.0.1
```

## Files Modified

1. `apps/web/vite.config.ts` - Added WebSocket proxy
2. `apps/web/src/store/app-store.ts` - Updated WS_URL to use proxy
3. `apps/web/public/ws-minimal.html` - Test page (can be removed)
4. `apps/web/public/test.html` - Test page (can be removed)

## Production Deployment

In production, you have two options:

1. **Separate Ports**: Frontend static files served on one port, backend WebSocket on another (current config)
2. **Same Server**: Serve both frontend and WebSocket from the same Express server

The current `WS_URL` configuration handles both cases automatically.

