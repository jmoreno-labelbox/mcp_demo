import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { formatTimestamp, cn } from '../lib/utils';
import { Wrench, Loader2, CheckCircle2, XCircle, Clock } from 'lucide-react';
export function ToolCallCard({ event, onClick }) {
    const toolCall = event.payload;
    const statusConfig = {
        queued: { icon: Clock, color: 'text-muted-foreground', bg: 'bg-muted' },
        running: { icon: Loader2, color: 'text-blue-500', bg: 'bg-blue-500/10' },
        streaming: { icon: Loader2, color: 'text-purple-500', bg: 'bg-purple-500/10' },
        succeeded: { icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-500/10' },
        failed: { icon: XCircle, color: 'text-red-500', bg: 'bg-red-500/10' },
    };
    const config = statusConfig[toolCall.status];
    const Icon = config.icon;
    const isAnimated = toolCall.status === 'running' || toolCall.status === 'streaming';
    return (_jsx("div", { onClick: onClick, className: "cursor-pointer transition-all hover:scale-[1.01]", children: _jsx("div", { className: "bg-card border border-border rounded-xl p-4 shadow-sm", children: _jsxs("div", { className: "flex items-start justify-between gap-3", children: [_jsxs("div", { className: "flex items-start gap-3 flex-1", children: [_jsx("div", { className: cn('p-2 rounded-lg', config.bg), children: _jsx(Wrench, { className: cn('w-4 h-4', config.color) }) }), _jsxs("div", { className: "flex-1 min-w-0", children: [_jsxs("div", { className: "flex items-center gap-2 mb-1", children: [_jsx("span", { className: "font-medium text-sm", children: toolCall.toolName }), _jsxs("div", { className: cn('flex items-center gap-1 text-xs', config.color), children: [_jsx(Icon, { className: cn('w-3 h-3', isAnimated && 'animate-spin') }), _jsx("span", { className: "capitalize", children: toolCall.status })] })] }), _jsx("div", { className: "text-xs text-muted-foreground font-mono bg-muted/50 rounded px-2 py-1 overflow-x-auto", children: _jsx("pre", { className: "whitespace-pre-wrap break-all", children: JSON.stringify(toolCall.input, null, 2) }) }), toolCall.progress !== undefined && (_jsx("div", { className: "mt-2", children: _jsx("div", { className: "h-1 bg-muted rounded-full overflow-hidden", children: _jsx("div", { className: cn('h-full transition-all duration-300', config.bg.replace('/10', '')), style: { width: `${toolCall.progress * 100}%` } }) }) }))] })] }), _jsx("span", { className: "text-xs text-muted-foreground whitespace-nowrap", children: formatTimestamp(event.ts) })] }) }) }));
}
