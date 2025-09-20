'use server';

/**
 * @fileOverview Meal plan generation flow using AI.
 *
 * - generateMealPlan - A function that generates a meal plan.
 * - MealPlanInput - The input type for the generateMealPlan function.
 * - MealPlanOutput - The return type for the generateMealPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { getAuthenticatedUser } from '@/services/user';

const MealPlanInputSchema = z.object({
  dietaryPreference: z
    .string()
    .optional()
    .describe('The dietary preference of the user (e.g., vegetarian, vegan, gluten-free).'),
  medicalConditions: z
    .string()
    .describe('The medical conditions of the user (e.g., diabetes, high blood pressure).'),
  mood: z.string().describe('The current mood of the user (e.g., happy, sad, excited).'),
  cgmData: z
    .string()
    .describe(
      'The latest CGM data of the user, including glucose reading and timestamp.'
    ),
});
export type MealPlanInput = z.infer<typeof MealPlanInputSchema>;

const MealPlanOutputSchema = z.object({
  mealPlan: z
    .string()
    .describe('A personalized 3-meal plan based on the user input.'),
});
export type MealPlanOutput = z.infer<typeof MealPlanOutputSchema>;

export async function generateMealPlan(input: MealPlanInput): Promise<MealPlanOutput> {
  return mealPlanFlow(input);
}

const mealPlanPrompt = ai.definePrompt({
  name: 'mealPlanPrompt',
  input: {schema: z.object({
    ...MealPlanInputSchema.shape,
    finalDietaryPreference: z.string(),
  })},
  output: {schema: MealPlanOutputSchema},
  prompt: `You are a registered dietitian. Generate a personalized 3-meal plan for the user based on the following information:

Dietary preference: {{{finalDietaryPreference}}}
Medical conditions: {{{medicalConditions}}}
Current mood: {{{mood}}}
CGM data: {{{cgmData}}}

The meal plan should be tailored to the user's specific needs and preferences, and it should be healthy and balanced. Output the plan directly without surrounding text.`,
});

const mealPlanFlow = ai.defineFlow(
  {
    name: 'mealPlanFlow',
    inputSchema: MealPlanInputSchema,
    outputSchema: MealPlanOutputSchema,
  },
  async input => {
    const user = await getAuthenticatedUser();
    const finalDietaryPreference = input.dietaryPreference || user?.dietaryPreference || 'Anything';
    
    const {output} = await mealPlanPrompt({...input, finalDietaryPreference});
    return output!;
  }
);
