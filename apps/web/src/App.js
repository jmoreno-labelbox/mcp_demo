import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from 'react';
import { useAppStore } from './store/app-store';
import { Header } from './components/Header';
import { Timeline } from './components/Timeline';
import { Inspector } from './components/Inspector';
function App() {
    const initializeWebSocket = useAppStore((state) => state.initializeWebSocket);
    const disconnectWebSocket = useAppStore((state) => state.disconnectWebSocket);
    const showInspector = useAppStore((state) => state.showInspector);
    const theme = useAppStore((state) => state.theme);
    useEffect(() => {
        // Initialize WebSocket connection
        initializeWebSocket();
        // Apply theme
        if (theme.mode === 'dark') {
            document.documentElement.classList.add('dark');
        }
        else {
            document.documentElement.classList.remove('dark');
        }
        // Cleanup on unmount
        return () => {
            disconnectWebSocket();
        };
    }, []);
    return (_jsxs("div", { className: "h-screen flex flex-col bg-background text-foreground", children: [_jsx(Header, {}), _jsxs("div", { className: "flex-1 flex overflow-hidden", children: [_jsx(Timeline, {}), showInspector && _jsx(Inspector, {})] })] }));
}
export default App;
