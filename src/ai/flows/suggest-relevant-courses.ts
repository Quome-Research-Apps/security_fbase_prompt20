'use server';

/**
 * @fileOverview An AI agent that suggests relevant courses to a student based on their academic history and remaining degree requirements.
 *
 * - suggestRelevantCourses - A function that suggests courses to the student.
 * - SuggestRelevantCoursesInput - The input type for the suggestRelevantCourses function.
 * - SuggestRelevantCoursesOutput - The return type for the suggestRelevantCourses function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRelevantCoursesInputSchema = z.object({
  academicHistory: z
    .string()
    .describe(
      'A summary of the student\'s academic history, including completed courses and grades.'
    ),
  remainingRequirements: z
    .string()
    .describe(
      'A description of the student\'s remaining degree requirements.'
    ),
  major: z.string().describe('The student\'s declared major.'),
});
export type SuggestRelevantCoursesInput = z.infer<
  typeof SuggestRelevantCoursesInputSchema
>;

const SuggestRelevantCoursesOutputSchema = z.object({
  suggestedCourses: z
    .array(z.string())
    .describe(
      'A list of course codes that are relevant to the student\'s academic history and remaining degree requirements.'
    ),
  reasoning: z
    .string()
    .describe(
      'Explanation of why these courses are suggested based on their remaining degree requirements and academic history.'
    ),
});
export type SuggestRelevantCoursesOutput = z.infer<
  typeof SuggestRelevantCoursesOutputSchema
>;

export async function suggestRelevantCourses(
  input: SuggestRelevantCoursesInput
): Promise<SuggestRelevantCoursesOutput> {
  return suggestRelevantCoursesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRelevantCoursesPrompt',
  input: {schema: SuggestRelevantCoursesInputSchema},
  output: {schema: SuggestRelevantCoursesOutputSchema},
  prompt: `You are a helpful academic advisor. A student with the following major: {{{major}}}, has the following academic history: {{{academicHistory}}}. They still need to fulfill the following degree requirements: {{{remainingRequirements}}}. Based on this information, suggest a list of courses that would be relevant to the student and explain why you are suggesting them. Return the suggested courses as a list of course codes.

Here's the format of the output:
{
  "suggestedCourses": ["CourseCode1", "CourseCode2", ...],
    "reasoning": "Explanation of why these courses are suggested based on their remaining degree requirements and academic history."
}
`,
});

const suggestRelevantCoursesFlow = ai.defineFlow(
  {
    name: 'suggestRelevantCoursesFlow',
    inputSchema: SuggestRelevantCoursesInputSchema,
    outputSchema: SuggestRelevantCoursesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
