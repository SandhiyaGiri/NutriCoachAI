'use server';
/**
 * @fileOverview An AI agent that answers general user queries, providing information without interrupting the main task flow.
 *
 * - answerGeneralQuery - A function that processes and answers user queries.
 * - AnswerGeneralQueryInput - The input type for the answerGeneralQuery function.
 * - AnswerGeneralQueryOutput - The return type for the answerGeneralQuery function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';
import { getAuthenticatedUser } from '@/services/user';

const AnswerGeneralQueryInputSchema = z.object({
  query: z.string().describe('The general question from the user.'),
});
export type AnswerGeneralQueryInput = z.infer<typeof AnswerGeneralQueryInputSchema>;

const AnswerGeneralQueryOutputSchema = z.object({
  answer: z.string().describe('The AI-generated answer to the user query.'),
});
export type AnswerGeneralQueryOutput = z.infer<typeof AnswerGeneralQueryOutputSchema>;

export async function answerGeneralQuery(input: AnswerGeneralQueryInput): Promise<AnswerGeneralQueryOutput> {
  return answerGeneralQueryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerGeneralQueryPrompt',
  input: {schema: z.object({
    query: z.string(),
    name: z.string(),
    dietaryPreference: z.string(),
  })},
  output: {schema: AnswerGeneralQueryOutputSchema},
  prompt: `You are a helpful AI assistant. Your user's name is {{name}}. Please address them by name where it feels natural.
  The user's dietary preference is {{dietaryPreference}}.
  Answer the following question to the best of your ability, keeping in mind the user's profile information:\n\nQuestion: {{{query}}}`,
});

const answerGeneralQueryFlow = ai.defineFlow(
  {
    name: 'answerGeneralQueryFlow',
    inputSchema: AnswerGeneralQueryInputSchema,
    outputSchema: AnswerGeneralQueryOutputSchema,
  },
  async input => {
    const user = await getAuthenticatedUser();
    const {output} = await prompt({
        ...input,
        name: user?.name || 'there',
        dietaryPreference: user?.dietaryPreference || 'not specified',
    });
    return output!;
  }
);
