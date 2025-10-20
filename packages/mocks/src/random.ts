import type { Event, MockEvent } from '@mcp-demo/types';

const tools = ['search', 'get_weather', 'write_file', 'read_file', 'execute_code'];
const locations = ['New York', 'London', 'Tokyo', 'Paris', 'Sydney'];
const queries = [
  'best coffee shops',
  'top tourist attractions',
  'latest tech news',
  'restaurant recommendations',
];

export function generateRandomEvent(sessionId: string, index: number): Event {
  const rand = Math.random();
  const ts = Date.now();

  if (rand < 0.3) {
    // Generate message event
    const role = Math.random() < 0.5 ? 'user' : 'assistant';
    return {
      id: `evt_${ts}_${index}`,
      type: 'message',
      ts,
      sessionId,
      payload: {
        role,
        content: role === 'user' 
          ? queries[Math.floor(Math.random() * queries.length)]
          : 'Let me help you with that.',
      },
    };
  } else if (rand < 0.6) {
    // Generate tool call event
    const tool = tools[Math.floor(Math.random() * tools.length)];
    const statuses = ['queued', 'running', 'succeeded', 'failed'] as const;
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    
    return {
      id: `evt_${ts}_${index}`,
      type: 'tool_call',
      ts,
      sessionId,
      payload: {
        toolName: tool,
        callId: `call_${index}`,
        input: tool === 'get_weather' 
          ? { location: locations[Math.floor(Math.random() * locations.length)] }
          : { query: queries[Math.floor(Math.random() * queries.length)] },
        status,
        progress: status === 'running' ? Math.random() : status === 'succeeded' ? 1 : 0,
      },
    };
  } else if (rand < 0.85) {
    // Generate tool result event
    const tool = tools[Math.floor(Math.random() * tools.length)];
    return {
      id: `evt_${ts}_${index}`,
      type: 'tool_result',
      ts,
      sessionId,
      payload: {
        callId: `call_${index - 1}`,
        toolName: tool,
        output: { status: 'success', data: 'Sample output' },
        executionTime: Math.floor(Math.random() * 2000) + 200,
      },
    };
  } else {
    // Generate system event
    const levels = ['info', 'warn', 'error'] as const;
    const level = levels[Math.floor(Math.random() * levels.length)];
    return {
      id: `evt_${ts}_${index}`,
      type: 'system_event',
      ts,
      sessionId,
      payload: {
        level,
        message: `System ${level} message`,
        details: { random: Math.random() },
      },
    };
  }
}

export function generateRandomMockEvent(minDelay: number = 200, maxDelay: number = 2000): MockEvent {
  const delay = Math.floor(Math.random() * (maxDelay - minDelay)) + minDelay;
  const event = generateRandomEvent('mock', Date.now());
  
  const { id, ts, sessionId, ...rest } = event;
  
  return {
    delay,
    event: rest,
  };
}

