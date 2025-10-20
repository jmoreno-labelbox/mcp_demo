import type { Event, WSMessage } from '@mcp-demo/types';

export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected' | 'reconnecting' | 'error';

export interface WebSocketClientOptions {
  url: string;
  reconnectInterval?: number;
  maxReconnectAttempts?: number;
  onEvent?: (event: Event) => void;
  onStatusChange?: (status: ConnectionStatus) => void;
  onError?: (error: Error) => void;
}

export class WebSocketClient {
  private ws: WebSocket | null = null;
  private url: string;
  private reconnectInterval: number;
  private maxReconnectAttempts: number;
  private reconnectAttempts = 0;
  private reconnectTimer?: number;
  private status: ConnectionStatus = 'disconnected';
  private handlers: {
    onEvent?: (event: Event) => void;
    onStatusChange?: (status: ConnectionStatus) => void;
    onError?: (error: Error) => void;
  };

  constructor(options: WebSocketClientOptions) {
    this.url = options.url;
    this.reconnectInterval = options.reconnectInterval ?? 3000;
    this.maxReconnectAttempts = options.maxReconnectAttempts ?? 10;
    this.handlers = {
      onEvent: options.onEvent,
      onStatusChange: options.onStatusChange,
      onError: options.onError,
    };
  }

  connect(): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      return;
    }

    this.setStatus('connecting');

    try {
      this.ws = new WebSocket(this.url);

      this.ws.onopen = () => {
        console.log('WebSocket connected');
        this.reconnectAttempts = 0;
        this.setStatus('connected');
      };

      this.ws.onmessage = (event) => {
        try {
          const message: WSMessage = JSON.parse(event.data);
          this.handleMessage(message);
        } catch (error) {
          console.error('Failed to parse WebSocket message:', error);
        }
      };

      this.ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        this.setStatus('error');
        this.handlers.onError?.(new Error('WebSocket error'));
      };

      this.ws.onclose = () => {
        console.log('WebSocket closed');
        this.ws = null;
        
        if (this.status !== 'disconnected') {
          this.attemptReconnect();
        }
      };
    } catch (error) {
      console.error('Failed to create WebSocket:', error);
      this.setStatus('error');
      this.handlers.onError?.(error as Error);
    }
  }

  disconnect(): void {
    this.setStatus('disconnected');
    
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = undefined;
    }

    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  subscribe(sessionId: string): void {
    console.log('📡 Subscribing to session:', sessionId);
    this.send({
      type: 'control',
      data: { action: 'subscribe', sessionId },
    });
  }

  unsubscribe(): void {
    this.send({
      type: 'control',
      data: { action: 'unsubscribe' },
    });
  }

  private send(message: WSMessage): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message));
    } else {
      console.warn('WebSocket not open, message not sent:', message);
    }
  }

  private handleMessage(message: WSMessage): void {
    console.log('🔌 WebSocket message received:', message.type);
    switch (message.type) {
      case 'event':
        console.log('📨 Event data:', message.data);
        this.handlers.onEvent?.(message.data as Event);
        break;
      case 'control':
        console.log('⚙️ Control message:', message.data);
        break;
      case 'error':
        console.error('❌ Server error:', message.data);
        this.handlers.onError?.(new Error(message.data.message));
        break;
      case 'heartbeat':
        // Respond to heartbeat
        this.send({ type: 'heartbeat', data: { ts: Date.now() } });
        break;
    }
  }

  private attemptReconnect(): void {
    // Only reconnect if we were previously connected
    if (this.status === 'connecting') {
      // Never successfully connected, just mark as disconnected
      console.log('Initial connection failed, marking as disconnected');
      this.setStatus('disconnected');
      return;
    }

    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.error('Max reconnection attempts reached');
      this.setStatus('disconnected');
      this.handlers.onError?.(new Error('Max reconnection attempts reached'));
      return;
    }

    this.reconnectAttempts++;
    this.setStatus('reconnecting');

    const delay = Math.min(
      this.reconnectInterval * Math.pow(1.5, this.reconnectAttempts - 1),
      30000
    );

    console.log(`Reconnecting in ${delay}ms (attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts})`);

    this.reconnectTimer = window.setTimeout(() => {
      this.connect();
    }, delay);
  }

  private setStatus(status: ConnectionStatus): void {
    if (this.status !== status) {
      this.status = status;
      this.handlers.onStatusChange?.(status);
    }
  }

  getStatus(): ConnectionStatus {
    return this.status;
  }
}

