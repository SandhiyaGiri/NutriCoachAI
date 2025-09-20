'use server';

import {
  generateMealPlan,
  type MealPlanInput,
} from '@/ai/flows/meal-plan-generation';
import {
  categorizeFoodIntake,
  type CategorizeFoodIntakeInput,
} from '@/ai/flows/food-intake-categorization';
import {
  answerGeneralQuery,
  type AnswerGeneralQueryInput,
} from '@/ai/flows/interrupt-agent-q-and-a';
import {
  getCgmReadings,
  type GetCgmReadingsInput,
} from '@/ai/flows/cgm-readings-retrieval';
import {
  textToSpeech,
  type TextToSpeechInput
} from '@/ai/flows/text-to-speech';


export async function generateMealPlanAction(input: MealPlanInput) {
  try {
    const result = await generateMealPlan(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to generate meal plan.' };
  }
}

export async function categorizeFoodIntakeAction(
  input: CategorizeFoodIntakeInput
) {
  try {
    const result = await categorizeFoodIntake(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to categorize food intake.' };
  }
}

export async function answerGeneralQueryAction(input: AnswerGeneralQueryInput) {
  try {
    const result = await answerGeneralQuery(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to answer the question.' };
  }
}

export async function getCgmReadingsAction(input: GetCgmReadingsInput) {
    try {
      const result = await getCgmReadings(input);
      return { success: true, data: result };
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      return { success: false, error: `Failed to retrieve CGM readings: ${errorMessage}` };
    }
}

export async function textToSpeechAction(input: TextToSpeechInput) {
    try {
        const result = await textToSpeech(input);
        return { success: true, data: result };
    } catch (e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
        return { success: false, error: `Failed to generate speech: ${errorMessage}` };
    }
}
