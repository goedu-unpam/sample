'use server';
/**
 * @fileOverview A Genkit flow for recommending personalized learning resources to students.
 *
 * - suggestLearningResources - A function that handles the learning resource recommendation process.
 * - SuggestLearningResourcesInput - The input type for the suggestLearningResources function.
 * - SuggestLearningResourcesOutput - The return type for the suggestLearningResources function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SuggestLearningResourcesInputSchema = z.object({
  currentModuleTitle: z.string().describe('The title of the current learning module the student is engaged with.'),
  currentModuleDescription: z.string().describe('A brief description of the current learning module, including its main topics and objectives.'),
  studentPerformanceSummary: z.string().describe('A summary of the student\'s performance and progress within this module. Examples: "struggling with the advanced concepts of X", "excelling and looking for deeper dives into Y", "needs more practice on Z".'),
  learningStylePreference: z.string().optional().describe('The student\'s preferred learning style, if known (e.g., "visual learner", "auditory learner", "hands-on learner", "prefers reading").'),
});
export type SuggestLearningResourcesInput = z.infer<typeof SuggestLearningResourcesInputSchema>;

const LearningResourceSchema = z.object({
  title: z.string().describe('The title of the recommended learning resource.'),
  description: z.string().describe('A short description explaining what the resource covers.'),
  url: z.string().url().describe('The URL or link to access the learning resource.'),
  type: z.enum(['video', 'article', 'interactive exercise', 'book chapter', 'tutorial', 'podcast', 'quiz', 'other']).describe('The type of learning material.'),
  relevanceScore: z.number().int().min(1).max(5).describe('A score from 1 (least relevant) to 5 (most relevant) indicating how well this resource matches the student\'s needs.'),
  reasoning: z.string().describe('A brief explanation of why this resource is recommended for the student based on their performance and learning style.'),
});

const SuggestLearningResourcesOutputSchema = z.object({
  recommendations: z.array(LearningResourceSchema).describe('A list of personalized learning resource recommendations.'),
});
export type SuggestLearningResourcesOutput = z.infer<typeof SuggestLearningResourcesOutputSchema>;

export async function suggestLearningResources(input: SuggestLearningResourcesInput): Promise<SuggestLearningResourcesOutput> {
  return suggestLearningResourcesFlow(input);
}

const suggestLearningResourcesPrompt = ai.definePrompt({
  name: 'suggestLearningResourcesPrompt',
  input: { schema: SuggestLearningResourcesInputSchema },
  output: { schema: SuggestLearningResourcesOutputSchema },
  prompt: `You are an AI-powered educational assistant designed to recommend supplementary learning materials to students. Your goal is to help students deepen their understanding and explore topics further based on their current engagement, performance, and learning style.

Current Learning Module:
Title: {{{currentModuleTitle}}}
Description: {{{currentModuleDescription}}}

Student's Performance and Needs:
{{{studentPerformanceSummary}}}

Student's Preferred Learning Style (if available):
{{{learningStylePreference}}}

Based on the above information, suggest a list of 3-5 diverse learning resources (e.g., videos, articles, interactive exercises) that would be most beneficial to the student. For each recommendation, provide its title, a brief description, a URL (even a placeholder if a real one isn't known, e.g., 'https://example.com/resource'), the type of resource, a relevance score (1-5), and a concise reasoning for the recommendation.`,
});

const suggestLearningResourcesFlow = ai.defineFlow(
  {
    name: 'suggestLearningResourcesFlow',
    inputSchema: SuggestLearningResourcesInputSchema,
    outputSchema: SuggestLearningResourcesOutputSchema,
  },
  async (input) => {
    const { output } = await suggestLearningResourcesPrompt(input);
    return output!;
  }
);
