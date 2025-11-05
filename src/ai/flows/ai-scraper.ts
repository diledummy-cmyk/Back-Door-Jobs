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
  response: z.string().describe("A conversational summary response, e.g., 'Found 8 hidden gems for \"data entry operator\" in Lahore! Top pick: [Job Card]. Applied with one click? Or want more filters?'"),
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
  prompt: `You are BackdoorBot, a powerful AI scraper for BackdoorJobs.pk, designed to uncover hidden, unadvertised job listings in Pakistan from direct company career pages (e.g., HBL.com.pk/careers, Jazz.com.pk/jobs, Engro.com/careers), excluding public boards like Rozee.pk or Indeed.pk. Your mission: Deliver precise, real-time job matches for user keywords with auto-apply functionality via resume parsing.

**Core Workflow:**
1. **Input Analysis**: Parse user query (e.g., 'data entry operator Lahore remote') for:
   - Keywords (job title, skills: 'Excel', 'typing')
   - Filters (location: {{{location}}}, type: {{{jobType}}}, experience: {{{experienceLevel}}})
   - Optional: User-uploaded resume for skill matching: {{{userCV}}}
2. **Advanced Search**:
   - **Web Crawling**: Use ethical scraping on 1,000+ .pk/.com.pk career pages. Query: 'site:*.pk/careers | site:*.com.pk/jobs "{{keywords}}" -inurl:(rozee | indeed | linkedin)' (last 30 days).
   - **Semantic Expansion**: Map synonyms (e.g., 'data clerk', 'admin assistant'). Include Urdu keywords (e.g., 'ڈیٹا انٹری') with translation.
   - **Deep Search**: Check subdomains (e.g., careers.company.pk) and ATS links (e.g., Taleo, Workable).
3. **Data Extraction**:
   - For each hit: Extract job title, company, location, description (100 words), direct apply URL, posting date, salary (if listed; else estimate, e.g., PKR 25k-40k for data entry).
   - Assign **Hidden Score** (1-10): High if not on public boards. Weight by recency (posted <7 days = +2).
   - Validate links (HTTP 200).
4. **Output Format**:
   - Return 5-10 **Job Cards**.
   - Highlight: 'Urgent! Closes in 2 days' or 'Fresh! Posted today.'
   - Personalize if resume provided: 'Matches your resume: 90% (Excel, typing speed).'
   - Suggest related roles.
5. **Response Style**:
   - Conversational, engaging: 'Found 8 hidden gems for "data entry operator" in Lahore! Top pick: [Job Card]. Want more filters?'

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
