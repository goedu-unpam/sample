'use server';
/**
 * @fileOverview An AI agent that analyzes student performance, identifies weaknesses, and suggests review topics.
 *
 * - analyzeStudentPerformance - A function that handles the student performance analysis process.
 * - AnalyzeStudentPerformanceInput - The input type for the analyzeStudentPerformance function.
 * - AnalyzeStudentPerformanceOutput - The return type for the analyzeStudentPerformance function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AnalyzeStudentPerformanceInputSchema = z.object({
  studentName: z.string().describe('The name of the student.'),
  courseName: z.string().describe('The name of the course.'),
  assessments: z.array(
    z.object({
      name: z.string().describe('The name of the assignment or quiz.'),
      type: z.enum(['assignment', 'quiz']).describe('The type of assessment.'),
      score: z.number().min(0).max(100).describe('The student\u0027s score on the assessment (0-100).'),
      maxScore: z.number().min(1).describe('The maximum possible score for the assessment.'),
      topics: z.array(z.string()).describe('List of topics covered in this assessment.'),
    })
  ).describe('A list of completed assignments and quizzes with scores and covered topics.'),
  previousRecommendations: z.string().optional().describe('Any previous AI recommendations or notes for context.'),
});
export type AnalyzeStudentPerformanceInput = z.infer<typeof AnalyzeStudentPerformanceInputSchema>;

const AnalyzeStudentPerformanceOutputSchema = z.object({
  overallFeedback: z.string().describe('General feedback on the student\u0027s performance.'),
  areasOfWeakness: z.array(z.string()).describe('Specific topics or concepts where the student has shown weakness.'),
  suggestedReviewTopics: z.array(z.string()).describe('Actionable list of topics for the student to review.'),
  personalizedAdvice: z.string().describe('Personalized advice and strategies for improvement.'),
});
export type AnalyzeStudentPerformanceOutput = z.infer<typeof AnalyzeStudentPerformanceOutputSchema>;

export async function analyzeStudentPerformance(input: AnalyzeStudentPerformanceInput): Promise<AnalyzeStudentPerformanceOutput> {
  return analyzeStudentPerformanceFlow(input);
}

const AnalyzeStudentPerformancePromptInputSchema = z.object({
  studentName: z.string(),
  courseName: z.string(),
  formattedPerformanceData: z.string().describe('A pre-formatted string containing all assessment data.'),
  previousRecommendations: z.string().optional().describe('Any previous AI recommendations or notes for context.'),
});

const prompt = ai.definePrompt({
  name: 'analyzeStudentPerformancePrompt',
  input: { schema: AnalyzeStudentPerformancePromptInputSchema },
  output: { schema: AnalyzeStudentPerformanceOutputSchema },
  prompt: `You are an intelligent educational AI assistant designed to help students improve their learning.
Your task is to analyze a student's performance in a course based on their assessment scores and identify areas of weakness, then suggest specific topics for review and provide personalized advice.

Student Name: {{{studentName}}}
Course Name: {{{courseName}}}

{{{formattedPerformanceData}}}

{{#if previousRecommendations}}
Previous Recommendations/Context: {{{previousRecommendations}}}
{{/if}}

Based on the provided data, please analyze the student's performance, identify specific areas of weakness, suggest topics for review, and offer personalized advice for improvement. Ensure the output is formatted as a JSON object matching the AnalyzeStudentPerformanceOutputSchema.

Here's an example of how you can structure the output:
{
  "overallFeedback": "Your overall performance in {{courseName}} is good, but there are some areas where you could improve.",
  "areasOfWeakness": ["Algebraic Equations", "Geometry Proofs"],
  "suggestedReviewTopics": ["Review solving linear equations", "Practice geometric postulates"],
  "personalizedAdvice": "Focus on practicing more problem sets related to algebra and geometry. Consider reviewing specific lecture notes or supplementary materials on these topics. Don't hesitate to ask your teacher for clarification if needed."
}`,
});

const analyzeStudentPerformanceFlow = ai.defineFlow(
  {
    name: 'analyzeStudentPerformanceFlow',
    inputSchema: AnalyzeStudentPerformanceInputSchema,
    outputSchema: AnalyzeStudentPerformanceOutputSchema,
  },
  async (input) => {
    let formattedPerformanceData = '';
    if (input.assessments && input.assessments.length > 0) {
      formattedPerformanceData = 'Student\'s Performance Data:\n';
      input.assessments.forEach(assessment => {
        const percentage = (assessment.score / assessment.maxScore * 100).toFixed(0);
        formattedPerformanceData += `- ${assessment.type} "${assessment.name}": Score ${assessment.score} out of ${assessment.maxScore} (${percentage}%). Topics: ${assessment.topics.join(', ')}\n`;
      });
    } else {
      formattedPerformanceData = 'No assessment data provided.';
    }

    const promptInput = {
      studentName: input.studentName,
      courseName: input.courseName,
      formattedPerformanceData: formattedPerformanceData,
      previousRecommendations: input.previousRecommendations,
    };

    const { output } = await prompt(promptInput);
    return output!;
  }
);
