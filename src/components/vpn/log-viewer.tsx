import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import type { LogEntry } from '@/lib/types';

type LogViewerProps = {
  logs: LogEntry[];
  className?: string;
};

export function LogViewer({ logs, className }: LogViewerProps) {
  return (
    <ScrollArea className={cn('h-full w-full rounded-md border', className)}>
      <div className="p-4 font-code text-xs">
        {logs.map((log) => (
          <div key={log.timestamp} className="flex gap-4">
            <span className="shrink-0 text-muted-foreground">
              {new Date(log.timestamp).toLocaleTimeString()}
            </span>
            <p className="flex-1 whitespace-pre-wrap break-words">{log.message}</p>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
