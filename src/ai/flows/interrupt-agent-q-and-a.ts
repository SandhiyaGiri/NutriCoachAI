'use server';
/**
 * @fileOverview An AI agent that answers general user queries, providing information without interrupting the main task flow.
 *
 * - answerGeneralQuery - A function that processes and answers user queries.
 * - AnswerGeneralQueryInput - The input type for the answerGeneralQuery function.
 * - AnswerGeneralQueryOutput - The return type for the answerGeneralQuery function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerGeneralQueryInputSchema = z.object({
  query: z.string().describe('The general question from the user.'),
  name: z.string().describe("The user's name.").default('Jane Doe'),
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
  input: {schema: AnswerGeneralQueryInputSchema},
  output: {schema: AnswerGeneralQueryOutputSchema},
  prompt: `You are a helpful AI assistant. Your user's name is {{name}}. Please address them by name where it feels natural. Answer the following question to the best of your ability:\n\nQuestion: {{{query}}}`,
});

const answerGeneralQueryFlow = ai.defineFlow(
  {
    name: 'answerGeneralQueryFlow',
    inputSchema: AnswerGeneralQueryInputSchema,
    outputSchema: AnswerGeneralQueryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
