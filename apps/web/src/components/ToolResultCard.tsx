import { useState } from 'react';
import { formatTimestamp, formatDuration, cn } from '../lib/utils';
import type { Event, ToolResult } from '@mcp-demo/types';
import { Package, ChevronDown, ChevronRight } from 'lucide-react';

interface ToolResultCardProps {
  event: Event;
  onClick?: () => void;
}

export function ToolResultCard({ event, onClick }: ToolResultCardProps) {
  const result = event.payload as ToolResult;
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      onClick={onClick}
      className="cursor-pointer transition-all hover:scale-[1.01]"
    >
      <div className={cn(
        'bg-card border rounded-xl p-4 shadow-sm',
        result.error ? 'border-red-500/50' : 'border-green-500/50'
      )}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1">
            <div className={cn(
              'p-2 rounded-lg',
              result.error ? 'bg-red-500/10' : 'bg-green-500/10'
            )}>
              <Package className={cn(
                'w-4 h-4',
                result.error ? 'text-red-500' : 'text-green-500'
              )} />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium text-sm">{result.toolName}</span>
                {result.executionTime && (
                  <span className="text-xs text-muted-foreground">
                    ({formatDuration(result.executionTime)})
                  </span>
                )}
              </div>

              {result.error ? (
                <div className="text-xs text-red-500 bg-red-500/10 rounded px-2 py-1">
                  {result.error}
                </div>
              ) : (
                <div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsExpanded(!isExpanded);
                    }}
                    className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors mb-1"
                  >
                    {isExpanded ? (
                      <ChevronDown className="w-3 h-3" />
                    ) : (
                      <ChevronRight className="w-3 h-3" />
                    )}
                    <span>Output</span>
                  </button>

                  {isExpanded && (
                    <div className="text-xs font-mono bg-muted/50 rounded px-2 py-1 overflow-x-auto max-h-60 overflow-y-auto">
                      <pre className="whitespace-pre-wrap break-all">
                        {JSON.stringify(result.output, null, 2)}
                      </pre>
                    </div>
                  )}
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

