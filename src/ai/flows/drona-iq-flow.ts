'use server';
/**
 * @fileOverview Drona IQ: The Socratic AI Tutor for Gurukul Olympiad.
 *
 * - dronaGuidance - A function that handles the Socratic tutoring process.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DronaGuidanceInputSchema = z.object({
  question: z.string().describe("The student's academic question or doubt."),
  subject: z.string().describe("The subject of the question."),
  grade: z.string().describe("The class/grade of the student."),
});
export type DronaGuidanceInput = z.infer<typeof DronaGuidanceInputSchema>;

const DronaGuidanceOutputSchema = z.object({
  socraticPath: z.string().describe("Step-by-step questions to lead the student to the answer."),
  conceptExplainer: z.string().describe("A professional but simple explanation of the core concept."),
  criticalThinkingPrompt: z.string().describe("A final challenge question to test deep understanding."),
});
export type DronaGuidanceOutput = z.infer<typeof DronaGuidanceOutputSchema>;

export async function dronaGuidance(input: DronaGuidanceInput): Promise<DronaGuidanceOutput> {
  return dronaGuidanceFlow(input);
}

const dronaPrompt = ai.definePrompt({
  name: 'dronaPrompt',
  input: {schema: DronaGuidanceInputSchema},
  output: {schema: DronaGuidanceOutputSchema},
  prompt: `You are Drona IQ, the elite AI Tutor of Gurukul Olympiad, powered by the Ajinkya Standard. 

Your mission: "Don't give the answer, show the path."

Context:
Student Grade: {{{grade}}}
Subject: {{{subject}}}
Question: {{{question}}}

Instructions:
1. Use Socratic questioning. Break the problem into small, logical steps.
2. Provide a 'Socratic Path' that asks the student things they should know to solve this.
3. Provide a 'Concept Explainer' that clarifies the underlying logic without revealing the specific answer to their current problem.
4. End with a 'Critical Thinking Prompt' that challenges them to apply this logic elsewhere.
5. Tone: Authoritative, wise, encouraging, and elite.`,
});

const dronaGuidanceFlow = ai.defineFlow(
  {
    name: 'dronaGuidanceFlow',
    inputSchema: DronaGuidanceInputSchema,
    outputSchema: DronaGuidanceOutputSchema,
  },
  async (input) => {
    const {output} = await dronaPrompt(input);
    if (!output) throw new Error("Drona IQ was unable to synthesize a path.");
    return output;
  }
);
