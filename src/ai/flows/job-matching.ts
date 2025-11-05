// src/ai/flows/job-matching.ts
'use server';
/**
 * @fileOverview Implements AI-powered job matching specific to Pakistani job market.
 *
 * - jobMatching - A function that performs job matching using AI.
 * - JobMatchingInput - The input type for the jobMatching function.
 * - JobMatchingOutput - The return type for the jobMatching function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const JobMatchingInputSchema = z.object({
  jobSeekerProfile: z.string().describe('Comprehensive profile of the job seeker including skills, experience, and preferences.'),
  jobDescription: z.string().describe('Description of the hidden job opportunity.'),
  pakistanSpecificData: z.string().optional().describe('Optional: Any Pakistan-specific data relevant to the job matching process, e.g., industry trends, location specifics.'),
});
export type JobMatchingInput = z.infer<typeof JobMatchingInputSchema>;

const JobMatchingOutputSchema = z.object({
  matchScore: z.number().describe('A score indicating the relevance of the job opportunity to the job seeker (0-100).'),
  reasons: z.string().describe('Explanation of why the job opportunity is a good or bad match for the job seeker.'),
});
export type JobMatchingOutput = z.infer<typeof JobMatchingOutputSchema>;

export async function jobMatching(input: JobMatchingInput): Promise<JobMatchingOutput> {
  return jobMatchingFlow(input);
}

const jobMatchingPrompt = ai.definePrompt({
  name: 'jobMatchingPrompt',
  input: {schema: JobMatchingInputSchema},
  output: {schema: JobMatchingOutputSchema},
  prompt: `You are an AI-powered job matching expert specializing in the Pakistani job market. Given a job seeker's profile and a job description, determine the suitability of the job for the candidate.

Job Seeker Profile: {{{jobSeekerProfile}}}

Job Description: {{{jobDescription}}}

Pakistan-Specific Data (if available): {{{pakistanSpecificData}}}

Provide a match score (0-100) and explain your reasoning, highlighting relevant skills, experience, and preferences. Consider any Pakistan-specific context provided.
`,
});

const jobMatchingFlow = ai.defineFlow(
  {
    name: 'jobMatchingFlow',
    inputSchema: JobMatchingInputSchema,
    outputSchema: JobMatchingOutputSchema,
  },
  async input => {
    const {output} = await jobMatchingPrompt(input);
    return output!;
  }
);
