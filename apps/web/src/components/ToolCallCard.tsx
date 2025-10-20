import { formatTimestamp, cn } from '../lib/utils';
import type { Event, ToolCall } from '@mcp-demo/types';
import { Wrench, Loader2, CheckCircle2, XCircle, Clock } from 'lucide-react';

interface ToolCallCardProps {
  event: Event;
  onClick?: () => void;
}

export function ToolCallCard({ event, onClick }: ToolCallCardProps) {
  const toolCall = event.payload as ToolCall;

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

  return (
    <div
      onClick={onClick}
      className="cursor-pointer transition-all hover:scale-[1.01]"
    >
      <div className="bg-card border border-border rounded-xl p-4 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1">
            <div className={cn('p-2 rounded-lg', config.bg)}>
              <Wrench className={cn('w-4 h-4', config.color)} />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium text-sm">{toolCall.toolName}</span>
                <div className={cn('flex items-center gap-1 text-xs', config.color)}>
                  <Icon className={cn('w-3 h-3', isAnimated && 'animate-spin')} />
                  <span className="capitalize">{toolCall.status}</span>
                </div>
              </div>

              <div className="text-xs text-muted-foreground font-mono bg-muted/50 rounded px-2 py-1 overflow-x-auto">
                <pre className="whitespace-pre-wrap break-all">
                  {JSON.stringify(toolCall.input, null, 2)}
                </pre>
              </div>

              {toolCall.progress !== undefined && (
                <div className="mt-2">
                  <div className="h-1 bg-muted rounded-full overflow-hidden">
                    <div
                      className={cn(
                        'h-full transition-all duration-300',
                        config.bg.replace('/10', '')
                      )}
                      style={{ width: `${toolCall.progress * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          <span className="text-xs text-muted-foreground whitespace-nowrap">
            {formatTimestamp(event.ts)}
          </span>
        </div>
      </div>
    </div>
  );
}

