import { useState } from 'react';
import { useAppStore } from '../store/app-store';
import { 
  Play, 
  Pause, 
  Square, 
  Palette, 
  PanelRightClose, 
  PanelRightOpen,
  Wifi,
  WifiOff,
  Loader2,
} from 'lucide-react';
import { cn } from '../lib/utils';
import { ThemeSelector } from './ThemeSelector';

export function Header() {
  const session = useAppStore((state) => state.session);
  const connectionStatus = useAppStore((state) => state.connectionStatus);
  const showInspector = useAppStore((state) => state.showInspector);
  const toggleInspector = useAppStore((state) => state.toggleInspector);
  const startSession = useAppStore((state) => state.startSession);
  const stopSession = useAppStore((state) => state.stopSession);
  const controlPlayback = useAppStore((state) => state.controlPlayback);
  const clearEvents = useAppStore((state) => state.clearEvents);
  const theme = useAppStore((state) => state.theme);
  
  const [isStarting, setIsStarting] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showThemeSelector, setShowThemeSelector] = useState(false);
  
  // Determine which logo to use based on theme
  const logoSrc = theme.mode === 'dark' ? '/labelbox-logo-dark.svg' : '/labelbox-logo-light.svg';

  const handleStart = async (mode: 'mock' | 'live') => {
    console.log('🎬 handleStart called with mode:', mode);
    setIsStarting(true);
    console.log('🔄 isStarting set to true');
    try {
      console.log('📞 Calling startSession...');
      await startSession(mode);
      console.log('✅ startSession completed');
      setIsPlaying(true);
    } catch (error) {
      console.error('❌ handleStart error:', error);
    } finally {
      setIsStarting(false);
      console.log('🔄 isStarting set to false');
    }
  };

  const handleStop = async () => {
    try {
      await stopSession();
      setIsPlaying(false);
    } catch (error) {
      console.error('Failed to stop session:', error);
    }
  };

  const handlePlayPause = async () => {
    try {
      if (isPlaying) {
        await controlPlayback('pause');
        setIsPlaying(false);
      } else {
        await controlPlayback('resume');
        setIsPlaying(true);
      }
    } catch (error) {
      console.error('Failed to control playback:', error);
    }
  };

  const handleReset = () => {
    clearEvents();
    if (session) {
      handleStop();
    }
  };

  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <img 
              src={logoSrc}
              alt="Labelbox" 
              className="h-7 w-auto"
            />
            <span className="text-xs text-muted-foreground font-medium px-2 py-1 bg-muted/50 rounded">
              MCP Visualizer
            </span>
          </div>

          {/* Connection Status */}
          <div className="flex items-center gap-2">
            {connectionStatus === 'connected' ? (
              <>
                <Wifi className="w-4 h-4 text-green-500" />
                <span className="text-xs text-green-500">Connected</span>
              </>
            ) : connectionStatus === 'connecting' || connectionStatus === 'reconnecting' ? (
              <>
                <Loader2 className="w-4 h-4 text-yellow-500 animate-spin" />
                <span className="text-xs text-yellow-500">
                  {connectionStatus === 'reconnecting' ? 'Reconnecting...' : 'Connecting...'}
                </span>
              </>
            ) : (
              <>
                <WifiOff className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Disconnected</span>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Session Controls */}
          {!session ? (
            <>
              <button
                onClick={() => handleStart('mock')}
                disabled={isStarting}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                  'bg-primary text-primary-foreground hover:bg-primary/90',
                  'disabled:opacity-50 disabled:cursor-not-allowed',
                  'flex items-center gap-2'
                )}
              >
                {isStarting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
                Start Mock
              </button>
              <button
                onClick={() => handleStart('live')}
                disabled={isStarting}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                  'bg-secondary text-secondary-foreground hover:bg-secondary/90',
                  'disabled:opacity-50 disabled:cursor-not-allowed',
                  'flex items-center gap-2'
                )}
              >
                {isStarting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
                Connect Live
              </button>
            </>
          ) : (
            <>
              {session.metadata?.mode === 'mock' && (
                <button
                  onClick={handlePlayPause}
                  className="p-2 rounded-lg hover:bg-muted transition-colors"
                  title={isPlaying ? 'Pause' : 'Resume'}
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4" />
                  )}
                </button>
              )}
              <button
                onClick={handleStop}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
                title="Stop Session"
              >
                <Square className="w-4 h-4" />
              </button>
              <button
                onClick={handleReset}
                className="px-3 py-2 rounded-lg text-sm hover:bg-muted transition-colors"
              >
                Reset
              </button>
            </>
          )}

          <div className="w-px h-6 bg-border mx-2" />

          {/* Theme Selector */}
          <button
            onClick={() => setShowThemeSelector(!showThemeSelector)}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
            title="Theme Settings"
          >
            <Palette className="w-4 h-4" />
          </button>

          {/* Inspector Toggle */}
          <button
            onClick={toggleInspector}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
            title={showInspector ? 'Hide Inspector' : 'Show Inspector'}
          >
            {showInspector ? (
              <PanelRightClose className="w-4 h-4" />
            ) : (
              <PanelRightOpen className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {showThemeSelector && (
        <ThemeSelector onClose={() => setShowThemeSelector(false)} />
      )}
    </header>
  );
}

