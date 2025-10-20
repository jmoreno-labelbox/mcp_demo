import { Router } from 'express';
import { sessionManager } from '../session-manager.js';

export const toolRouter = Router();

// Get all available tools
toolRouter.get('/', (req, res) => {
  try {
    const tools = sessionManager.getTools();
    res.json({ tools });
  } catch (error) {
    console.error('Failed to get tools:', error);
    res.status(500).json({
      error: 'Failed to get tools',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// Call a tool
toolRouter.post('/call', (req, res) => {
  try {
    const { sessionId, toolName, input } = req.body;
    
    if (!sessionId || !toolName || !input) {
      res.status(400).json({
        error: 'sessionId, toolName, and input are required',
      });
      return;
    }
    
    sessionManager.callTool(sessionId, toolName, input);
    
    res.json({
      status: 'queued',
      toolName,
    });
  } catch (error) {
    console.error('Failed to call tool:', error);
    res.status(500).json({
      error: 'Failed to call tool',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

