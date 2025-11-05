'use server';

import { jobMatching } from '@/ai/flows/job-matching';
import { jobsData, userProfileData } from '@/lib/data.tsx';
import type { JobMatch, Job } from '@/lib/types';

// In a real app, you would fetch jobs from a database.
// Here we'll just use a subset of our mock data.
// Reduced from 3 to 1 to avoid hitting API rate limits.
const jobsToMatch: Job[] = jobsData.slice(0, 1);

export async function getJobMatches(): Promise<JobMatch[]> {
  const jobSeekerProfile = `
    Skills: ${userProfileData.skills}
    Experience: ${userProfileData.experience}
    Summary: ${userProfileData.summary}
  `;

  const matchPromises = jobsToMatch.map(async (job) => {
    try {
      const jobDescription = `
        Title: ${job.title}
        Company: ${job.company}
        Description: ${job.description}
      `;

      const result = await jobMatching({
        jobSeekerProfile,
        jobDescription,
        pakistanSpecificData: 'Candidate is based in Pakistan. Consider local market trends and salary expectations if possible.',
      });

      return {
        job,
        matchScore: result.matchScore,
        reasons: result.reasons,
      };
    } catch (error) {
      console.error(`Failed to get match for job ${job.id}:`, error);
      // Return a null or a default error state if a single match fails
      // For this demo, we'll filter them out.
      return null;
    }
  });

  const results = await Promise.all(matchPromises);
  
  // Filter out any null results from failed API calls and sort by score
  return results
    .filter((match): match is JobMatch => match !== null)
    .sort((a, b) => b.matchScore - a.matchScore);
}
