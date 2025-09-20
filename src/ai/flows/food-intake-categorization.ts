'use server';
/**
 * @fileOverview Categorizes a meal description into its main nutrient components (carbs, protein, fat) using AI.
 *
 * - categorizeFoodIntake - A function that categorizes the food intake process.
 * - CategorizeFoodIntakeInput - The input type for the categorizeFoodIntake function.
 * - CategorizeFoodIntakeOutput - The return type for the categorizeFoodIntake function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CategorizeFoodIntakeInputSchema = z.object({
  mealDescription: z.string().describe('A description of the meal consumed.'),
});
export type CategorizeFoodIntakeInput = z.infer<typeof CategorizeFoodIntakeInputSchema>;

const CategorizeFoodIntakeOutputSchema = z.object({
  nutrientBreakdown: z.object({
    carbs: z.string().describe('The estimated amount of carbohydrates in the meal.'),
    protein: z.string().describe('The estimated amount of protein in the meal.'),
    fat: z.string().describe('The estimated amount of fat in the meal.'),
  }).describe('A breakdown of the meal into its main nutrient components.'),
});
export type CategorizeFoodIntakeOutput = z.infer<typeof CategorizeFoodIntakeOutputSchema>;

export async function categorizeFoodIntake(input: CategorizeFoodIntakeInput): Promise<CategorizeFoodIntakeOutput> {
  return categorizeFoodIntakeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'categorizeFoodIntakePrompt',
  input: {schema: CategorizeFoodIntakeInputSchema},
  output: {schema: CategorizeFoodIntakeOutputSchema},
  prompt: `You are a nutrition expert. You will categorize the user's meal into its main nutrient components: carbs, protein, and fat. Provide an estimated amount for each.

Meal Description: {{{mealDescription}}}

Nutrient Breakdown:
`, config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const categorizeFoodIntakeFlow = ai.defineFlow(
  {
    name: 'categorizeFoodIntakeFlow',
    inputSchema: CategorizeFoodIntakeInputSchema,
    outputSchema: CategorizeFoodIntakeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
