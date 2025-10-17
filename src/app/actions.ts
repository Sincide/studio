'use server';

import { z } from 'zod';
import { VpnProfileSchema } from '@/lib/schemas';
import { summarizeVpnLogs } from '@/ai/flows/summarize-vpn-logs';
import { revalidatePath } from 'next/cache';

// In a real app, these would interact with a database like Firestore.
// For now, we'll just simulate the actions.

export async function saveProfile(values: z.infer<typeof VpnProfileSchema>) {
  const validatedFields = VpnProfileSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: 'Invalid fields!' };
  }

  // Simulate saving to a database
  console.log('Saving profile:', validatedFields.data);
  await new Promise((resolve) => setTimeout(resolve, 1000));

  revalidatePath('/dashboard');
  return { success: 'Profile saved!' };
}

export async function deleteProfile(id: string) {
  // Simulate deleting from a database
  console.log('Deleting profile:', id);
  await new Promise((resolve) => setTimeout(resolve, 1000));
  
  revalidatePath('/dashboard');
  return { success: 'Profile deleted!' };
}

export async function getLogSummary(logs: string[]) {
  if (!logs || logs.length === 0) {
    return { error: 'No logs to summarize.' };
  }
  
  try {
    const result = await summarizeVpnLogs({ logs: logs.join('\n') });
    return { summary: result.summary };
  } catch (error) {
    console.error('Error summarizing logs:', error);
    return { error: 'Failed to summarize logs.' };
  }
}
