import { useEffect } from 'react';
import { useAppStore } from './store/app-store';
import { Header } from './components/Header';
import { Timeline } from './components/Timeline';
import { Inspector } from './components/Inspector';

function App() {
  console.log('🎯 App component mounted');
  const disconnectWebSocket = useAppStore((state) => state.disconnectWebSocket);
  const showInspector = useAppStore((state) => state.showInspector);
  const theme = useAppStore((state) => state.theme);

  useEffect(() => {
    console.log('🎨 App useEffect running, theme:', theme);
    // Apply theme on mount (but don't connect WebSocket until session starts)
    if (theme.mode === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Apply theme preset class
    if (theme.preset !== 'default') {
      document.documentElement.classList.add(`theme-${theme.preset}`);
    }

    // Apply font family
    if (theme.fontFamily) {
      document.documentElement.style.fontFamily = theme.fontFamily;
    }

    // Cleanup on unmount
    return () => {
      disconnectWebSocket();
    };
  }, []);

  return (
    <div className="h-screen flex flex-col bg-background text-foreground">
      <Header />
      
      <div className="flex-1 flex overflow-hidden">
        <Timeline />
        {showInspector && <Inspector />}
      </div>
    </div>
  );
}

export default App;

