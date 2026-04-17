'use server';
/**
 * @fileOverview A Genkit flow that generates a personalized study plan for a student based on their input.
 *
 * - generatePersonalizedStudyPlan - A function that handles the study plan generation process.
 * - GeneratePersonalizedStudyPlanInput - The input type for the generatePersonalizedStudyPlan function.
 * - GeneratePersonalizedStudyPlanOutput - The return type for the generatePersonalizedStudyPlan function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GeneratePersonalizedStudyPlanInputSchema = z.object({
  courseTopic: z
    .string()
    .describe('The specific course or topic for which the study plan is needed.'),
  currentUnderstanding: z
    .string()
    .describe(
      "A description of the student's current knowledge level and understanding of the subject."
    ),
  performanceHistory: z
    .string()
    .describe(
      'Details about the student\'s past performance, such as recent grades, quiz scores, or areas of struggle.'
    ),
  learningGoals: z
    .string()
    .describe(
      'The student\'s specific goals for this course or topic, e.g., "Achieve an A", "Understand concepts deeply", "Prepare for an exam."'
    ),
});
export type GeneratePersonalizedStudyPlanInput = z.infer<
  typeof GeneratePersonalizedStudyPlanInputSchema
>;

const GeneratePersonalizedStudyPlanOutputSchema = z.object({
  studyPlan: z
    .array(
      z.object({
        topic: z
          .string()
          .describe('The specific sub-topic or module for this step in the study plan.'),
        description: z
          .string()
          .describe('A brief explanation of what needs to be learned or accomplished in this step.'),
        resources: z
          .array(z.string())
          .describe(
            'Suggested learning materials such as textbook chapters, video lectures, articles, or practice problem sets.'
          ),
        estimatedTimeHours: z
          .number()
          .describe('The estimated number of hours required to complete this study step.'),
        assessmentMethod: z
          .string()
          .describe(
            'How the student\'s understanding for this step will be assessed, e.g., "Self-test", "Practice quiz", "Complete problem set".'
          ),
      })
    )
    .describe('A detailed, step-by-step personalized study plan.'),
});
export type GeneratePersonalizedStudyPlanOutput = z.infer<
  typeof GeneratePersonalizedStudyPlanOutputSchema
>;

export async function generatePersonalizedStudyPlan(
  input: GeneratePersonalizedStudyPlanInput
): Promise<GeneratePersonalizedStudyPlanOutput> {
  return generatePersonalizedStudyPlanFlow(input);
}

const generateStudyPlanPrompt = ai.definePrompt({
  name: 'generateStudyPlanPrompt',
  input: { schema: GeneratePersonalizedStudyPlanInputSchema },
  output: { schema: GeneratePersonalizedStudyPlanOutputSchema },
  prompt: `You are an expert educational assistant specializing in creating personalized study plans. Your task is to generate a detailed and structured study plan for a student based on their input.

**Student Information:**
- Course/Topic: {{{courseTopic}}}
- Current Understanding: {{{currentUnderstanding}}}
- Performance History: {{{performanceHistory}}}
- Learning Goals: {{{learningGoals}}}

**Instructions:**
1.  Break down the course/topic into logical, sequential sub-topics or modules.
2.  For each sub-topic, provide a clear description of what the student needs to learn.
3.  Suggest a variety of learning resources that are relevant to the topic and the student's learning style (e.g., "Chapter X of [Course Textbook]", "Video series by [Instructor/Platform] on [Specific Concept]", "Online article: [Article Title]", "Practice problems from [Workbook/Website]").
4.  Estimate a reasonable number of hours the student should dedicate to each step.
5.  Propose a method for the student to assess their understanding or practice their skills after completing each step.
6.  The plan should be comprehensive and help the student achieve their stated learning goals, addressing any mentioned areas of struggle or building upon their current understanding.
7.  The output must be a JSON object following the specified schema exactly. Ensure all fields in the 'studyPlan' array objects are populated correctly.
`,
});

const generatePersonalizedStudyPlanFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedStudyPlanFlow',
    inputSchema: GeneratePersonalizedStudyPlanInputSchema,
    outputSchema: GeneratePersonalizedStudyPlanOutputSchema,
  },
  async (input) => {
    const { output } = await generateStudyPlanPrompt(input);
    return output!;
  }
);
