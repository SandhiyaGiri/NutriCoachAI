'use server';
/**
 * @fileOverview An AI agent that retrieves CGM readings from a synthetic dataset.
 *
 * - getCgmReadings - A function that retrieves CGM readings.
 * - GetCgmReadingsInput - The input type for the getCgmReadings function.
 * - GetCgmReadingsOutput - The return type for the getCgmReadings function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { cgmData as syntheticCgmData } from '@/lib/data';

const GetCgmReadingsInputSchema = z.object({
  userId: z.string().describe("The user's ID."),
});
export type GetCgmReadingsInput = z.infer<typeof GetCgmReadingsInputSchema>;

const CgmReadingSchema = z.object({
  date: z.string(),
  glucose: z.number(),
});

const GetCgmReadingsOutputSchema = z.object({
  readings: z.array(CgmReadingSchema).describe('The list of CGM readings.'),
});
export type GetCgmReadingsOutput = z.infer<typeof GetCgmReadingsOutputSchema>;

async function retrieveReadings(userId: string) {
  // In a real app, this would query a database for the user's CGM data.
  // For this prototype, we return a synthetic dataset.
  // We can add a check to see if we want to return data for a specific user
  if (userId) {
    return syntheticCgmData;
  }
  return [];
}

const getCgmReadingsTool = ai.defineTool(
  {
    name: 'getCgmReadingsTool',
    description: "Retrieves the user's CGM readings from the database.",
    inputSchema: GetCgmReadingsInputSchema,
    outputSchema: GetCgmReadingsOutputSchema,
  },
  async ({ userId }) => {
    const readings = await retrieveReadings(userId);
    return { readings };
  }
);

const prompt = ai.definePrompt({
  name: 'cgmReadingsPrompt',
  tools: [getCgmReadingsTool],
  prompt: `The user wants to see their CGM readings. Use the getCgmReadingsTool to retrieve them. If there are no readings, inform the user that no records are available.`,
});

export const getCgmReadings = ai.defineFlow(
  {
    name: 'getCgmReadingsFlow',
    inputSchema: GetCgmReadingsInputSchema,
    outputSchema: GetCgmReadingsOutputSchema,
  },
  async (input) => {
    const llmResponse = await prompt(input);
    const toolResponse = llmResponse.toolRequest();

    if (toolResponse?.tool === 'getCgmReadingsTool') {
      const toolOutput = await toolResponse.run();
      const output = toolOutput.output as GetCgmReadingsOutput;
      
      if (output.readings && output.readings.length > 0) {
        return output;
      }
    }
    
    return { readings: [] };
  }
);
