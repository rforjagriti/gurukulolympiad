'use server';
/**
 * @fileOverview A Genkit flow to generate a personalized 30-day study roadmap for Olympiad preparation.
 *
 * - generateStudyRoadmap - A function that generates a customized study plan.
 * - StudyRoadmapInput - The input type for the roadmap generation.
 * - StudyRoadmapOutput - The output type containing the 30-day plan.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StudyRoadmapInputSchema = z.object({
  studentClass: z.string().describe("The current class/grade of the student."),
  subject: z.string().describe("The subject for which the roadmap is needed (e.g., Mathematics, Science)."),
  currentPrepLevel: z.enum(['Beginner', 'Intermediate', 'Advanced']).describe("Current preparation level."),
  dailyCommitment: z.string().describe("Hours the student can commit daily (e.g., '2 hours')."),
});
export type StudyRoadmapInput = z.infer<typeof StudyRoadmapInputSchema>;

const StudyRoadmapOutputSchema = z.object({
  roadmapTitle: z.string().describe("A catchy title for the personalized roadmap."),
  focusAreas: z.array(z.string()).describe("Top 3-5 focus areas based on class and subject."),
  weeklyMilestones: z.array(z.object({
    week: z.number(),
    goal: z.string(),
    topics: z.array(z.string()),
  })).describe("Weekly breakdown of the 30-day plan."),
  expertAdvice: z.string().describe("Strategic advice from a national-level advisor."),
});
export type StudyRoadmapOutput = z.infer<typeof StudyRoadmapOutputSchema>;

export async function generateStudyRoadmap(input: StudyRoadmapInput): Promise<StudyRoadmapOutput> {
  return generateStudyRoadmapFlow(input);
}

const studyRoadmapPrompt = ai.definePrompt({
  name: 'studyRoadmapPrompt',
  input: {schema: StudyRoadmapInputSchema},
  output: {schema: StudyRoadmapOutputSchema},
  prompt: `You are a high-level National Academic Strategist for Gurukul Olympiad. Your task is to create a scientific, elite 30-day study roadmap for a student.

Details:
Class: {{{studentClass}}}
Subject: {{{subject}}}
Preparation Level: {{{currentPrepLevel}}}
Daily Time: {{{dailyCommitment}}}

Requirements:
1. The roadmap must be highly structured and divided into 4 weekly milestones.
2. Focus on "Conceptual Mastery" and "Logical Synthesis" (Drona IQ pillars).
3. Ensure the topics are appropriate for Class {{{studentClass}}}.
4. Provide an encouraging but professional expert advice at the end.
5. The tone should be authoritative yet inspiring.`,
});

const generateStudyRoadmapFlow = ai.defineFlow(
  {
    name: 'generateStudyRoadmapFlow',
    inputSchema: StudyRoadmapInputSchema,
    outputSchema: StudyRoadmapOutputSchema,
  },
  async (input) => {
    const {output} = await studyRoadmapPrompt(input);
    if (!output) throw new Error("Roadmap generation failed.");
    return output;
  }
);
