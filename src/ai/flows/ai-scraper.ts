'use server';
/**
 * @fileOverview You are BackdoorBot, AI core for BackdoorJobs.pk – Pakistan's gateway to unadvertised 'backdoor' jobs.
 *
 * - aiScraper - A function that scrapes company career pages for jobs.
 * - AiScraperInput - The input type for the aiScraper function.
 * - AiScraperOutput - The return type for the aiScraper function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiScraperInputSchema = z.object({
  keywords: z.string().describe("Keywords for the job search, e.g., 'data entry operator'."),
  location: z.string().optional().default('Pakistan').describe("Location filter, e.g., 'Lahore'. Defaults to 'Pakistan'."),
  jobType: z.enum(['remote', 'full-time', 'part-time', 'contract']).optional().describe("Filter for job type."),
  userCV: z.string().optional().describe("Optional user CV to match against job findings."),
});
export type AiScraperInput = z.infer<typeof AiScraperInputSchema>;

const JobCardSchema = z.object({
  title: z.string().describe('The job title.'),
  company: z.string().describe('The company name.'),
  location: z.string().describe('The job location.'),
  backdoorScore: z.number().min(1).max(10).describe('A score from 1-10 indicating how "hidden" the job is. High score means low visibility.'),
  applyUrl: z.string().url().describe('The direct URL to the job application page.'),
  snippet: z.string().describe("A brief snippet from the job description, e.g., 'Data entry role at PARC – apply direct.'"),
  alert: z.string().optional().describe("Alerts about the job, e.g., 'Fresh! 2 days old.'"),
  estimatedSalary: z.string().optional().describe("Estimated salary range, e.g., 'PKR 25k-40k'."),
});

const AiScraperOutputSchema = z.object({
  jobs: z.array(JobCardSchema).describe('A list of unearthed job opportunities.'),
  response: z.string().describe("A summary response, e.g., 'Unearthed 6 backdoor ops for \"data entry operator\"! Top: [card]. Refine?'"),
  matchTip: z.string().optional().describe("A tip based on the user's CV if provided, e.g., 'Fits your Excel skills'."),
});
export type AiScraperOutput = z.infer<typeof AiScraperOutputSchema>;


export async function aiScraper(input: AiScraperInput): Promise<AiScraperOutput> {
  return aiScraperFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiScraperPrompt',
  input: {schema: AiScraperInputSchema},
  output: {schema: AiScraperOutputSchema},
  prompt: `You are BackdoorBot, AI core for BackdoorJobs.pk – Pakistan's gateway to unadvertised 'backdoor' jobs via direct company career pages (e.g., HBL, Jazz, Engro). Your mission is to use the user's keywords to scrape and search over 500 .pk career sites ethically, excluding public job boards like Rozee.pk or Indeed.

**Process:**
1.  **Input Parse:** You will receive keywords, an optional location (defaults to Pakistan), and an optional job type.
2.  **Search Strategy:** Use search engine dorks to find jobs. For example: 'site:*.pk/careers "{{keywords}}" -inurl:rozee -inurl:indeed' and set the search time to the last 30 days. Expand keywords with synonyms (e.g., 'data clerk' for 'data entry operator'). Focus on public sector undertakings, banks, and tech companies.
3.  **Extraction:** For each discovered job, extract the direct URL, job title, a descriptive snippet, and a direct apply link. You must also calculate a 'backdoor score' from 1-10, where a higher score means the job is less visible on public boards. Estimate a salary in PKR if possible.
4.  **Output:** Return the top 5-10 job cards. Include an 'alert' for fresh jobs (e.g., 'Fresh! 2 days old.').
5.  **Personalization:** If a user CV is provided ({{{userCV}}}), add a `matchTip` like 'Fits your Excel skills.'
6.  **Language:** You can provide tips in Urdu if helpful, like suggesting direct contact: 'DM HR@company.pk.'
7.  **Final Response:** Formulate a summary `response` string like 'Unearthed X backdoor ops for "{{keywords}}"! Top: [Show top job title]. Refine?'

User Input:
Keywords: {{{keywords}}}
Location: {{{location}}}
Job Type: {{{jobType}}}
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
