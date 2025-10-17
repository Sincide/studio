'use server';
/**
 * @fileOverview Summarizes VPN connection logs using GenAI.
 *
 * - summarizeVpnLogs - A function that summarizes past VPN connection logs.
 * - SummarizeVpnLogsInput - The input type for the summarizeVpnLogs function.
 * - SummarizeVpnLogsOutput - The return type for the summarizeVpnLogs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeVpnLogsInputSchema = z.object({
  logs: z.string().describe('The VPN connection logs to summarize.'),
});
export type SummarizeVpnLogsInput = z.infer<typeof SummarizeVpnLogsInputSchema>;

const SummarizeVpnLogsOutputSchema = z.object({
  summary: z.string().describe('A summary of the VPN connection logs.'),
});
export type SummarizeVpnLogsOutput = z.infer<typeof SummarizeVpnLogsOutputSchema>;

export async function summarizeVpnLogs(input: SummarizeVpnLogsInput): Promise<SummarizeVpnLogsOutput> {
  return summarizeVpnLogsFlow(input);
}

const summarizeVpnLogsPrompt = ai.definePrompt({
  name: 'summarizeVpnLogsPrompt',
  input: {schema: SummarizeVpnLogsInputSchema},
  output: {schema: SummarizeVpnLogsOutputSchema},
  prompt: `You are an AI expert in summarizing VPN connection logs.

  Please provide a concise summary of the following VPN connection logs:

  Logs: {{{logs}}}
  `,
});

const summarizeVpnLogsFlow = ai.defineFlow(
  {
    name: 'summarizeVpnLogsFlow',
    inputSchema: SummarizeVpnLogsInputSchema,
    outputSchema: SummarizeVpnLogsOutputSchema,
  },
  async input => {
    const {output} = await summarizeVpnLogsPrompt(input);
    return output!;
  }
);
