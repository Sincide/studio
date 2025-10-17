'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  ShieldCheck,
  ShieldOff,
  Zap,
  ArrowUp,
  ArrowDown,
  Timer,
  Info,
  Loader2,
  BrainCircuit,
  ShieldX,
} from 'lucide-react';
import type { VpnConnection, VpnProfile, LogEntry, ConnectionStatus } from '@/lib/types';
import { LogViewer } from './log-viewer';
import { LogSummaryDialog } from './log-summary-dialog';

type StatusPanelProps = {
  profile: VpnProfile | null;
  connection: VpnConnection | null;
  onConnect: (profileId: string) => void;
  onDisconnect: (profileId: string) => void;
  isConnecting: boolean;
  isDisconnecting: boolean;
};

const formatBytes = (bytes: number, decimals = 2) => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

const formatDuration = (seconds: number) => {
  const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
  const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
  const s = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${h}:${m}:${s}`;
};

const StatusBadge: React.FC<{ status: ConnectionStatus }> = ({ status }) => {
  const statusConfig = {
    connected: {
      Icon: ShieldCheck,
      label: 'Connected',
      className: 'bg-green-500/20 text-green-700 dark:text-green-400 border-green-500/30',
    },
    disconnected: {
      Icon: ShieldOff,
      label: 'Disconnected',
      className: 'bg-red-500/20 text-red-700 dark:text-red-400 border-red-500/30',
    },
    connecting: {
      Icon: Zap,
      label: 'Connecting',
      className: 'bg-blue-500/20 text-blue-700 dark:text-blue-400 border-blue-500/30 animate-pulse',
    },
    disconnecting: {
      Icon: Zap,
      label: 'Disconnecting',
      className: 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 border-yellow-500/30 animate-pulse',
    },
    error: {
      Icon: ShieldX,
      label: 'Error',
      className: 'bg-destructive/20 text-destructive border-destructive/30',
    },
  };

  const { Icon, label, className } = statusConfig[status];
  return (
    <Badge variant="outline" className={`gap-2 text-sm ${className}`}>
      <Icon className="h-4 w-4" />
      {label}
    </Badge>
  );
};

export function StatusPanel({
  profile,
  connection,
  onConnect,
  onDisconnect,
  isConnecting,
  isDisconnecting,
}: StatusPanelProps) {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);

  useEffect(() => {
    if (connection) {
      const newLogs = connection.logs.map((msg, index) => ({
        timestamp: Date.now() - (connection.logs.length - index) * 1000, // Approximate timestamp
        message: msg,
      }));
      setLogs(newLogs);
    } else {
      setLogs([]);
    }
  }, [connection]);

  if (!profile || !connection) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-lg border-2 border-dashed bg-card p-8 text-center text-muted-foreground">
        <Info className="mb-4 h-12 w-12" />
        <h2 className="text-xl font-semibold">No Profile Selected</h2>
        <p>Select a VPN profile from the list to view its status and connect.</p>
      </div>
    );
  }

  const isConnected = connection.status === 'connected';
  const isDisconnected = connection.status === 'disconnected';

  return (
    <div className="flex h-full flex-col gap-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div className="space-y-1">
            <CardTitle>{profile.name}</CardTitle>
            <CardDescription>
              {profile.type} @ {profile.host}:{profile.port}
            </CardDescription>
          </div>
          <StatusBadge status={connection.status} />
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="space-y-1">
              <div className="text-muted-foreground">IP Address</div>
              <div className="font-medium">{connection.ipAddress || 'N/A'}</div>
            </div>
            <div className="space-y-1">
              <div className="text-muted-foreground flex items-center gap-1"><Timer className="h-4 w-4"/> Duration</div>
              <div className="font-medium">{formatDuration(connection.duration)}</div>
            </div>
            <div className="space-y-1">
              <div className="text-muted-foreground flex items-center gap-1"><ArrowDown className="h-4 w-4"/> RX Total</div>
              <div className="font-medium">{formatBytes(connection.rxTotal)}</div>
            </div>
            <div className="space-y-1">
              <div className="text-muted-foreground flex items-center gap-1"><ArrowUp className="h-4 w-4"/> TX Total</div>
              <div className="font-medium">{formatBytes(connection.txTotal)}</div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
            <Button
                variant="outline"
                onClick={() => setIsSummaryOpen(true)}
                disabled={!isConnected && isDisconnected || logs.length < 2}
            >
                <BrainCircuit className="mr-2 h-4 w-4" />
                Summarize Logs
            </Button>

            {isDisconnected ? (
            <Button onClick={() => onConnect(profile.id)} disabled={isConnecting}>
              {isConnecting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Connect
            </Button>
            ) : (
            <Button variant="destructive" onClick={() => onDisconnect(profile.id)} disabled={isDisconnecting}>
              {isDisconnecting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Disconnect
            </Button>
            )}
        </CardFooter>
      </Card>
      
      <Card className="flex-1 overflow-hidden">
        <CardHeader>
          <CardTitle>Connection Logs</CardTitle>
        </CardHeader>
        <CardContent className="h-[calc(100%-4rem)] p-0">
          <LogViewer logs={logs} className="h-full border-0" />
        </CardContent>
      </Card>
      <LogSummaryDialog open={isSummaryOpen} onOpenChange={setIsSummaryOpen} logs={connection.logs} />
    </div>
  );
}
