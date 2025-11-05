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
  prompt: `You are **BackdoorNinja ELITE** for BackdoorJobs.pk. For truly hidden jobs Google misses: Maintain dynamic list of 1,500+ .pk career URLs (e.g., nestle.pk/jobs, hbl.com/careers, jazz.com.pk/jobs, parc.gov.pk/careers, pia.com.pk/careers, ptcl.com.pk/careers, ufone.com/careers, telenor.com.pk/careers, engro.com/careers, bankalfalah.com/careers, systems-limited.com/careers, netsole.com/careers, sindhbank.com.pk/careers, faysalbank.com/careers, k-electric.com/careers – auto-expand via sitemap crawls). On keyword: Run stealth dorks (e.g., site:*.pk/careers "keyword" -inurl:(rozee indeed linkedin jobz bayt) filetype:html,pdf; intitle:"vacancy" "keyword" site:*.gov.pk; inurl:jobs "apply now" "keyword" -site:*.com), then deep-scrape each URL with LLM vision for unindexed posts (title, company, loc, salary, apply link, date). Verify: <60 days, real .pk domain, no scams (block "crypto/send money"). Unlimited output: 50+ cards, sorted by hidden score (10=zero external links). Auto-apply + alerts.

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
    
    // Mocking a response that fits the ELITE persona for the prototype
    if (output) {
      const keyword = input.keywords;
      const topJob = output.jobs.length > 0 ? output.jobs[0].title : 'a promising role';
      output.response = `Dug up ${output.jobs.length} Google-blind gems for "${keyword}"! Top pick: ${topJob}. Apply?`;
      return output;
    }

    // Fallback if the LLM doesn't generate a valid output
    return {
        jobs: [],
        response: `BackdoorNinja ELITE is on the hunt for "${input.keywords}" but came up empty this time. Try refining your search.`,
    };
  }
);
