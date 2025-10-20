import { create } from 'zustand';
import type { Event, ThemeConfig, ToolSchema, Session } from '@mcp-demo/types';
import { WebSocketClient, ConnectionStatus } from '../lib/websocket';

interface AppState {
  connectionStatus: ConnectionStatus;
  wsClient: WebSocketClient | null;
  session: Session | null;
  events: Event[];
  tools: ToolSchema[];
  selectedEvent: Event | null;
  theme: ThemeConfig;
  showInspector: boolean;
  playbackSpeed: number;
  
  initializeWebSocket: () => void;
  disconnectWebSocket: () => void;
  startSession: (mode: 'mock' | 'live') => Promise<void>;
  stopSession: () => Promise<void>;
  sendMessage: (content: string) => Promise<void>;
  callTool: (toolName: string, input: Record<string, any>) => Promise<void>;
  addEvent: (event: Event) => void;
  selectEvent: (event: Event | null) => void;
  setTheme: (theme: Partial<ThemeConfig>) => void;
  toggleInspector: () => void;
  controlPlayback: (action: 'play' | 'pause' | 'resume', speed?: number) => Promise<void>;
  clearEvents: () => void;
}

const API_BASE = '/api';
const WS_URL = `ws://${window.location.host}/stream`;

export const useAppStore = create<AppState>((set, get) => ({
  connectionStatus: 'disconnected',
  wsClient: null,
  session: null,
  events: [],
  tools: [],
  selectedEvent: null,
  theme: {
    mode: 'dark',
    preset: 'labelbox',
    fontFamily: 'IBM Plex Sans',
    fontSize: 1,
    density: 'comfortable',
  },
  showInspector: true,
  playbackSpeed: 1,

  initializeWebSocket: () => {
    console.log('🔌 SIMPLE: Initializing WebSocket');
    const client = new WebSocketClient({
      url: WS_URL,
      onStatusChange: (status) => {
        console.log('🔌 SIMPLE: Status changed to:', status);
        set({ connectionStatus: status });
      },
      onEvent: (event) => {
        console.log('📥 SIMPLE: Event received:', event.type);
        get().addEvent(event);
      },
      onError: (error) => {
        console.error('❌ SIMPLE: WebSocket error:', error);
      },
    });

    client.connect();
    set({ wsClient: client });
  },

  disconnectWebSocket: () => {
    const client = get().wsClient;
    if (client) {
      client.disconnect();
      set({ wsClient: null, connectionStatus: 'disconnected' });
    }
  },

  startSession: async (mode = 'mock') => {
    console.log('🚀 SIMPLE: startSession called');
    
    // Step 1: Initialize WebSocket
    get().initializeWebSocket();
    
    // Step 2: Wait for connection
    console.log('⏳ SIMPLE: Waiting for WebSocket connection...');
    for (let i = 0; i < 50; i++) {
      await new Promise(resolve => setTimeout(resolve, 100));
      if (get().connectionStatus === 'connected') {
        console.log('✅ SIMPLE: WebSocket connected!');
        break;
      }
    }
    
    if (get().connectionStatus !== 'connected') {
      console.error('❌ SIMPLE: WebSocket failed to connect');
      throw new Error('WebSocket failed to connect');
    }

    // Step 3: Create session
    console.log('📝 SIMPLE: Creating session...');
    const response = await fetch(`${API_BASE}/session/start`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode }),
    });

    if (!response.ok) {
      throw new Error('Failed to start session');
    }

    const data = await response.json();
    console.log('✅ SIMPLE: Session created:', data.sessionId);
    
    const session: Session = {
      id: data.sessionId,
      startTime: Date.now(),
      status: 'active',
      metadata: { mode },
    };

    set({ 
      session,
      tools: data.tools,
      events: [],
    });

    // Step 4: Subscribe
    const client = get().wsClient;
    if (client) {
      console.log('📡 SIMPLE: Subscribing to session...');
      client.subscribe(data.sessionId);
    } else {
      console.error('❌ SIMPLE: No WebSocket client!');
    }

    // Step 5: Wait a bit
    await new Promise(resolve => setTimeout(resolve, 200));

    // Step 6: Start playback
    if (mode === 'mock') {
      console.log('▶️  SIMPLE: Starting playback...');
      await fetch(`${API_BASE}/session/${data.sessionId}/control`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'play' }),
      });
    }
    
    console.log('✅ SIMPLE: startSession completed');
  },

  stopSession: async () => {
    const session = get().session;
    if (!session) return;

    await fetch(`${API_BASE}/session/${session.id}/stop`, {
      method: 'POST',
    });

    const client = get().wsClient;
    if (client) {
      client.unsubscribe();
    }

    set({ 
      session: { ...session, status: 'completed', endTime: Date.now() },
    });
  },

  sendMessage: async (content: string) => {
    const session = get().session;
    if (!session) return;

    await fetch(`${API_BASE}/session/${session.id}/message`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content }),
    });
  },

  callTool: async (toolName: string, input: Record<string, any>) => {
    const session = get().session;
    if (!session) return;

    await fetch(`${API_BASE}/tools/call`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId: session.id, toolName, input }),
    });
  },

  addEvent: (event) => {
    console.log('📥 SIMPLE: Adding event:', event.type);
    set((state) => ({
      events: [...state.events, event],
    }));
  },

  selectEvent: (event) => {
    set({ selectedEvent: event });
  },

  setTheme: (themeUpdate) => {
    set((state) => ({
      theme: { ...state.theme, ...themeUpdate },
    }));
  },

  toggleInspector: () => {
    set((state) => ({ showInspector: !state.showInspector }));
  },

  controlPlayback: async (action, speed) => {
    const session = get().session;
    if (!session) return;

    await fetch(`${API_BASE}/session/${session.id}/control`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, speed }),
    });

    if (action === 'speed' && speed) {
      set({ playbackSpeed: speed });
    }
  },

  clearEvents: () => {
    set({ events: [], selectedEvent: null });
  },
}));

