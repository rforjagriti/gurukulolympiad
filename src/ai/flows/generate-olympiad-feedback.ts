'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating personalized student performance feedback after an Olympiad.
 *
 * - generateOlympiadFeedback - A function that generates personalized performance reports.
 * - OlympiadPerformanceInput - The input type for the generateOlympiadFeedback function.
 * - OlympiadFeedbackOutput - The return type for the generateOlympiadFeedback function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const OlympiadPerformanceInputSchema = z.object({
  studentName: z.string().describe("The name of the student."),
  olympiadName: z.string().describe("The name of the Olympiad (e.g., 'Mathematics Olympiad', 'Science Olympiad')."),
  examDate: z.string().describe("The date the Olympiad was taken (e.g., '2024-03-15')."),
  score: z.number().describe("The student's score in the Olympiad."),
  maxScore: z.number().describe("The maximum possible score for the Olympiad."),
  percentageScore: z.number().describe("The student's score as a percentage (0-100)."),
  correctAnswers: z.number().describe("The number of questions answered correctly."),
  incorrectAnswers: z.number().describe("The number of questions answered incorrectly."),
  unattemptedQuestions: z.number().describe("The number of questions not attempted."),
  topicPerformance: z.array(
    z.object({
      topic: z.string().describe("The name of the topic (e.g., 'Algebra', 'Physics Fundamentals')."),
      score: z.number().describe("Score obtained in this topic."),
      maxScore: z.number().describe("Maximum score for this topic."),
    })
  ).describe("An array detailing the student's performance in different topics."),
  difficultyPerformance: z.object({
    easy: z.object({
      correct: z.number().describe("Number of easy questions answered correctly."),
      total: z.number().describe("Total number of easy questions."),
    }),
    medium: z.object({
      correct: z.number().describe("Number of medium questions answered correctly."),
      total: z.number().describe("Total number of medium questions."),
    }),
    hard: z.object({
      correct: z.number().describe("Number of hard questions answered correctly."),
      total: z.number().describe("Total number of hard questions."),
    }),
  }).describe("Performance breakdown by question difficulty."),
});
export type OlympiadPerformanceInput = z.infer<typeof OlympiadPerformanceInputSchema>;

const OlympiadFeedbackOutputSchema = z.object({
  overallSummary: z.string().describe("A comprehensive summary of the student's overall performance."),
  strengths: z.array(z.string()).describe("A list of areas where the student performed exceptionally well."),
  weaknesses: z.array(z.string()).describe("A list of areas where the student showed a lower performance."),
  areasForImprovement: z.array(z.string()).describe("Specific topics or skills the student should focus on to improve."),
  personalizedStudyTips: z.string().describe("Detailed, actionable study tips tailored to the student's performance."),
  encouragementMessage: z.string().describe("A positive and encouraging message to motivate the student."),
});
export type OlympiadFeedbackOutput = z.infer<typeof OlympiadFeedbackOutputSchema>;

export async function generateOlympiadFeedback(input: OlympiadPerformanceInput): Promise<OlympiadFeedbackOutput> {
  return generateOlympiadFeedbackFlow(input);
}

const feedbackPrompt = ai.definePrompt({
  name: 'olympiadFeedbackPrompt',
  input: { schema: OlympiadPerformanceInputSchema },
  output: { schema: OlympiadFeedbackOutputSchema },
  prompt: `You are an expert educational advisor specializing in Olympiad competitions. Your task is to analyze a student's performance in an Olympiad and provide a personalized, constructive, and encouraging feedback report.

Here is the student's performance data:

Student Name: {{{studentName}}}
Olympiad Name: {{{olympiadName}}}
Exam Date: {{{examDate}}}

Score: {{{score}}} out of {{{maxScore}}} ({{percentageScore}}%)
Correct Answers: {{{correctAnswers}}}
Incorrect Answers: {{{incorrectAnswers}}}
Unattempted Questions: {{{unattemptedQuestions}}}

Topic Performance:
{{#each topicPerformance}}
- {{topic}}: {{score}} / {{maxScore}}
{{/each}}

Difficulty Performance:
- Easy Questions: {{{difficultyPerformance.easy.correct}}} / {{{difficultyPerformance.easy.total}}} correct
- Medium Questions: {{{difficultyPerformance.medium.correct}}} / {{{difficultyPerformance.medium.total}}} correct
- Hard Questions: {{{difficultyPerformance.hard.correct}}} / {{{difficultyPerformance.hard.total}}} correct

Based on the data above, generate a detailed and personalized performance report highlighting:
1.  An overall summary of their performance.
2.  Specific strengths observed.
3.  Specific weaknesses identified.
4.  Actionable areas for improvement.
5.  Personalized study tips.
6.  An encouraging message.

Ensure the output strictly follows the JSON schema provided.
`,
});

const generateOlympiadFeedbackFlow = ai.defineFlow(
  {
    name: 'generateOlympiadFeedbackFlow',
    inputSchema: OlympiadPerformanceInputSchema,
    outputSchema: OlympiadFeedbackOutputSchema,
  },
  async (input) => {
    const { output } = await feedbackPrompt(input);
    if (!output) {
      throw new Error('Failed to generate Olympiad feedback.');
    }
    return output;
  }
);
