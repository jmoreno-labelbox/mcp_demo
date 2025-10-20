import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store/app-store';
import { MessageBubble } from './MessageBubble';
import { ToolCallCard } from './ToolCallCard';
import { ToolResultCard } from './ToolResultCard';
import { SystemEventCard } from './SystemEventCard';
export function Timeline() {
    const events = useAppStore((state) => state.events);
    const timelineRef = useRef(null);
    const shouldAutoScroll = useRef(true);
    useEffect(() => {
        if (shouldAutoScroll.current && timelineRef.current) {
            timelineRef.current.scrollTop = timelineRef.current.scrollHeight;
        }
    }, [events]);
    const handleScroll = () => {
        if (!timelineRef.current)
            return;
        const { scrollTop, scrollHeight, clientHeight } = timelineRef.current;
        const isAtBottom = scrollHeight - scrollTop - clientHeight < 50;
        shouldAutoScroll.current = isAtBottom;
    };
    return (_jsxs("div", { ref: timelineRef, onScroll: handleScroll, className: "flex-1 overflow-y-auto px-6 py-4 space-y-3", children: [_jsx(AnimatePresence, { initial: false, children: events.map((event, index) => (_jsx(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, scale: 0.9 }, transition: {
                        duration: 0.3,
                        delay: index === events.length - 1 ? 0.1 : 0,
                        ease: [0.4, 0, 0.2, 1],
                    }, children: _jsx(EventCard, { event: event }) }, event.id))) }), events.length === 0 && (_jsx("div", { className: "flex items-center justify-center h-full text-muted-foreground", children: _jsx("p", { className: "text-lg", children: "No events yet. Start a session to begin." }) }))] }));
}
function EventCard({ event }) {
    const selectEvent = useAppStore((state) => state.selectEvent);
    const handleClick = () => {
        selectEvent(event);
    };
    switch (event.type) {
        case 'message':
            return _jsx(MessageBubble, { event: event, onClick: handleClick });
        case 'tool_call':
            return _jsx(ToolCallCard, { event: event, onClick: handleClick });
        case 'tool_result':
            return _jsx(ToolResultCard, { event: event, onClick: handleClick });
        case 'system_event':
            return _jsx(SystemEventCard, { event: event, onClick: handleClick });
        default:
            return null;
    }
}
