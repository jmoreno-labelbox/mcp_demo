import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useAppStore } from '../store/app-store';
import { formatTimestamp, formatDuration } from '../lib/utils';
import { X } from 'lucide-react';
export function Inspector() {
    const selectedEvent = useAppStore((state) => state.selectedEvent);
    const selectEvent = useAppStore((state) => state.selectEvent);
    if (!selectedEvent) {
        return (_jsx("div", { className: "w-96 border-l border-border bg-card/50 p-6 flex items-center justify-center", children: _jsx("p", { className: "text-muted-foreground text-sm text-center", children: "Select an event to inspect" }) }));
    }
    return (_jsxs("div", { className: "w-96 border-l border-border bg-card/50 flex flex-col", children: [_jsxs("div", { className: "flex items-center justify-between p-4 border-b border-border", children: [_jsx("h2", { className: "font-semibold", children: "Event Inspector" }), _jsx("button", { onClick: () => selectEvent(null), className: "p-1 hover:bg-muted rounded transition-colors", children: _jsx(X, { className: "w-4 h-4" }) })] }), _jsxs("div", { className: "flex-1 overflow-y-auto p-4 space-y-4", children: [_jsxs(Section, { title: "Metadata", children: [_jsx(Property, { label: "Event ID", value: selectedEvent.id, mono: true }), _jsx(Property, { label: "Type", value: selectedEvent.type }), _jsx(Property, { label: "Timestamp", value: formatTimestamp(selectedEvent.ts) }), _jsx(Property, { label: "Session ID", value: selectedEvent.sessionId, mono: true })] }), selectedEvent.type === 'message' && (_jsx(MessageDetails, { payload: selectedEvent.payload })), selectedEvent.type === 'tool_call' && (_jsx(ToolCallDetails, { payload: selectedEvent.payload })), selectedEvent.type === 'tool_result' && (_jsx(ToolResultDetails, { payload: selectedEvent.payload })), selectedEvent.type === 'system_event' && (_jsx(SystemEventDetails, { payload: selectedEvent.payload })), _jsx(Section, { title: "Raw Data", collapsible: true, defaultOpen: false, children: _jsx("pre", { className: "text-xs font-mono bg-muted/50 rounded p-3 overflow-x-auto", children: JSON.stringify(selectedEvent, null, 2) }) })] })] }));
}
function MessageDetails({ payload }) {
    return (_jsxs(Section, { title: "Message", children: [_jsx(Property, { label: "Role", value: payload.role }), payload.name && _jsx(Property, { label: "Name", value: payload.name }), payload.avatar && _jsx(Property, { label: "Avatar", value: payload.avatar }), _jsx(Property, { label: "Content", value: typeof payload.content === 'string' ? payload.content : JSON.stringify(payload.content, null, 2), mono: typeof payload.content !== 'string' })] }));
}
function ToolCallDetails({ payload }) {
    return (_jsxs(Section, { title: "Tool Call", children: [_jsx(Property, { label: "Tool Name", value: payload.toolName, mono: true }), _jsx(Property, { label: "Call ID", value: payload.callId, mono: true }), _jsx(Property, { label: "Status", value: payload.status }), payload.progress !== undefined && (_jsx(Property, { label: "Progress", value: `${(payload.progress * 100).toFixed(0)}%` })), payload.startTime && (_jsx(Property, { label: "Start Time", value: formatTimestamp(payload.startTime) })), payload.endTime && (_jsx(Property, { label: "End Time", value: formatTimestamp(payload.endTime) })), _jsxs("div", { className: "mt-2", children: [_jsx("span", { className: "text-xs font-medium text-muted-foreground", children: "Input:" }), _jsx("pre", { className: "text-xs font-mono bg-muted/50 rounded p-2 mt-1 overflow-x-auto", children: JSON.stringify(payload.input, null, 2) })] })] }));
}
function ToolResultDetails({ payload }) {
    return (_jsxs(Section, { title: "Tool Result", children: [_jsx(Property, { label: "Tool Name", value: payload.toolName, mono: true }), _jsx(Property, { label: "Call ID", value: payload.callId, mono: true }), payload.executionTime && (_jsx(Property, { label: "Execution Time", value: formatDuration(payload.executionTime) })), payload.error && (_jsxs("div", { className: "mt-2", children: [_jsx("span", { className: "text-xs font-medium text-red-500", children: "Error:" }), _jsx("div", { className: "text-xs text-red-500 bg-red-500/10 rounded p-2 mt-1", children: payload.error })] })), _jsxs("div", { className: "mt-2", children: [_jsx("span", { className: "text-xs font-medium text-muted-foreground", children: "Output:" }), _jsx("pre", { className: "text-xs font-mono bg-muted/50 rounded p-2 mt-1 overflow-x-auto max-h-60 overflow-y-auto", children: JSON.stringify(payload.output, null, 2) })] })] }));
}
function SystemEventDetails({ payload }) {
    return (_jsxs(Section, { title: "System Event", children: [_jsx(Property, { label: "Level", value: payload.level }), _jsx(Property, { label: "Message", value: payload.message }), payload.details && (_jsxs("div", { className: "mt-2", children: [_jsx("span", { className: "text-xs font-medium text-muted-foreground", children: "Details:" }), _jsx("pre", { className: "text-xs font-mono bg-muted/50 rounded p-2 mt-1 overflow-x-auto", children: JSON.stringify(payload.details, null, 2) })] }))] }));
}
function Section({ title, children, collapsible = false, defaultOpen = true, }) {
    return (_jsxs("div", { className: "bg-muted/30 rounded-lg p-3", children: [_jsx("h3", { className: "text-sm font-semibold mb-3", children: title }), children] }));
}
function Property({ label, value, mono = false }) {
    return (_jsxs("div", { className: "mb-2 last:mb-0", children: [_jsxs("span", { className: "text-xs font-medium text-muted-foreground", children: [label, ":"] }), _jsx("div", { className: `text-xs mt-0.5 break-all ${mono ? 'font-mono' : ''}`, children: value })] }));
}
