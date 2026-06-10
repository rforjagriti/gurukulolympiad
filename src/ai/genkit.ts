
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

/**
 * The Ajinkya Intelligence Engine
 * Configured for 2026 National Authority
 */
export const ai = genkit({
  plugins: [
    googleAI({
      apiKey: process.env.GEMINI_API_KEY || 'AIzaSy_DUMMY_SIMULATION_KEY'
    })
  ],
  model: 'googleai/gemini-2.5-flash',
});
