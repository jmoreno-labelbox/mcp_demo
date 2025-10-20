import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { formatTimestamp, cn } from '../lib/utils';
import { User, Bot, Cpu } from 'lucide-react';
export function MessageBubble({ event, onClick }) {
    const message = event.payload;
    const isUser = message.role === 'user';
    const isAgent = message.role === 'agent';
    const content = typeof message.content === 'string'
        ? message.content
        : JSON.stringify(message.content);
    return (_jsxs("div", { onClick: onClick, className: cn('flex items-start gap-3 cursor-pointer transition-all hover:scale-[1.01]', isUser ? 'justify-end' : 'justify-start'), children: [!isUser && (_jsx("div", { className: "flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center", children: isAgent ? (_jsx(Cpu, { className: "w-4 h-4 text-primary" })) : (_jsx(Bot, { className: "w-4 h-4 text-primary" })) })), _jsxs("div", { className: cn('max-w-[70%] rounded-2xl px-4 py-3 shadow-sm', isUser
                    ? 'bg-primary text-primary-foreground rounded-br-sm'
                    : 'bg-card border border-border rounded-bl-sm'), children: [message.name && (_jsx("div", { className: "text-xs font-medium mb-1 opacity-70", children: message.name })), _jsx("div", { className: "text-sm whitespace-pre-wrap break-words", children: content }), _jsx("div", { className: cn('text-xs mt-2 opacity-60', isUser ? 'text-right' : 'text-left'), children: formatTimestamp(event.ts) })] }), isUser && (_jsx("div", { className: "flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center", children: _jsx(User, { className: "w-4 h-4 text-primary" }) }))] }));
}
