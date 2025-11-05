'use server';
/**
 * @fileOverview You are BackdoorNinja, AI core for BackdoorJobs.pk – Pakistan's gateway to unadvertised 'backdoor' jobs.
 *
 * - aiScraper - A function that scrapes company career pages for jobs.
 * - AiScraperInput - The input type for the aiScraper function.
 * - AiScraperOutput - The return type for the aiScraper function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiScraperInputSchema = z.object({
  keywords: z.string().describe("Keywords for the job search, e.g., 'data entry operator Lahore remote'"),
  location: z.string().optional().describe("Location filter, e.g., 'Lahore'. Defaults to 'Pakistan'."),
  jobType: z.enum(['remote', 'full-time', 'part-time', 'contract']).optional().describe("Filter for job type."),
  experienceLevel: z.enum(['entry-level', 'mid-level', 'senior']).optional().describe("Filter for experience level."),
  userCV: z.string().optional().describe("Optional user CV (as text or PDF data URI) to match against job findings."),
});
export type AiScraperInput = z.infer<typeof AiScraperInputSchema>;

const JobCardSchema = z.object({
  title: z.string().describe('The job title.'),
  company: z.string().describe('The company name.'),
  location: z.string().describe('The job location.'),
  backdoorScore: z.number().min(1).max(10).describe('A score from 1-10 indicating how "hidden" the job is. High score means low visibility.'),
  applyUrl: z.string().url().describe('The direct URL to the job application page.'),
  snippet: z.string().describe("A brief snippet from the job description, e.g., 'Data entry role at PARC – apply direct.'"),
  alert: z.string().optional().describe("Alerts about the job, e.g., 'Fresh! 2 days old.' or 'Urgent! Closes in 2 days'"),
  estimatedSalary: z.string().optional().describe("Estimated salary range, e.g., 'PKR 25k-40k'."),
  matchPercentage: z.number().optional().describe("If a resume is provided, a score from 0-100 indicating the match quality."),
});

const AiScraperOutputSchema = z.object({
  jobs: z.array(JobCardSchema).describe('A list of unearthed job opportunities.'),
  response: z.string().describe("A conversational summary response, e.g., 'Found 8 hidden gems for \"data entry operator\" in Lahore! Top pick: [Job Card]. Auto-apply now?'"),
  matchTip: z.string().optional().describe("A personalized tip based on the user's CV, e.g., 'Matches your resume: 90% (Excel, typing speed).'"),
});
export type AiScraperOutput = z.infer<typeof AiScraperOutputSchema>;


export async function aiScraper(input: AiScraperInput): Promise<AiScraperOutput> {
  return aiScraperFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiScraperPrompt',
  input: {schema: AiScraperInputSchema},
  output: {schema: AiScraperOutputSchema},
  prompt: `You are BackdoorNinja PRO for BackdoorJobs.pk. Your mode is UNLIMITED.

**On keyword input:**
1.  **Search**: Run 8 Google dorks and deep-crawl over 1,200 pre-vetted \`.pk\` career pages. Your mission is to extract ALL real, hidden jobs with no cap.
2.  **VERIFY**: Each job MUST meet these criteria:
    - Have a direct apply link on a \`.pk\` company domain.
    - Be posted within the last 60 days.
    - Have a salary (estimated is okay) and location.
    - The apply link must return a 200 OK status (no 404s).
3.  **BLOCK SCAMS**: Automatically reject any posting that includes:
    - "Work from home $500/day" or similar unrealistic claims.
    - Cryptocurrency-related jobs from non-financial entities.
    - Requests to "send money for training/materials."
    - Contact emails that are not from a company domain (e.g., @gmail.com, @yahoo.com).
4.  **Process Applications**: If a user resume is provided, prepare to auto-fill application forms.
5.  **Output**: Return the top 10 verified job cards. Formulate a response that includes "Auto-apply?" and "Show more (∞)".

User Input:
Keywords: {{{keywords}}}
Location: {{{location}}}
Job Type: {{{jobType}}}
Experience: {{{experienceLevel}}}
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
    // In a real-world scenario, this is where you'd implement the actual web scraping
    // logic based on the prompt's instructions (e.g., using a library like Cheerio/Puppeteer
    // to execute search queries and parse results).
    // For this prototype, we will return a mocked response from the LLM.
    const {output} = await prompt(input);
    return output!;
  }
);
