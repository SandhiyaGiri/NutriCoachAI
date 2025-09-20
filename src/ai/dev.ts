import { config } from 'dotenv';
config();

import '@/ai/flows/meal-plan-generation.ts';
import '@/ai/flows/food-intake-categorization.ts';
import '@/ai/flows/interrupt-agent-q-and-a.ts';
import '@/ai/flows/cgm-readings-retrieval.ts';
import '@/ai/flows/text-to-speech.ts';
