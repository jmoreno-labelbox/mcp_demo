import { WebSocketServer, WebSocket } from 'ws';
import type { Event, WSMessage } from '@mcp-demo/types';
import { sessionManager } from './session-manager.js';

interface ClientConnection {
  ws: WebSocket;
  sessionId?: string;
  isAlive: boolean;
}

const clients = new Map<string, ClientConnection>();

export function setupWebSocket(wss: WebSocketServer): void {
  console.log('🔌 WebSocket server ready for connections on /stream');
  
  wss.on('connection', (ws: WebSocket, req) => {
    const clientId = `client_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const client: ClientConnection = { ws, isAlive: true };
    
    clients.set(clientId, client);
    console.log(`✅ Client connected: ${clientId} from ${req.socket.remoteAddress}`);

    // Send welcome message
    sendMessage(ws, {
      type: 'control',
      data: { action: 'connected', clientId },
    });

    // Handle incoming messages
    ws.on('message', (data: Buffer) => {
      try {
        const message: WSMessage = JSON.parse(data.toString());
        handleClientMessage(clientId, message);
      } catch (error) {
        console.error('Failed to parse message:', error);
        sendMessage(ws, {
          type: 'error',
          data: { message: 'Invalid message format' },
        });
      }
    });

    // Handle pong responses for heartbeat
    ws.on('pong', () => {
      client.isAlive = true;
    });

    // Handle disconnection
    ws.on('close', () => {
      console.log(`Client disconnected: ${clientId}`);
      if (client.sessionId) {
        sessionManager.removeEventListener(client.sessionId, clientId);
      }
      clients.delete(clientId);
    });

    ws.on('error', (error) => {
      console.error(`WebSocket error for ${clientId}:`, error);
    });
  });

  // Heartbeat interval
  const heartbeat = setInterval(() => {
    clients.forEach((client, clientId) => {
      if (!client.isAlive) {
        console.log(`Terminating inactive client: ${clientId}`);
        client.ws.terminate();
        clients.delete(clientId);
        return;
      }

      client.isAlive = false;
      client.ws.ping();
    });
  }, 30000);

  wss.on('close', () => {
    clearInterval(heartbeat);
  });
}

function handleClientMessage(clientId: string, message: WSMessage): void {
  const client = clients.get(clientId);
  if (!client) return;

  switch (message.type) {
    case 'control':
      handleControlMessage(clientId, client, message.data);
      break;
    case 'heartbeat':
      sendMessage(client.ws, { type: 'heartbeat', data: { ts: Date.now() } });
      break;
    default:
      console.warn(`Unknown message type: ${message.type}`);
  }
}

function handleControlMessage(clientId: string, client: ClientConnection, data: any): void {
  console.log(`📋 Control message from ${clientId}:`, data);
  
  if (data.action === 'subscribe' && data.sessionId) {
    client.sessionId = data.sessionId;
    
    console.log(`📡 Subscribing client ${clientId} to session ${data.sessionId}`);
    
    // Register listener for this session
    sessionManager.addEventListener(data.sessionId, clientId, (event: Event) => {
      console.log(`📤 Sending event to ${clientId}:`, event.type);
      sendMessage(client.ws, {
        type: 'event',
        data: event,
      });
    });

    sendMessage(client.ws, {
      type: 'control',
      data: { action: 'subscribed', sessionId: data.sessionId },
    });
    console.log(`✅ Client ${clientId} subscribed to ${data.sessionId}`);
  } else if (data.action === 'unsubscribe' && client.sessionId) {
    sessionManager.removeEventListener(client.sessionId, clientId);
    client.sessionId = undefined;
    
    sendMessage(client.ws, {
      type: 'control',
      data: { action: 'unsubscribed' },
    });
  }
}

function sendMessage(ws: WebSocket, message: WSMessage): void {
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(message));
  }
}

export function broadcastEvent(sessionId: string, event: Event): void {
  sessionManager.emitEvent(sessionId, event);
}

