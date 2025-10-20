import { Router } from 'express';
import { sessionManager } from '../session-manager.js';

export const sessionRouter = Router();

// Start a new session
sessionRouter.post('/start', (req, res) => {
  try {
    const { mode = 'mock', metadata } = req.body;
    console.log(`📝 POST /session/start - mode: ${mode}`);
    const { session, tools } = sessionManager.createSession(mode, metadata);
    console.log(`✅ Session created: ${session.id}`);
    
    res.json({
      sessionId: session.id,
      tools,
      status: 'success',
    });
  } catch (error) {
    console.error('Failed to start session:', error);
    res.status(500).json({
      error: 'Failed to start session',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// Stop a session
sessionRouter.post('/:sessionId/stop', (req, res) => {
  try {
    const { sessionId } = req.params;
    sessionManager.stopSession(sessionId);
    
    res.json({
      sessionId,
      status: 'stopped',
    });
  } catch (error) {
    console.error('Failed to stop session:', error);
    res.status(500).json({
      error: 'Failed to stop session',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// Get session details
sessionRouter.get('/:sessionId', (req, res) => {
  try {
    const { sessionId } = req.params;
    const session = sessionManager.getSession(sessionId);
    
    if (!session) {
      res.status(404).json({
        error: 'Session not found',
      });
      return;
    }
    
    res.json(session);
  } catch (error) {
    console.error('Failed to get session:', error);
    res.status(500).json({
      error: 'Failed to get session',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// Send a message
sessionRouter.post('/:sessionId/message', (req, res) => {
  try {
    const { sessionId } = req.params;
    const { content } = req.body;
    
    if (!content) {
      res.status(400).json({
        error: 'Content is required',
      });
      return;
    }
    
    sessionManager.sendMessage(sessionId, content);
    
    res.json({
      status: 'sent',
    });
  } catch (error) {
    console.error('Failed to send message:', error);
    res.status(500).json({
      error: 'Failed to send message',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// Control mock session playback
sessionRouter.post('/:sessionId/control', (req, res) => {
  try {
    const { sessionId } = req.params;
    const { action, speed } = req.body;
    console.log(`🎮 POST /session/${sessionId}/control - action: ${action}`);
    
    switch (action) {
      case 'play':
        sessionManager.startMockSession(sessionId);
        break;
      case 'pause':
        sessionManager.pauseMockSession(sessionId);
        break;
      case 'resume':
        sessionManager.resumeMockSession(sessionId);
        break;
      case 'speed':
        if (typeof speed === 'number') {
          sessionManager.setMockSpeed(sessionId, speed);
        }
        break;
      default:
        res.status(400).json({
          error: 'Invalid action',
        });
        return;
    }
    
    console.log(`✅ Control action ${action} completed`);
    res.json({
      status: 'success',
      action,
    });
  } catch (error) {
    console.error('Failed to control session:', error);
    res.status(500).json({
      error: 'Failed to control session',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

