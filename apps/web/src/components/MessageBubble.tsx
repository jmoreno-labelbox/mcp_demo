import { formatTimestamp, cn } from '../lib/utils';
import type { Event, Message } from '@mcp-demo/types';
import { User, Bot, Cpu } from 'lucide-react';

interface MessageBubbleProps {
  event: Event;
  onClick?: () => void;
}

export function MessageBubble({ event, onClick }: MessageBubbleProps) {
  const message = event.payload as Message;
  const isUser = message.role === 'user';
  const isAgent = message.role === 'agent';

  const content = typeof message.content === 'string' 
    ? message.content 
    : JSON.stringify(message.content);

  return (
    <div
      onClick={onClick}
      className={cn(
        'flex items-start gap-3 cursor-pointer transition-all hover:scale-[1.01]',
        isUser ? 'justify-end' : 'justify-start'
      )}
    >
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
          {isAgent ? (
            <Cpu className="w-4 h-4 text-primary" />
          ) : (
            <Bot className="w-4 h-4 text-primary" />
          )}
        </div>
      )}

      <div
        className={cn(
          'max-w-[70%] rounded-2xl px-4 py-3 shadow-sm',
          isUser
            ? 'bg-primary text-primary-foreground rounded-br-sm'
            : 'bg-card border border-border rounded-bl-sm'
        )}
      >
        {message.name && (
          <div className="text-xs font-medium mb-1 opacity-70">
            {message.name}
          </div>
        )}
        <div className="text-sm whitespace-pre-wrap break-words">
          {content}
        </div>
        <div
          className={cn(
            'text-xs mt-2 opacity-60',
            isUser ? 'text-right' : 'text-left'
          )}
        >
          {formatTimestamp(event.ts)}
        </div>
      </div>

      {isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
          <User className="w-4 h-4 text-primary" />
        </div>
      )}
    </div>
  );
}

