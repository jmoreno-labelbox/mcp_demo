console.log('🏪 app-store.ts is being loaded!');

import { create } from 'zustand';
import type { Event, ThemeConfig, ToolSchema, Session } from '@mcp-demo/types';
import { WebSocketClient, ConnectionStatus } from '../lib/websocket';

console.log('🏪 app-store.ts imports completed!');

interface AppState {
  // Connection
  connectionStatus: ConnectionStatus;
  wsClient: WebSocketClient | null;
  
  // Session
  session: Session | null;
  events: Event[];
  tools: ToolSchema[];
  
  // UI State
  selectedEvent: Event | null;
  theme: ThemeConfig;
  showInspector: boolean;
  playbackSpeed: number;
  
  // Actions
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
  setPlaybackSpeed: (speed: number) => void;
  controlPlayback: (action: 'play' | 'pause' | 'resume') => Promise<void>;
  clearEvents: () => void;
}

const API_BASE = '/api';
// Use the same hostname but always port 3002 for WebSocket
// Use Vite proxy for WebSocket connections in development
const WS_URL = import.meta.env.DEV 
  ? `ws://${window.location.host}/stream`  // Proxied through Vite
  : `ws://localhost:3002/stream`;           // Direct connection in production

console.log('🏪 Creating Zustand store...');

export const useAppStore = create<AppState>((set, get) => {
  console.log('🏪 Inside store creation function');
  return {
  // Initial state
  connectionStatus: 'disconnected',
  wsClient: null,
  session: null,
  events: [],
  tools: [],
  selectedEvent: null,
  showInspector: true,
  playbackSpeed: 1.0,
  theme: {
    mode: 'dark',
    preset: 'labelbox',
    fontFamily: 'IBM Plex Sans',
    fontSize: 1,
    density: 'comfortable',
  },

  // Initialize WebSocket connection
  initializeWebSocket: () => {
    const existingClient = get().wsClient;
    if (existingClient) {
      existingClient.disconnect();
    }

    const client = new WebSocketClient({
      url: WS_URL,
      onEvent: (event) => {
        get().addEvent(event);
      },
      onStatusChange: (status) => {
        set({ connectionStatus: status });
      },
      onError: (error) => {
        console.error('WebSocket error:', error);
      },
    });

    client.connect();
    set({ wsClient: client });
  },

  // Disconnect WebSocket
  disconnectWebSocket: () => {
    const client = get().wsClient;
    if (client) {
      client.disconnect();
      set({ wsClient: null, connectionStatus: 'disconnected' });
    }
  },

  // Start a new session
  startSession: async (mode = 'mock') => {
    console.log('🚀🚀🚀 START SESSION CALLED - MODE:', mode);
    console.error('🚀🚀🚀 START SESSION CALLED - MODE:', mode); // Use console.error to make it red/visible
    debugger; // This will pause execution
    try {
      // Initialize WebSocket if not already connected
      const existingClient = get().wsClient;
      console.log('📌 Existing client:', existingClient, 'status:', get().connectionStatus);
      
      if (!existingClient || get().connectionStatus === 'disconnected') {
        console.log('🔌 Initializing WebSocket...');
        get().initializeWebSocket();
        
        // Wait for WebSocket to actually connect
        let attempts = 0;
        while (get().connectionStatus !== 'connected' && attempts < 20) {
          await new Promise(resolve => setTimeout(resolve, 100));
          attempts++;
          console.log(`⏳ Waiting for connection, attempt ${attempts}, status: ${get().connectionStatus}`);
        }
        
        if (get().connectionStatus !== 'connected') {
          console.error('❌ WebSocket failed to connect after 20 attempts');
          throw new Error('WebSocket failed to connect');
        }
        console.log('✅ WebSocket connected!');
      }

      console.log('📡 Fetching /session/start...');
      const response = await fetch(`${API_BASE}/session/start`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode }),
      });

      if (!response.ok) {
        console.error('❌ Session start failed:', response.status);
        throw new Error('Failed to start session');
      }

      const data = await response.json();
      console.log('📋 Session data received:', data);
      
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

      // Subscribe to session events via WebSocket
      const client = get().wsClient;
      console.log('📡 Subscribing to session via client:', client ? 'exists' : 'null');
      if (client) {
        client.subscribe(data.sessionId);
      } else {
        console.error('❌ No WebSocket client available for subscription!');
      }

      // Wait a moment for subscription to register
      console.log('⏳ Waiting 100ms for subscription to register...');
      await new Promise(resolve => setTimeout(resolve, 100));

      // If mock mode, start playback
      if (mode === 'mock') {
        console.log('▶️  Starting mock playback...');
        await get().controlPlayback('play');
      }
      console.log('✅ startSession completed successfully');
    } catch (error) {
      console.error('Failed to start session:', error);
      throw error;
    }
  },

  // Stop current session
  stopSession: async () => {
    const session = get().session;
    if (!session) return;

    try {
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
    } catch (error) {
      console.error('Failed to stop session:', error);
      throw error;
    }
  },

  // Send a message
  sendMessage: async (content: string) => {
    const session = get().session;
    if (!session) return;

    try {
      await fetch(`${API_BASE}/session/${session.id}/message`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });
    } catch (error) {
      console.error('Failed to send message:', error);
      throw error;
    }
  },

  // Call a tool
  callTool: async (toolName: string, input: Record<string, any>) => {
    const session = get().session;
    if (!session) return;

    try {
      await fetch(`${API_BASE}/tools/call`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: session.id, toolName, input }),
      });
    } catch (error) {
      console.error('Failed to call tool:', error);
      throw error;
    }
  },

  // Add an event to the timeline
  addEvent: (event) => {
    console.log('📥 Received event:', event.type, event);
    set((state) => ({
      events: [...state.events, event],
    }));
  },

  // Select an event for inspection
  selectEvent: (event) => {
    set({ selectedEvent: event });
  },

  // Update theme
  setTheme: (themeUpdate) => {
    set((state) => ({
      theme: { ...state.theme, ...themeUpdate },
    }));
  },

  // Toggle inspector visibility
  toggleInspector: () => {
    set((state) => ({
      showInspector: !state.showInspector,
    }));
  },

  // Set playback speed
  setPlaybackSpeed: (speed) => {
    const session = get().session;
    if (!session) return;

    set({ playbackSpeed: speed });

    // Update server-side speed for mock sessions
    if (session.metadata?.mode === 'mock') {
      fetch(`${API_BASE}/session/${session.id}/control`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'speed', speed }),
      }).catch(console.error);
    }
  },

  // Control playback (mock mode)
  controlPlayback: async (action) => {
    const session = get().session;
    if (!session) return;

    try {
      await fetch(`${API_BASE}/session/${session.id}/control`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      });
    } catch (error) {
      console.error('Failed to control playback:', error);
      throw error;
    }
  },

  // Clear all events
  clearEvents: () => {
    set({ events: [], selectedEvent: null });
  },
};
});

console.log('🏪 Zustand store created!');

