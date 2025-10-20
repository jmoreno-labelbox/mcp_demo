# WebSocket "Reconnecting" Issue - Fixed

## Problem

The frontend was hanging on "reconnecting" status when the app loaded, even though no session was active.

## Root Cause

1. **Eager Connection**: The WebSocket client was being initialized immediately when the app mounted (in `App.tsx`), before any session was started
2. **Infinite Reconnection Loop**: When the initial connection failed, it would go into "reconnecting" status and keep retrying
3. **Poor Status Logic**: The reconnection logic didn't distinguish between "never connected" vs "was connected and lost connection"

## Solution

### 1. Lazy WebSocket Initialization
**Changed**: WebSocket now only connects when starting a session, not on app mount

**Files Modified**:
- `apps/web/src/App.tsx` - Removed `initializeWebSocket()` from useEffect
- `apps/web/src/store/app-store.ts` - Added WebSocket initialization to `startSession()`

**Before**:
```typescript
useEffect(() => {
  initializeWebSocket(); // Connected immediately
  // ...
}, []);
```

**After**:
```typescript
startSession: async (mode = 'mock') => {
  // Initialize WebSocket only when starting session
  const existingClient = get().wsClient;
  if (!existingClient || get().connectionStatus === 'disconnected') {
    get().initializeWebSocket();
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  // ...
}
```

### 2. Improved Reconnection Logic
**Changed**: Don't show "reconnecting" if never successfully connected

**File Modified**: `apps/web/src/lib/websocket.ts`

**Before**:
```typescript
private attemptReconnect(): void {
  if (this.reconnectAttempts >= this.maxReconnectAttempts) {
    this.setStatus('error');
    return;
  }
  this.setStatus('reconnecting'); // Always showed reconnecting
  // ...
}
```

**After**:
```typescript
private attemptReconnect(): void {
  // Only reconnect if we were previously connected
  if (this.status === 'connecting') {
    // Never successfully connected, just mark as disconnected
    this.setStatus('disconnected');
    return;
  }
  // ... rest of reconnection logic
}
```

## Benefits

✅ **Cleaner UX**: App starts with "Disconnected" status instead of "Reconnecting"  
✅ **Resource Efficient**: No unnecessary WebSocket connection attempts on page load  
✅ **Logical Flow**: WebSocket connects when actually needed (session start)  
✅ **Better Status**: Clear distinction between initial failure and reconnection  

## Testing

1. **Load App**: Should show "Disconnected" status ✅
2. **Start Mock Session**: Should connect and show "Connected" ✅
3. **Lose Connection**: Should show "Reconnecting" and attempt to reconnect ✅
4. **Max Retries**: Should show "Disconnected" after max attempts ✅

## Related Files

- `apps/web/src/App.tsx` - App initialization
- `apps/web/src/store/app-store.ts` - State management & session logic
- `apps/web/src/lib/websocket.ts` - WebSocket client implementation
- `apps/web/src/components/Header.tsx` - Connection status display

---

**Fixed**: October 20, 2025  
**Issue**: Frontend hanging on "reconnecting" status  
**Status**: ✅ Resolved

