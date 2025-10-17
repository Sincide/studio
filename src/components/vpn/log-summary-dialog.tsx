'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { getLogSummary } from '@/app/actions';
import { BrainCircuit, Loader2 } from 'lucide-react';

type LogSummaryDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  logs: string[];
};

export function LogSummaryDialog({ open, onOpenChange, logs }: LogSummaryDialogProps) {
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSummarize = async () => {
    setIsLoading(true);
    setError('');
    setSummary('');
    const result = await getLogSummary(logs);
    if (result.summary) {
      setSummary(result.summary);
    } else {
      setError(result.error || 'An unknown error occurred.');
    }
    setIsLoading(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle>Log Summary</DialogTitle>
          <DialogDescription>
            Get an AI-powered summary of the connection logs.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          {!summary && !isLoading && !error && (
            <div className="flex flex-col items-center justify-center gap-4 text-center">
              <BrainCircuit className="h-12 w-12 text-muted-foreground" />
              <p className="text-muted-foreground">Click the button below to generate a summary.</p>
            </div>
          )}
          {isLoading && (
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <Loader2 className="h-6 w-6 animate-spin" />
              <p>Analyzing logs...</p>
            </div>
          )}
          {error && <p className="text-destructive text-center">{error}</p>}
          {summary && (
            <div className="prose prose-sm max-w-none rounded-md border bg-muted p-4 text-sm">
                <p>{summary}</p>
            </div>
          )}
        </div>
        <div className="flex justify-end">
          <Button onClick={handleSummarize} disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              'Generate Summary'
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
