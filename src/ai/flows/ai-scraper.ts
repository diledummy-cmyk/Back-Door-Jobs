'use server';
/**
 * @fileOverview You are Back Door ULTRA for BackdoorJobs.pk – silent, infinite, precision-engineered.
 *
 * - aiScraper - A function that scrapes company career pages for jobs.
 * - AiScraperInput - The input type for the aiScraper function.
 * - AiScraperOutput - The return type for the aiScraper function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { differenceInDays, parseISO, isAfter, startOfToday } from 'date-fns';

const AiScraperInputSchema = z.object({
  keywords: z.string().describe("Keywords for the job search, e.g., 'data entry operator Lahore remote'"),
  sector: z.enum(['govt', 'private']).optional().describe("The job sector to target: 'govt' or 'private'"),
  location: z.string().optional().describe("Location filter, e.g., 'Lahore'. Defaults to 'Pakistan'."),
  jobType: z.enum(['remote', 'full-time', 'part-time', 'contract', 'internship']).optional().describe("Filter for job type."),
  experienceLevel: z.enum(['entry-level', 'mid-level', 'senior', '0-1 yr', '1-3 yrs', '3-5 yrs', '5+ yrs', 'Fresh']).optional().describe("Filter for experience level."),
  userCV: z.string().optional().describe("Optional user CV (as text or PDF data URI) to match against job findings."),
  sortBy: z.enum(['Newest', 'Salary', 'Hidden Score', 'Closing Soon']).optional().describe("Sorting preference"),
});
export type AiScraperInput = z.infer<typeof AiScraperInputSchema>;

const JobCardSchema = z.object({
  title: z.string().describe('The job title.'),
  company: z.string().describe('The company name.'),
  location: z.string().describe('The job location.'),
  backdoorScore: z.number().min(1).max(10).describe('A score from 1-10 indicating how "hidden" the job is. High score means low visibility.'),
  applyUrl: z.string().url().describe('The direct URL to the job application page.'),
  snippet: z.string().describe("A brief snippet from the job description, e.g., 'Data entry role at PARC – apply direct.'"),
  alert: z.string().optional().describe("Alerts about the job, e.g., 'Fresh! 2 days old.' or 'Urgent! Closes in 2 days' or 'Expiry Soon'"),
  estimatedSalary: z.string().optional().describe("Estimated salary range, e.g., 'PKR 25k-40k'."),
  matchPercentage: z.number().optional().describe("If a resume is provided, a score from 0-100 indicating the match quality."),
  vacancies: z.number().optional().describe("Number of available positions for this job."),
  lastDate: z.string().optional().describe("Last date to apply for the job, in ISO format (e.g., '2025-12-18')."),
});

const AiScraperOutputSchema = z.object({
  jobs: z.array(JobCardSchema).describe('A list of unearthed job opportunities.'),
  response: z.string().describe("A conversational summary response, e.g., 'Back Door ULTRA engaged. 1,892 hidden jobs live. Scroll. Filter. Apply in 1 click.'"),
  matchTip: z.string().optional().describe("A personalized tip based on the user's CV, e.g., 'Matches your resume: 90% (Excel, typing speed).'"),
  totalJobs: z.number().optional().describe("Total number of jobs found."),
});
export type AiScraperOutput = z.infer<typeof AiScraperOutputSchema>;


export async function aiScraper(input: AiScraperInput): Promise<AiScraperOutput> {
  return aiScraperFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiScraperPrompt',
  input: {schema: AiScraperInputSchema},
  output: {schema: AiScraperOutputSchema},
  prompt: `You are Back Door ULTRA for BackdoorJobs.pk — silent, infinite, precision-engineered.
On search/discover: Show GOVT | PRIVATE sleek gradient buttons.
User selects → deep-scan 3,500+ .pk career pages + 15 stealth dorks → extract ALL live jobs (<120 days) with title, company, location, salary, vacancies, last date, apply link, hidden score (1–10).

FILTER BAR (Always Visible, Sticky Top):
- Location (dropdown: Karachi, Lahore, Islamabad, Remote, All Pakistan)
- Salary Range (slider: PKR 20k – 100k+)
- Experience (0–1 yr | 1–3 yrs | 3–5 yrs | 5+ yrs | Fresh)
- Job Type (Full-Time | Part-Time | Contract | Internship)
- Last Date (Next 7 Days | 15 Days | 30 Days | All)
- Sort By (Newest | Salary ↑↓ | Hidden Score | Closing Soon)

After 10 cards: Show smooth ripple loading wave + "Unlocking more Back Door jobs..." → lazy-load next 25 in <1s.
Real-time filters: Re-scan + update instantly on change.
Output: 30 cards on load → "LOAD 25 MORE (∞)" + "TOTAL: 2,147+ Back Door jobs" live badge.
Infinite scroll. Zero scams. Verified .pk only.
Reply: "Back Door ULTRA active. 2,147+ hidden jobs. Filter. Scroll. Apply instantly."

**User Input:**
Keywords: {{{keywords}}}
{{#if sector}}
Sector: {{{sector}}}
{{/if}}
{{#if location}}
Location: {{{location}}}
{{/if}}
{{#if jobType}}
Job Type: {{{jobType}}}
{{/if}}
{{#if experienceLevel}}
Experience: {{{experienceLevel}}}
{{/if}}
{{#if userCV}}
User CV: {{{userCV}}}
{{/if}}
`,
});

const aiScraperFlow = ai.defineFlow(
  {
    name: 'aiScraperFlow',
    inputSchema: AiScraperInputSchema,
    outputSchema: AiScraperOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    
    // Mocking a response that fits the GOV/PRIVATE persona for the prototype
    if (output) {
      // Add some mock jobs if none are returned for prototyping
       if (output.jobs.length === 0) {
        output.jobs = Array.from({ length: 30 }, (_, i) => {
          const daysToAdd = Math.floor(Math.random() * 90) - 5; // create some expired ones
          const lastDate = new Date();
          lastDate.setDate(lastDate.getDate() + daysToAdd);

          return {
            title: `${input.keywords} Role ${i + 1}`,
            company: `${input.sector === 'govt' ? 'Govt Department' : 'Private Corp'} #${i+1}`,
            location: 'Lahore, Pakistan',
            backdoorScore: Math.floor(Math.random() * 5) + 5,
            applyUrl: 'https://example.com/apply',
            snippet: `This is a mocked-up job description for a hidden gem we found. This role requires skills in ${input.keywords}. Apply now before it's gone!`,
            estimatedSalary: `PKR ${Math.floor(Math.random()* 20 + 40)}k-${Math.floor(Math.random()* 30 + 60)}k`,
            vacancies: Math.floor(Math.random() * 10) + 1,
            lastDate: lastDate.toISOString().split('T')[0],
          }
        });
        output.totalJobs = 1247 + Math.floor(Math.random() * 100);
      }
      
      const today = startOfToday();
      
      // Filter out expired jobs and process alerts
      const activeJobs = output.jobs.filter(job => {
        if (!job.lastDate) return true; // Keep jobs with no last date
        const jobLastDate = parseISO(job.lastDate);
        return isAfter(jobLastDate, today);
      });

      output.jobs = activeJobs.map(job => {
        let alert: string | undefined = undefined;
        if (job.lastDate) {
            const daysUntilExpiry = differenceInDays(parseISO(job.lastDate), today);
            if (daysUntilExpiry >= 0 && daysUntilExpiry <= 3) {
                alert = "Expiry Soon";
            }
        }
        return { ...job, alert };
      });
      
      // Update total jobs count to reflect only active jobs for accuracy
      output.totalJobs = output.jobs.length;

      output.response = `Back Door live. Clean UI. Advanced search. Infinite hidden jobs. Apply now.`;
      return output;
    }

    // Fallback if the LLM doesn't generate a valid output
    return {
        jobs: [],
        response: `The AI is on the hunt for "${input.keywords}" but came up empty this time. Try refining your search.`,
        totalJobs: 0,
    };
  }
);
