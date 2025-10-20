# MCP Visualizer - Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         Browser                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │            React Frontend (Port 5173)                  │ │
│  │                                                        │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐           │ │
│  │  │ Timeline │  │Inspector │  │  Header  │           │ │
│  │  │   View   │  │   Pane   │  │ Controls │           │ │
│  │  └──────────┘  └──────────┘  └──────────┘           │ │
│  │                                                        │ │
│  │  ┌────────────────────────────────────────┐          │ │
│  │  │         Zustand Store                  │          │ │
│  │  │  - Events, Session, Theme, UI State   │          │ │
│  │  └────────────────────────────────────────┘          │ │
│  │                     │                                 │ │
│  └─────────────────────┼─────────────────────────────────┘ │
│                        │                                   │
│              ┌─────────┴─────────┐                        │
│              │                   │                        │
│         HTTP/REST            WebSocket                    │
│       (API Calls)          (Live Events)                  │
└──────────────┼───────────────────┼────────────────────────┘
               │                   │
               │                   │
┌──────────────┴───────────────────┴────────────────────────┐
│                Node.js Backend (Port 3001)                │
│                                                            │
│  ┌────────────────────────────────────────────────────┐  │
│  │              Express HTTP Server                   │  │
│  │                                                     │  │
│  │  /api/session/start  - Create session             │  │
│  │  /api/session/:id/stop  - End session             │  │
│  │  /api/session/:id/message  - Send message         │  │
│  │  /api/tools/call  - Invoke tool                   │  │
│  │  /api/tools  - List available tools               │  │
│  └─────────────────────┬──────────────────────────────┘  │
│                        │                                  │
│  ┌─────────────────────┴──────────────────────────────┐  │
│  │           Session Manager                          │  │
│  │  - Session lifecycle                               │  │
│  │  - Event distribution                              │  │
│  │  - Mock player control                             │  │
│  │  - Tool execution                                  │  │
│  └─────────────────────┬──────────────────────────────┘  │
│                        │                                  │
│  ┌─────────────────────┴──────────────────────────────┐  │
│  │         WebSocket Server (/stream)                 │  │
│  │  - Client connections                              │  │
│  │  - Session subscriptions                           │  │
│  │  - Event broadcasting                              │  │
│  │  - Heartbeat & reconnection                        │  │
│  └────────────────────────────────────────────────────┘  │
│                                                            │
└────────────────────────────────────────────────────────────┘
                        │
                        │ (Future Integration)
                        ▼
            ┌───────────────────────┐
            │   MCP Server          │
            │  (External Process)   │
            └───────────────────────┘
```

## Data Flow

### 1. Session Start (Mock Mode)

```
User clicks "Start Mock"
    │
    ▼
Frontend: POST /api/session/start { mode: "mock" }
    │
    ▼
Backend: SessionManager creates session
    │
    ├─ Creates MockSessionPlayer
    ├─ Returns sessionId and tools
    └─ Emits "session started" event
    │
    ▼
Frontend: WebSocket subscribes to sessionId
    │
    ▼
Backend: MockSessionPlayer starts playback
    │
    └─ Emits events with timing delays
        │
        ▼
Backend: WebSocket broadcasts events
    │
    ▼
Frontend: Receives events via WebSocket
    │
    ├─ Adds to Zustand store
    └─ Timeline renders with animations
```

### 2. Event Flow

```
Event Generated (Mock or Live)
    │
    ▼
SessionManager.emitEvent(sessionId, event)
    │
    ▼
Iterate through registered listeners
    │
    ▼
WebSocket sends to connected clients
    │
    ▼
JSON serialization over wire
    │
    ▼
Frontend WebSocketClient receives
    │
    ▼
Parse and validate message
    │
    ▼
Call onEvent callback
    │
    ▼
Zustand store.addEvent(event)
    │
    ▼
React re-renders Timeline
    │
    ▼
Framer Motion animates entry
```

### 3. User Interaction Flow

```
User clicks event in Timeline
    │
    ▼
onClick handler fires
    │
    ▼
store.selectEvent(event)
    │
    ▼
Zustand updates selectedEvent state
    │
    ▼
Inspector component re-renders
    │
    └─ Displays event details
```

## Component Hierarchy

```
App
├── Header
│   ├── Connection Status
│   ├── Session Controls
│   │   ├── Start Mock Button
│   │   ├── Connect Live Button
│   │   ├── Play/Pause Button
│   │   └── Stop Button
│   ├── Theme Selector
│   │   ├── Mode Toggle (Light/Dark)
│   │   ├── Preset Selector
│   │   ├── Font Selector
│   │   └── Size Slider
│   └── Inspector Toggle
│
├── Timeline
│   └── EventCard (for each event)
│       ├── MessageBubble
│       │   ├── Role Avatar
│       │   ├── Content
│       │   └── Timestamp
│       ├── ToolCallCard
│       │   ├── Tool Icon
│       │   ├── Status Indicator
│       │   ├── Input JSON
│       │   └── Progress Bar
│       ├── ToolResultCard
│       │   ├── Success/Error Icon
│       │   ├── Execution Time
│       │   └── Output (Collapsible)
│       └── SystemEventCard
│           ├── Level Icon
│           ├── Message
│           └── Details
│
└── Inspector (conditional)
    ├── Metadata Section
    │   ├── Event ID
    │   ├── Type
    │   ├── Timestamp
    │   └── Session ID
    ├── Type-Specific Details
    │   ├── MessageDetails
    │   ├── ToolCallDetails
    │   ├── ToolResultDetails
    │   └── SystemEventDetails
    └── Raw JSON Section
```

## State Management

### Zustand Store Structure

```typescript
{
  // Connection
  connectionStatus: 'connected' | 'disconnected' | ...,
  wsClient: WebSocketClient | null,
  
  // Session
  session: {
    id: string,
    startTime: number,
    status: 'active' | 'paused' | ...,
    metadata: { mode: 'mock' | 'live' }
  } | null,
  
  // Events
  events: Event[],  // Ordered array of all events
  selectedEvent: Event | null,  // Currently inspected
  
  // Tools
  tools: ToolSchema[],  // Available tools
  
  // UI
  theme: {
    mode: 'light' | 'dark',
    preset: string,
    fontFamily: string,
    fontSize: number,
    density: 'comfortable' | 'compact'
  },
  showInspector: boolean,
  playbackSpeed: number,
  
  // Actions
  initializeWebSocket: () => void,
  startSession: (mode) => Promise<void>,
  stopSession: () => Promise<void>,
  sendMessage: (content) => Promise<void>,
  callTool: (name, input) => Promise<void>,
  addEvent: (event) => void,
  selectEvent: (event) => void,
  setTheme: (theme) => void,
  // ... more actions
}
```

## Package Dependencies

```
apps/web
  ├── @mcp-demo/types  (shared types)
  ├── react
  ├── framer-motion
  ├── zustand
  ├── lucide-react
  └── date-fns

apps/server
  ├── @mcp-demo/types  (shared types)
  ├── @mcp-demo/mocks  (mock sessions)
  ├── @mcp-demo/mcp-client  (MCP protocol)
  ├── express
  ├── ws
  └── cors

packages/mocks
  └── @mcp-demo/types  (shared types)

packages/mcp-client
  └── @mcp-demo/types  (shared types)
```

## WebSocket Protocol

### Client → Server Messages

```json
// Subscribe to session
{
  "type": "control",
  "data": {
    "action": "subscribe",
    "sessionId": "session_123"
  }
}

// Unsubscribe
{
  "type": "control",
  "data": {
    "action": "unsubscribe"
  }
}

// Heartbeat response
{
  "type": "heartbeat",
  "data": { "ts": 1234567890 }
}
```

### Server → Client Messages

```json
// Event notification
{
  "type": "event",
  "data": {
    "id": "evt_123",
    "type": "message",
    "ts": 1234567890,
    "sessionId": "session_123",
    "payload": { /* Message | ToolCall | ToolResult | SystemEvent */ }
  }
}

// Control response
{
  "type": "control",
  "data": {
    "action": "subscribed",
    "sessionId": "session_123"
  }
}

// Error notification
{
  "type": "error",
  "data": {
    "message": "Error description"
  }
}

// Heartbeat request
{
  "type": "heartbeat",
  "data": { "ts": 1234567890 }
}
```

## Animation Strategy

### Timeline Entry Animation

```typescript
// Framer Motion variants
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ 
  duration: 0.3,
  delay: isLatest ? 0.1 : 0,  // Stagger latest
  ease: [0.4, 0, 0.2, 1]  // Cubic bezier
}}
```

### Theme Transition

CSS transitions handle theme changes:
```css
* {
  transition: background-color 0.2s, color 0.2s, border-color 0.2s;
}
```

### Hover Effects

```css
.card:hover {
  transform: scale(1.01);
  transition: transform 0.2s;
}
```

## Performance Optimizations

1. **React Memo**: Components memoized to prevent unnecessary re-renders
2. **Event Batching**: WebSocket events batched in animation frames
3. **Virtualization**: Ready for react-window if event lists grow large
4. **Code Splitting**: Vite automatically splits chunks
5. **CSS Variables**: Theme changes without re-rendering
6. **Auto-scroll Throttle**: Scroll detection throttled to 100ms
7. **WebSocket Pooling**: Single connection reused for all sessions

## Security Considerations

1. **CORS**: Restricted to configured origins
2. **Input Validation**: All API inputs validated
3. **WebSocket Origin Check**: Enforced in production
4. **No Auth**: Demo-level only (add JWT for production)
5. **Rate Limiting**: Should add for production
6. **XSS Protection**: React escapes all user content
7. **JSON Schema**: Tool inputs validated against schemas

## Deployment Strategy

### Development
```bash
pnpm dev  # Hot reload for both apps
```

### Production Build
```bash
pnpm build  # Builds all packages and apps
```

### Docker Deployment
```bash
docker build -t mcp-demo .
docker run -p 3001:3001 mcp-demo
```

### Static Hosting (Frontend)
- Build: `cd apps/web && pnpm build`
- Deploy `dist/` to Vercel/Netlify
- Set WebSocket URL via env variable

### Node Hosting (Backend)
- Deploy `apps/server` to Heroku/Railway/Fly.io
- Ensure WebSocket support
- Set CORS origins

---

**This architecture provides a solid foundation** for extending the demo with additional features or integrating with real MCP servers.

