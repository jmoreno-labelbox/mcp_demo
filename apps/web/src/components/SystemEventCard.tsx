import { formatTimestamp, cn } from '../lib/utils';
import type { Event, SystemEvent } from '@mcp-demo/types';
import { Info, AlertTriangle, AlertCircle } from 'lucide-react';

interface SystemEventCardProps {
  event: Event;
  onClick?: () => void;
}

export function SystemEventCard({ event, onClick }: SystemEventCardProps) {
  const systemEvent = event.payload as SystemEvent;

  const levelConfig = {
    info: { icon: Info, color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
    warn: { icon: AlertTriangle, color: 'text-yellow-500', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30' },
    error: { icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/30' },
  };

  const config = levelConfig[systemEvent.level];
  const Icon = config.icon;

  return (
    <div
      onClick={onClick}
      className="cursor-pointer transition-all hover:scale-[1.01]"
    >
      <div className={cn(
        'bg-card border rounded-xl p-3 shadow-sm',
        config.border
      )}>
        <div className="flex items-start gap-3">
          <div className={cn('p-1.5 rounded-lg', config.bg)}>
            <Icon className={cn('w-3.5 h-3.5', config.color)} />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm">{systemEvent.message}</span>
              <span className="text-xs text-muted-foreground whitespace-nowrap">
                {formatTimestamp(event.ts)}
              </span>
            </div>

            {systemEvent.details && (
              <div className="text-xs text-muted-foreground mt-1">
                {Object.entries(systemEvent.details).map(([key, value]) => (
                  <span key={key} className="mr-3">
                    {key}: <span className="font-mono">{String(value)}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

