import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { formatTimestamp, cn } from '../lib/utils';
import { Info, AlertTriangle, AlertCircle } from 'lucide-react';
export function SystemEventCard({ event, onClick }) {
    const systemEvent = event.payload;
    const levelConfig = {
        info: { icon: Info, color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
        warn: { icon: AlertTriangle, color: 'text-yellow-500', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30' },
        error: { icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/30' },
    };
    const config = levelConfig[systemEvent.level];
    const Icon = config.icon;
    return (_jsx("div", { onClick: onClick, className: "cursor-pointer transition-all hover:scale-[1.01]", children: _jsx("div", { className: cn('bg-card border rounded-xl p-3 shadow-sm', config.border), children: _jsxs("div", { className: "flex items-start gap-3", children: [_jsx("div", { className: cn('p-1.5 rounded-lg', config.bg), children: _jsx(Icon, { className: cn('w-3.5 h-3.5', config.color) }) }), _jsxs("div", { className: "flex-1 min-w-0", children: [_jsxs("div", { className: "flex items-center justify-between gap-2", children: [_jsx("span", { className: "text-sm", children: systemEvent.message }), _jsx("span", { className: "text-xs text-muted-foreground whitespace-nowrap", children: formatTimestamp(event.ts) })] }), systemEvent.details && (_jsx("div", { className: "text-xs text-muted-foreground mt-1", children: Object.entries(systemEvent.details).map(([key, value]) => (_jsxs("span", { className: "mr-3", children: [key, ": ", _jsx("span", { className: "font-mono", children: String(value) })] }, key))) }))] })] }) }) }));
}
