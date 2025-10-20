import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store/app-store';
import { MessageBubble } from './MessageBubble';
import { ToolCallCard } from './ToolCallCard';
import { ToolResultCard } from './ToolResultCard';
import { SystemEventCard } from './SystemEventCard';
import type { Event } from '@mcp-demo/types';

export function Timeline() {
  const events = useAppStore((state) => state.events);
  const timelineRef = useRef<HTMLDivElement>(null);
  const shouldAutoScroll = useRef(true);

  useEffect(() => {
    if (shouldAutoScroll.current && timelineRef.current) {
      timelineRef.current.scrollTop = timelineRef.current.scrollHeight;
    }
  }, [events]);

  const handleScroll = () => {
    if (!timelineRef.current) return;
    
    const { scrollTop, scrollHeight, clientHeight } = timelineRef.current;
    const isAtBottom = scrollHeight - scrollTop - clientHeight < 50;
    shouldAutoScroll.current = isAtBottom;
  };

  return (
    <div 
      ref={timelineRef}
      onScroll={handleScroll}
      className="flex-1 overflow-y-auto px-6 py-4 space-y-3"
    >
      <AnimatePresence initial={false}>
        {events.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ 
              duration: 0.3,
              delay: index === events.length - 1 ? 0.1 : 0,
              ease: [0.4, 0, 0.2, 1],
            }}
          >
            <EventCard event={event} />
          </motion.div>
        ))}
      </AnimatePresence>

      {events.length === 0 && (
        <div className="flex items-center justify-center h-full text-muted-foreground">
          <p className="text-lg">No events yet. Start a session to begin.</p>
        </div>
      )}
    </div>
  );
}

function EventCard({ event }: { event: Event }) {
  const selectEvent = useAppStore((state) => state.selectEvent);

  const handleClick = () => {
    selectEvent(event);
  };

  switch (event.type) {
    case 'message':
      return <MessageBubble event={event} onClick={handleClick} />;
    case 'tool_call':
      return <ToolCallCard event={event} onClick={handleClick} />;
    case 'tool_result':
      return <ToolResultCard event={event} onClick={handleClick} />;
    case 'system_event':
      return <SystemEventCard event={event} onClick={handleClick} />;
    default:
      return null;
  }
}

