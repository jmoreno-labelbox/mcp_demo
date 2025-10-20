import type { Event, Session, ToolSchema } from '@mcp-demo/types';
import { MockSessionPlayer, demoSession } from '@mcp-demo/mocks';

type EventListener = (event: Event) => void;

interface SessionData {
  session: Session;
  listeners: Map<string, EventListener>;
  player?: MockSessionPlayer;
}

class SessionManager {
  private sessions = new Map<string, SessionData>();
  private tools: ToolSchema[] = [
    {
      name: 'get_weather',
      description: 'Get weather information for a location',
      inputSchema: {
        type: 'object',
        properties: {
          location: { type: 'string', description: 'City name or coordinates' },
          units: { type: 'string', enum: ['celsius', 'fahrenheit'], default: 'celsius' },
        },
        required: ['location'],
      },
    },
    {
      name: 'search',
      description: 'Search for information',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Search query' },
          limit: { type: 'number', description: 'Max results', default: 10 },
        },
        required: ['query'],
      },
    },
    {
      name: 'write_file',
      description: 'Write content to a file',
      inputSchema: {
        type: 'object',
        properties: {
          path: { type: 'string', description: 'File path' },
          content: { type: 'string', description: 'File content' },
        },
        required: ['path', 'content'],
      },
    },
  ];

  createSession(mode: 'mock' | 'live' = 'mock', metadata?: Record<string, any>): { session: Session; tools: ToolSchema[] } {
    const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const session: Session = {
      id: sessionId,
      startTime: Date.now(),
      status: 'active',
      metadata: { mode, ...metadata },
    };

    const sessionData: SessionData = {
      session,
      listeners: new Map(),
    };

    // If mock mode, create a player
    if (mode === 'mock') {
      const player = new MockSessionPlayer(demoSession, sessionId);
      sessionData.player = player;

      // Connect player to event system
      player.onEvent((event) => {
        this.emitEvent(sessionId, event);
      });
    }

    this.sessions.set(sessionId, sessionData);
    
    // Emit session start event
    this.emitEvent(sessionId, {
      id: `evt_${Date.now()}`,
      type: 'system_event',
      ts: Date.now(),
      sessionId,
      payload: {
        level: 'info',
        message: 'Session started',
        details: { mode, sessionId },
      },
    });

    return { session, tools: this.tools };
  }

  getSession(sessionId: string): Session | undefined {
    return this.sessions.get(sessionId)?.session;
  }

  stopSession(sessionId: string): void {
    const sessionData = this.sessions.get(sessionId);
    if (!sessionData) return;

    if (sessionData.player) {
      sessionData.player.stop();
    }

    sessionData.session.status = 'completed';
    sessionData.session.endTime = Date.now();

    this.emitEvent(sessionId, {
      id: `evt_${Date.now()}`,
      type: 'system_event',
      ts: Date.now(),
      sessionId,
      payload: {
        level: 'info',
        message: 'Session stopped',
        details: { 
          sessionId,
          duration: sessionData.session.endTime - sessionData.session.startTime,
        },
      },
    });
  }

  startMockSession(sessionId: string): void {
    console.log(`🎬 startMockSession called for ${sessionId}`);
    const sessionData = this.sessions.get(sessionId);
    if (!sessionData) {
      console.error(`❌ No session data found for ${sessionId}`);
      return;
    }
    if (!sessionData.player) {
      console.error(`❌ No player found for ${sessionId}`);
      return;
    }
    
    console.log(`▶️  Starting player for ${sessionId}, listeners: ${sessionData.listeners.size}`);
    sessionData.player.start();
    console.log(`✅ Player started for ${sessionId}`);
  }

  pauseMockSession(sessionId: string): void {
    const sessionData = this.sessions.get(sessionId);
    if (!sessionData?.player) return;

    sessionData.player.pause();
  }

  resumeMockSession(sessionId: string): void {
    const sessionData = this.sessions.get(sessionId);
    if (!sessionData?.player) return;

    sessionData.player.resume();
  }

  setMockSpeed(sessionId: string, speed: number): void {
    const sessionData = this.sessions.get(sessionId);
    if (!sessionData?.player) return;

    sessionData.player.setSpeed(speed);
  }

  addEventListener(sessionId: string, listenerId: string, callback: EventListener): void {
    console.log(`🎧 addEventListener for session ${sessionId}, listener ${listenerId}`);
    const sessionData = this.sessions.get(sessionId);
    if (!sessionData) {
      console.error(`❌ Cannot add listener: session ${sessionId} not found`);
      return;
    }

    sessionData.listeners.set(listenerId, callback);
    console.log(`✅ Listener ${listenerId} added. Total listeners: ${sessionData.listeners.size}`);
  }

  removeEventListener(sessionId: string, listenerId: string): void {
    const sessionData = this.sessions.get(sessionId);
    if (!sessionData) return;

    sessionData.listeners.delete(listenerId);
  }

  emitEvent(sessionId: string, event: Event): void {
    console.log(`📡 emitEvent for ${sessionId}, type: ${event.type}, listeners: ${this.sessions.get(sessionId)?.listeners.size || 0}`);
    const sessionData = this.sessions.get(sessionId);
    if (!sessionData) {
      console.error(`❌ No session data for ${sessionId} when emitting event`);
      return;
    }

    if (sessionData.listeners.size === 0) {
      console.warn(`⚠️  No listeners registered for session ${sessionId}`);
    }

    sessionData.listeners.forEach((callback, listenerId) => {
      console.log(`📤 Calling listener ${listenerId} for event ${event.type}`);
      callback(event);
    });
  }

  sendMessage(sessionId: string, content: string): void {
    const event: Event = {
      id: `evt_${Date.now()}`,
      type: 'message',
      ts: Date.now(),
      sessionId,
      payload: {
        role: 'user',
        content,
      },
    };

    this.emitEvent(sessionId, event);
  }

  callTool(sessionId: string, toolName: string, input: Record<string, any>): void {
    const callId = `call_${Date.now()}`;
    
    // Emit tool call event
    this.emitEvent(sessionId, {
      id: `evt_${Date.now()}`,
      type: 'tool_call',
      ts: Date.now(),
      sessionId,
      payload: {
        toolName,
        callId,
        input,
        status: 'queued',
      },
    });

    // Simulate tool execution
    setTimeout(() => {
      this.emitEvent(sessionId, {
        id: `evt_${Date.now()}`,
        type: 'tool_call',
        ts: Date.now(),
        sessionId,
        payload: {
          toolName,
          callId,
          input,
          status: 'running',
          progress: 0.5,
        },
      });
    }, 300);

    setTimeout(() => {
      this.emitEvent(sessionId, {
        id: `evt_${Date.now()}`,
        type: 'tool_call',
        ts: Date.now(),
        sessionId,
        payload: {
          toolName,
          callId,
          input,
          status: 'succeeded',
          progress: 1,
        },
      });

      // Emit tool result
      this.emitEvent(sessionId, {
        id: `evt_${Date.now()}`,
        type: 'tool_result',
        ts: Date.now(),
        sessionId,
        payload: {
          callId,
          toolName,
          output: { message: 'Tool executed successfully', input },
          executionTime: 800,
        },
      });
    }, 800);
  }

  getTools(): ToolSchema[] {
    return this.tools;
  }
}

export const sessionManager = new SessionManager();

