import { useAppStore } from '../store/app-store';
import { formatTimestamp, formatDuration } from '../lib/utils';
import { X } from 'lucide-react';
import type { Message, ToolCall, ToolResult, SystemEvent } from '@mcp-demo/types';

export function Inspector() {
  const selectedEvent = useAppStore((state) => state.selectedEvent);
  const selectEvent = useAppStore((state) => state.selectEvent);

  if (!selectedEvent) {
    return (
      <div className="w-96 border-l border-border bg-card/50 p-6 flex items-center justify-center">
        <p className="text-muted-foreground text-sm text-center">
          Select an event to inspect
        </p>
      </div>
    );
  }

  return (
    <div className="w-96 border-l border-border bg-card/50 flex flex-col">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h2 className="font-semibold">Event Inspector</h2>
        <button
          onClick={() => selectEvent(null)}
          className="p-1 hover:bg-muted rounded transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Event Metadata */}
        <Section title="Metadata">
          <Property label="Event ID" value={selectedEvent.id} mono />
          <Property label="Type" value={selectedEvent.type} />
          <Property label="Timestamp" value={formatTimestamp(selectedEvent.ts)} />
          <Property label="Session ID" value={selectedEvent.sessionId} mono />
        </Section>

        {/* Type-specific details */}
        {selectedEvent.type === 'message' && (
          <MessageDetails payload={selectedEvent.payload as Message} />
        )}
        {selectedEvent.type === 'tool_call' && (
          <ToolCallDetails payload={selectedEvent.payload as ToolCall} />
        )}
        {selectedEvent.type === 'tool_result' && (
          <ToolResultDetails payload={selectedEvent.payload as ToolResult} />
        )}
        {selectedEvent.type === 'system_event' && (
          <SystemEventDetails payload={selectedEvent.payload as SystemEvent} />
        )}

        {/* Raw JSON */}
        <Section title="Raw Data">
          <pre className="text-xs font-mono bg-muted/50 rounded p-3 overflow-x-auto">
            {JSON.stringify(selectedEvent, null, 2)}
          </pre>
        </Section>
      </div>
    </div>
  );
}

function MessageDetails({ payload }: { payload: Message }) {
  return (
    <Section title="Message">
      <Property label="Role" value={payload.role} />
      {payload.name && <Property label="Name" value={payload.name} />}
      {payload.avatar && <Property label="Avatar" value={payload.avatar} />}
      <Property 
        label="Content" 
        value={typeof payload.content === 'string' ? payload.content : JSON.stringify(payload.content, null, 2)}
        mono={typeof payload.content !== 'string'}
      />
    </Section>
  );
}

function ToolCallDetails({ payload }: { payload: ToolCall }) {
  return (
    <Section title="Tool Call">
      <Property label="Tool Name" value={payload.toolName} mono />
      <Property label="Call ID" value={payload.callId} mono />
      <Property label="Status" value={payload.status} />
      {payload.progress !== undefined && (
        <Property label="Progress" value={`${(payload.progress * 100).toFixed(0)}%`} />
      )}
      {payload.startTime && (
        <Property label="Start Time" value={formatTimestamp(payload.startTime)} />
      )}
      {payload.endTime && (
        <Property label="End Time" value={formatTimestamp(payload.endTime)} />
      )}
      <div className="mt-2">
        <span className="text-xs font-medium text-muted-foreground">Input:</span>
        <pre className="text-xs font-mono bg-muted/50 rounded p-2 mt-1 overflow-x-auto">
          {JSON.stringify(payload.input, null, 2)}
        </pre>
      </div>
    </Section>
  );
}

function ToolResultDetails({ payload }: { payload: ToolResult }) {
  return (
    <Section title="Tool Result">
      <Property label="Tool Name" value={payload.toolName} mono />
      <Property label="Call ID" value={payload.callId} mono />
      {payload.executionTime && (
        <Property label="Execution Time" value={formatDuration(payload.executionTime)} />
      )}
      {payload.error && (
        <div className="mt-2">
          <span className="text-xs font-medium text-red-500">Error:</span>
          <div className="text-xs text-red-500 bg-red-500/10 rounded p-2 mt-1">
            {payload.error}
          </div>
        </div>
      )}
      <div className="mt-2">
        <span className="text-xs font-medium text-muted-foreground">Output:</span>
        <pre className="text-xs font-mono bg-muted/50 rounded p-2 mt-1 overflow-x-auto max-h-60 overflow-y-auto">
          {JSON.stringify(payload.output, null, 2)}
        </pre>
      </div>
    </Section>
  );
}

function SystemEventDetails({ payload }: { payload: SystemEvent }) {
  return (
    <Section title="System Event">
      <Property label="Level" value={payload.level} />
      <Property label="Message" value={payload.message} />
      {payload.details && (
        <div className="mt-2">
          <span className="text-xs font-medium text-muted-foreground">Details:</span>
          <pre className="text-xs font-mono bg-muted/50 rounded p-2 mt-1 overflow-x-auto">
            {JSON.stringify(payload.details, null, 2)}
          </pre>
        </div>
      )}
    </Section>
  );
}

function Section({ 
  title, 
  children,
}: { 
  title: string; 
  children: React.ReactNode;
}) {
  return (
    <div className="bg-muted/30 rounded-lg p-3">
      <h3 className="text-sm font-semibold mb-3">{title}</h3>
      {children}
    </div>
  );
}

function Property({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="mb-2 last:mb-0">
      <span className="text-xs font-medium text-muted-foreground">{label}:</span>
      <div className={`text-xs mt-0.5 break-all ${mono ? 'font-mono' : ''}`}>
        {value}
      </div>
    </div>
  );
}

