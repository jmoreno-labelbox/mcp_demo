// Core event types for MCP Visualizer

export type EventType = 'message' | 'tool_call' | 'tool_result' | 'system_event';

export type MessageRole = 'user' | 'assistant' | 'system' | 'agent';

export type ToolCallStatus = 'queued' | 'running' | 'streaming' | 'succeeded' | 'failed';

export type SystemEventLevel = 'info' | 'warn' | 'error';

// Rich content types
export interface CodeBlock {
  type: 'code';
  language: string;
  code: string;
}

export interface ImageContent {
  type: 'image';
  url: string;
  alt?: string;
}

export interface ChipContent {
  type: 'chip';
  label: string;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error';
}

export type RichContent = string | CodeBlock | ImageContent | ChipContent | Array<string | CodeBlock | ImageContent | ChipContent>;

// Message payload
export interface Message {
  role: MessageRole;
  name?: string;
  content: RichContent;
  avatar?: string;
}

// Tool call payload
export interface ToolCall {
  toolName: string;
  callId: string;
  input: Record<string, any>;
  status: ToolCallStatus;
  progress?: number; // 0..1
  startTime?: number;
  endTime?: number;
}

// Tool result payload
export interface ToolResult {
  callId: string;
  toolName: string;
  output: any;
  error?: string;
  executionTime?: number;
}

// System event payload
export interface SystemEvent {
  level: SystemEventLevel;
  message: string;
  details?: Record<string, any>;
}

// Core event envelope
export interface Event {
  id: string;
  type: EventType;
  ts: number; // epoch ms
  sessionId: string;
  payload: Message | ToolCall | ToolResult | SystemEvent;
}

// Tool schema definition
export interface ToolSchema {
  name: string;
  description: string;
  inputSchema: Record<string, any>; // JSON Schema
  examples?: Array<{
    input: Record<string, any>;
    output: any;
  }>;
}

// Session types
export interface Session {
  id: string;
  startTime: number;
  endTime?: number;
  status: 'active' | 'paused' | 'completed' | 'error';
  metadata?: Record<string, any>;
}

// API request/response types
export interface StartSessionRequest {
  metadata?: Record<string, any>;
}

export interface StartSessionResponse {
  sessionId: string;
  tools: ToolSchema[];
}

export interface SendMessageRequest {
  sessionId: string;
  content: string;
}

export interface CallToolRequest {
  sessionId: string;
  toolName: string;
  input: Record<string, any>;
}

// WebSocket message types
export type WSMessageType = 
  | 'event'
  | 'control'
  | 'heartbeat'
  | 'error';

export interface WSMessage {
  type: WSMessageType;
  data: any;
}

// Theme types
export interface Theme {
  name: string;
  colors: {
    bg: string;
    fg: string;
    accent: string;
    muted: string;
    border: string;
    error: string;
    warning: string;
    success: string;
    info: string;
  };
  radius: string;
  shadowStrength: number;
}

export interface ThemeConfig {
  mode: 'light' | 'dark' | 'system';
  preset: string;
  customTheme?: Theme;
  fontFamily: string;
  fontSize: number; // scale factor
  density: 'comfortable' | 'compact';
}

// Mock session types
export interface MockEvent {
  delay: number; // ms from previous event
  event: Omit<Event, 'id' | 'ts' | 'sessionId'>;
}

export interface MockSession {
  name: string;
  description: string;
  events: MockEvent[];
}

