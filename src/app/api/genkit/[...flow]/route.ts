import {nextGenkit} from '@genkit-ai/next';
import '@/ai/flows/meal-plan-generation';
import '@/ai/flows/food-intake-categorization';
import '@/ai/flows/interrupt-agent-q-and-a';
import '@/ai/flows/cgm-readings-retrieval';

export const {POST} = nextGenkit();
