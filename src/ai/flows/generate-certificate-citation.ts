'use server';
/**
 * @fileOverview A Genkit flow to generate personalized merit-based citations for student award certificates.
 *
 * - generateCertificateCitation - A function that handles the generation of certificate citations.
 * - GenerateCertificateCitationInput - The input type for the generateCertificateCitation function.
 * - GenerateCertificateCitationOutput - The return type for the generateCertificateCitation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCertificateCitationInputSchema = z.object({
  studentName: z.string().describe("The full name of the student receiving the award."),
  competitionName: z.string().describe("The name of the competition (e.g., 'Mathematics Olympiad', 'Painting Olympiad')."),
  competitionCategory: z.string().describe("The category of the competition (e.g., 'Academic', 'Creative')."),
  achievement: z.string().describe("The specific achievement in the competition (e.g., 'First Place', 'Top 5%', 'Outstanding Creativity', 'Participation')."),
  performanceDetails: z.string().describe("Specific details about the student's performance or qualities demonstrated (e.g., 'demonstrated exceptional problem-solving skills', 'displayed remarkable artistic talent', 'showcased impressive knowledge')."),
  awardType: z.string().describe("The type of award being given (e.g., 'Gold Medal', 'Merit Certificate', 'Trophy')."),
  year: z.number().int().positive().describe("The year the competition was held."),
});
export type GenerateCertificateCitationInput = z.infer<typeof GenerateCertificateCitationInputSchema>;

const GenerateCertificateCitationOutputSchema = z.object({
  citation: z.string().describe("The personalized, merit-based citation for the award certificate."),
});
export type GenerateCertificateCitationOutput = z.infer<typeof GenerateCertificateCitationOutputSchema>;

export async function generateCertificateCitation(input: GenerateCertificateCitationInput): Promise<GenerateCertificateCitationOutput> {
  return generateCertificateCitationFlow(input);
}

const generateCertificateCitationPrompt = ai.definePrompt({
  name: 'generateCertificateCitationPrompt',
  input: {schema: GenerateCertificateCitationInputSchema},
  output: {schema: GenerateCertificateCitationOutputSchema},
  prompt: `You are an AI assistant specialized in crafting personalized and meaningful citations for student award certificates. Your goal is to generate unique, inspiring, and professional commendations that highlight the student's specific achievements and contributions in a competition.

Generate a concise and impactful citation for a student's award certificate based on the following details:

Student Name: {{{studentName}}}
Competition Name: {{{competitionName}}}
Competition Category: {{{competitionCategory}}}
Achievement: {{{achievement}}}
Performance Details: {{{performanceDetails}}}
Award Type: {{{awardType}}}
Year: {{{year}}}

The citation should be 1-2 sentences long, professional, and focus on the student's merit and the specific context of their achievement. Avoid generic phrases and instead aim for language that makes the award feel truly personal and significant. Start directly with the commendation, without an introductory phrase like 'This certificate is awarded to...' or 'For your achievement...'. It should be ready to be placed directly on a certificate.`,
});

const generateCertificateCitationFlow = ai.defineFlow(
  {
    name: 'generateCertificateCitationFlow',
    inputSchema: GenerateCertificateCitationInputSchema,
    outputSchema: GenerateCertificateCitationOutputSchema,
  },
  async (input) => {
    const {output} = await generateCertificateCitationPrompt(input);
    return output!;
  }
);
