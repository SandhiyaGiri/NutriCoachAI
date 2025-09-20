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
import { getAuthenticatedUser } from '@/services/user';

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
  const user = await getAuthenticatedUser();
  if (user && userId === user.id) {
    return user.cgmRecords || [];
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

const cgmReadingsFlow = ai.defineFlow(
  {
    name: 'cgmReadingsFlow',
    inputSchema: GetCgmReadingsInputSchema,
    outputSchema: GetCgmReadingsOutputSchema,
  },
  async (input) => {
    const llmResponse = await ai.generate({
      prompt: `The user with ID ${input.userId} wants to see their CGM readings. Use the getCgmReadingsTool to retrieve them. If there are no readings, inform the user that no records are available.`,
      tools: [getCgmReadingsTool],
      model: 'googleai/gemini-2.5-flash'
    });

    // Check for tool requests and execute them
    const toolRequest = llmResponse.toolRequest();
    if (toolRequest) {
      const toolResponse = await toolRequest.run();
      return toolResponse.output as GetCgmReadingsOutput;
    }

    // Fallback if no tool is called (e.g., if the model decides not to use it)
    const readings = await retrieveReadings(input.userId);
    return { readings };
  }
);

export async function getCgmReadings(
  input: GetCgmReadingsInput
): Promise<GetCgmReadingsOutput> {
  const result = await cgmReadingsFlow(input);
  if (!result.readings || result.readings.length === 0) {
      return { readings: [] };
  }
  return result;
}
