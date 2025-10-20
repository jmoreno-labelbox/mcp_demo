import type { MockSession } from '@mcp-demo/types';

export const demoSession: MockSession = {
  name: 'Demo Session',
  description: 'A comprehensive demo showcasing all MCP features',
  events: [
    {
      delay: 0,
      event: {
        type: 'system_event',
        payload: {
          level: 'info',
          message: 'Session started',
          details: { version: '1.0.0' },
        },
      },
    },
    {
      delay: 500,
      event: {
        type: 'message',
        payload: {
          role: 'user',
          content: 'What\'s the weather like in San Francisco?',
        },
      },
    },
    {
      delay: 800,
      event: {
        type: 'message',
        payload: {
          role: 'assistant',
          content: 'I\'ll check the weather for you.',
        },
      },
    },
    {
      delay: 400,
      event: {
        type: 'tool_call',
        payload: {
          toolName: 'get_weather',
          callId: 'call_001',
          input: {
            location: 'San Francisco, CA',
            units: 'fahrenheit',
          },
          status: 'queued',
        },
      },
    },
    {
      delay: 300,
      event: {
        type: 'tool_call',
        payload: {
          toolName: 'get_weather',
          callId: 'call_001',
          input: {
            location: 'San Francisco, CA',
            units: 'fahrenheit',
          },
          status: 'running',
          progress: 0.3,
        },
      },
    },
    {
      delay: 500,
      event: {
        type: 'tool_call',
        payload: {
          toolName: 'get_weather',
          callId: 'call_001',
          input: {
            location: 'San Francisco, CA',
            units: 'fahrenheit',
          },
          status: 'streaming',
          progress: 0.7,
        },
      },
    },
    {
      delay: 600,
      event: {
        type: 'tool_call',
        payload: {
          toolName: 'get_weather',
          callId: 'call_001',
          input: {
            location: 'San Francisco, CA',
            units: 'fahrenheit',
          },
          status: 'succeeded',
          progress: 1,
        },
      },
    },
    {
      delay: 200,
      event: {
        type: 'tool_result',
        payload: {
          callId: 'call_001',
          toolName: 'get_weather',
          output: {
            location: 'San Francisco, CA',
            temperature: 62,
            conditions: 'Partly Cloudy',
            humidity: 65,
            wind_speed: 12,
          },
          executionTime: 1400,
        },
      },
    },
    {
      delay: 700,
      event: {
        type: 'message',
        payload: {
          role: 'assistant',
          content: 'The weather in San Francisco is currently 62°F and partly cloudy. The humidity is at 65% with winds at 12 mph.',
        },
      },
    },
    {
      delay: 2000,
      event: {
        type: 'message',
        payload: {
          role: 'user',
          content: 'Can you search for the best restaurants nearby and save the results to a file?',
        },
      },
    },
    {
      delay: 900,
      event: {
        type: 'message',
        payload: {
          role: 'assistant',
          content: 'I\'ll search for restaurants and save the results for you.',
        },
      },
    },
    {
      delay: 400,
      event: {
        type: 'tool_call',
        payload: {
          toolName: 'search',
          callId: 'call_002',
          input: {
            query: 'best restaurants in San Francisco',
            limit: 5,
          },
          status: 'queued',
        },
      },
    },
    {
      delay: 300,
      event: {
        type: 'tool_call',
        payload: {
          toolName: 'search',
          callId: 'call_002',
          input: {
            query: 'best restaurants in San Francisco',
            limit: 5,
          },
          status: 'running',
          progress: 0.5,
        },
      },
    },
    {
      delay: 800,
      event: {
        type: 'tool_call',
        payload: {
          toolName: 'search',
          callId: 'call_002',
          input: {
            query: 'best restaurants in San Francisco',
            limit: 5,
          },
          status: 'succeeded',
          progress: 1,
        },
      },
    },
    {
      delay: 200,
      event: {
        type: 'tool_result',
        payload: {
          callId: 'call_002',
          toolName: 'search',
          output: {
            results: [
              { name: 'State Bird Provisions', rating: 4.5, cuisine: 'American' },
              { name: 'Gary Danko', rating: 4.7, cuisine: 'French' },
              { name: 'House of Prime Rib', rating: 4.6, cuisine: 'Steakhouse' },
              { name: 'Tartine Bakery', rating: 4.4, cuisine: 'Bakery' },
              { name: 'Swan Oyster Depot', rating: 4.8, cuisine: 'Seafood' },
            ],
          },
          executionTime: 1100,
        },
      },
    },
    {
      delay: 500,
      event: {
        type: 'tool_call',
        payload: {
          toolName: 'write_file',
          callId: 'call_003',
          input: {
            path: 'sf_restaurants.json',
            content: JSON.stringify([
              { name: 'State Bird Provisions', rating: 4.5, cuisine: 'American' },
              { name: 'Gary Danko', rating: 4.7, cuisine: 'French' },
              { name: 'House of Prime Rib', rating: 4.6, cuisine: 'Steakhouse' },
              { name: 'Tartine Bakery', rating: 4.4, cuisine: 'Bakery' },
              { name: 'Swan Oyster Depot', rating: 4.8, cuisine: 'Seafood' },
            ], null, 2),
          },
          status: 'running',
        },
      },
    },
    {
      delay: 400,
      event: {
        type: 'tool_call',
        payload: {
          toolName: 'write_file',
          callId: 'call_003',
          input: {
            path: 'sf_restaurants.json',
            content: '...',
          },
          status: 'succeeded',
          progress: 1,
        },
      },
    },
    {
      delay: 200,
      event: {
        type: 'tool_result',
        payload: {
          callId: 'call_003',
          toolName: 'write_file',
          output: {
            path: 'sf_restaurants.json',
            bytesWritten: 456,
            success: true,
          },
          executionTime: 600,
        },
      },
    },
    {
      delay: 800,
      event: {
        type: 'message',
        payload: {
          role: 'assistant',
          content: 'I found 5 great restaurants in San Francisco and saved them to sf_restaurants.json. The top-rated one is Swan Oyster Depot with a 4.8 rating!',
        },
      },
    },
    {
      delay: 1000,
      event: {
        type: 'system_event',
        payload: {
          level: 'info',
          message: 'Session completed successfully',
          details: {
            duration: 8000,
            toolsCalled: 3,
            messageCount: 6,
          },
        },
      },
    },
  ],
};

export const weatherToolDemo: MockSession = {
  name: 'Weather Tool Demo',
  description: 'Simple weather query demonstration',
  events: [
    {
      delay: 0,
      event: {
        type: 'message',
        payload: {
          role: 'user',
          content: 'What\'s the weather in Tokyo?',
        },
      },
    },
    {
      delay: 600,
      event: {
        type: 'tool_call',
        payload: {
          toolName: 'get_weather',
          callId: 'call_w1',
          input: { location: 'Tokyo, Japan', units: 'celsius' },
          status: 'running',
        },
      },
    },
    {
      delay: 800,
      event: {
        type: 'tool_result',
        payload: {
          callId: 'call_w1',
          toolName: 'get_weather',
          output: {
            location: 'Tokyo, Japan',
            temperature: 18,
            conditions: 'Clear',
            humidity: 45,
          },
        },
      },
    },
    {
      delay: 500,
      event: {
        type: 'message',
        payload: {
          role: 'assistant',
          content: 'It\'s 18°C and clear in Tokyo with 45% humidity.',
        },
      },
    },
  ],
};

export const fileWriteDemo: MockSession = {
  name: 'File Write Demo',
  description: 'Demonstration of file writing capability',
  events: [
    {
      delay: 0,
      event: {
        type: 'message',
        payload: {
          role: 'user',
          content: 'Create a hello world program in Python',
        },
      },
    },
    {
      delay: 700,
      event: {
        type: 'message',
        payload: {
          role: 'assistant',
          content: 'I\'ll create a Python hello world program for you.',
        },
      },
    },
    {
      delay: 400,
      event: {
        type: 'tool_call',
        payload: {
          toolName: 'write_file',
          callId: 'call_f1',
          input: {
            path: 'hello.py',
            content: 'print("Hello, World!")\n',
          },
          status: 'running',
        },
      },
    },
    {
      delay: 300,
      event: {
        type: 'tool_result',
        payload: {
          callId: 'call_f1',
          toolName: 'write_file',
          output: {
            path: 'hello.py',
            bytesWritten: 24,
            success: true,
          },
        },
      },
    },
    {
      delay: 500,
      event: {
        type: 'message',
        payload: {
          role: 'assistant',
          content: 'Created hello.py with a simple hello world program!',
        },
      },
    },
  ],
};

