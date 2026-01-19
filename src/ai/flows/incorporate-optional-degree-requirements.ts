'use server';
/**
 * @fileOverview Determines whether optional degree requirements should be incorporated into a student's degree audit.
 *
 * - shouldIncorporateOptionalRequirements - A function that decides whether to incorporate optional requirements.
 * - IncorporateOptionalRequirementsInput - The input type for the shouldIncorporateOptionalRequirements function.
 * - IncorporateOptionalRequirementsOutput - The return type for the shouldIncorporateOptionalRequirements function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IncorporateOptionalRequirementsInputSchema = z.object({
  studentMajor: z.string().describe('The student\u2019s declared major.'),
  studentMinor: z.string().describe('The student\u2019s declared minor, if any.'),
  plannedCourses: z.string().describe('A list of courses the student plans to take.'),
  completedCourses: z.string().describe('A list of courses the student has already completed.'),
  optionalRequirements: z.string().describe('A description of the optional degree requirements.'),
});

export type IncorporateOptionalRequirementsInput = z.infer<typeof IncorporateOptionalRequirementsInputSchema>;

const IncorporateOptionalRequirementsOutputSchema = z.object({
  shouldIncorporate: z.boolean().describe('Whether or not the optional requirements should be incorporated into the degree audit.'),
  reason: z.string().describe('The reason for the decision.'),
});

export type IncorporateOptionalRequirementsOutput = z.infer<typeof IncorporateOptionalRequirementsOutputSchema>;

export async function shouldIncorporateOptionalRequirements(
  input: IncorporateOptionalRequirementsInput
): Promise<IncorporateOptionalRequirementsOutput> {
  return incorporateOptionalRequirementsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'incorporateOptionalRequirementsPrompt',
  input: {schema: IncorporateOptionalRequirementsInputSchema},
  output: {schema: IncorporateOptionalRequirementsOutputSchema},
  prompt: `You are an academic advisor who is helping a student plan their degree.

You will be provided with information about the student's major, minor (if any), planned courses, completed courses, and optional degree requirements.

Based on this information, you must decide whether the optional requirements should be incorporated into the student's degree audit.

Consider the student's academic goals and the likelihood of them completing the optional requirements.

Respond with whether the optional requirements should be incorporated, and the reasoning behind your decision.

Student Major: {{{studentMajor}}}
Student Minor: {{{studentMinor}}}
Planned Courses: {{{plannedCourses}}}
Completed Courses: {{{completedCourses}}}
Optional Requirements: {{{optionalRequirements}}}

Output:
incorporate: <true|false>
reason: <reasoning> `,
});

const incorporateOptionalRequirementsFlow = ai.defineFlow(
  {
    name: 'incorporateOptionalRequirementsFlow',
    inputSchema: IncorporateOptionalRequirementsInputSchema,
    outputSchema: IncorporateOptionalRequirementsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
