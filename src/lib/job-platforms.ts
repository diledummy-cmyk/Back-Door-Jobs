// Job Platform Integration APIs for Pakistan Government Sources

export interface JobPlatformAPI {
  name: string;
  baseUrl: string;
  endpoints: {
    jobs: string;
    search: string;
    details: string;
  };
  headers?: Record<string, string>;
}

// Pakistan Government Job Platform APIs
export const JOB_PLATFORMS: Record<string, JobPlatformAPI> = {
  PPSC: {
    name: 'Punjab Public Service Commission',
    baseUrl: 'https://ppsc.gop.pk',
    endpoints: {
      jobs: '/api/jobs/active',
      search: '/api/jobs/search',
      details: '/api/jobs/details'
    },
    headers: {
      'User-Agent': 'BackDoorJobs-Portal/1.0',
      'Accept': 'application/json'
    }
  },
  FPSC: {
    name: 'Federal Public Service Commission',
    baseUrl: 'https://fpsc.gov.pk',
    endpoints: {
      jobs: '/api/advertisements/current',
      search: '/api/advertisements/search',
      details: '/api/advertisements/view'
    }
  },
  NTS: {
    name: 'National Testing Service',
    baseUrl: 'https://nts.org.pk',
    endpoints: {
      jobs: '/api/tests/upcoming',
      search: '/api/tests/search',
      details: '/api/tests/details'
    }
  },
  NJP: {
    name: 'National Job Portal',
    baseUrl: 'https://njp.gov.pk',
    endpoints: {
      jobs: '/api/v1/jobs',
      search: '/api/v1/jobs/search',
      details: '/api/v1/jobs/view'
    }
  },
  SPSC: {
    name: 'Sindh Public Service Commission',
    baseUrl: 'https://spsc.gov.pk',
    endpoints: {
      jobs: '/api/jobs/current',
      search: '/api/jobs/filter',
      details: '/api/jobs/show'
    }
  }
};

// AI Resume Parser Integration
export interface ResumeParseResult {
  personalInfo: {
    name?: string;
    email?: string;
    phone?: string;
    address?: string;
  };
  education: Array<{
    degree: string;
    institution: string;
    year?: string;
  }>;
  experience: Array<{
    title: string;
    company: string;
    duration: string;
    description: string;
  }>;
  skills: string[];
  keywords: string[];
}

// Mock AI Resume Parser (Replace with actual AI service)
export async function parseResume(file: File): Promise<ResumeParseResult> {
  // Simulate API call to AI service (e.g., OpenAI, Google Cloud AI)
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        personalInfo: {
          name: "John Doe",
          email: "john.doe@email.com",
          phone: "+92-300-1234567",
          address: "Lahore, Punjab"
        },
        education: [
          {
            degree: "Bachelor of Computer Science",
            institution: "University of Punjab",
            year: "2020"
          }
        ],
        experience: [
          {
            title: "Software Developer",
            company: "Tech Solutions Ltd",
            duration: "2020-2023",
            description: "Developed web applications using React and Node.js"
          }
        ],
        skills: ["JavaScript", "React", "Node.js", "Python", "SQL"],
        keywords: ["software", "developer", "programming", "web development"]
      });
    }, 2000);
  });
}

// Job Matching Algorithm
export interface JobMatchCriteria {
  skills: string[];
  education: string;
  experience: string;
  location?: string;
  preferences: string[];
}

export function calculateJobMatch(job: any, criteria: JobMatchCriteria): number {
  let score = 0;
  
  // Skill matching (40% weight)
  const jobSkills = job.requirements?.join(' ').toLowerCase() || '';
  const matchingSkills = criteria.skills.filter(skill => 
    jobSkills.includes(skill.toLowerCase())
  );
  score += (matchingSkills.length / criteria.skills.length) * 40;
  
  // Education matching (30% weight)
  if (job.education_required && criteria.education) {
    const educationMatch = job.education_required.toLowerCase().includes(criteria.education.toLowerCase());
    score += educationMatch ? 30 : 0;
  }
  
  // Location preference (20% weight)
  if (criteria.location && job.location) {
    const locationMatch = job.location.toLowerCase().includes(criteria.location.toLowerCase());
    score += locationMatch ? 20 : 0;
  }
  
  // Experience matching (10% weight)
  if (job.experience_required && criteria.experience) {
    score += 10; // Simplified - can be enhanced with actual experience parsing
  }
  
  return Math.min(Math.round(score), 100);
}

// Fetch jobs from multiple platforms
export async function fetchJobsFromPlatforms(searchCriteria?: any): Promise<any[]> {
  const allJobs: any[] = [];
  
  for (const [platformKey, platform] of Object.entries(JOB_PLATFORMS)) {
    try {
      // Mock API calls (Replace with actual HTTP requests)
      const response = await mockFetchJobs(platformKey, searchCriteria);
      allJobs.push(...response.map((job: any) => ({
        ...job,
        platform: platformKey,
        platformName: platform.name
      })));
    } catch (error) {
      console.error(`Error fetching from ${platform.name}:`, error);
    }
  }
  
  return allJobs;
}

// Mock function - Replace with actual API calls
async function mockFetchJobs(platform: string, criteria?: any): Promise<any[]> {
  // Simulate different response times and data structures
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockJobs = [
        {
          id: `${platform}-1`,
          title: `${platform} Job 1`,
          department: 'IT Department',
          organization: JOB_PLATFORMS[platform].name,
          location: 'Lahore',
          deadline: '2025-12-15',
          requirements: ['Bachelor Degree', 'Computer Skills'],
          applyUrl: `${JOB_PLATFORMS[platform].baseUrl}/apply/job-1`
        }
      ];
      resolve(mockJobs);
    }, Math.random() * 1000 + 500);
  });
}

// Real API Integration Examples (Uncomment and modify as needed)

/*
// PPSC API Integration
export async function fetchPPSCJobs(): Promise<any[]> {
  try {
    const response = await fetch(`${JOB_PLATFORMS.PPSC.baseUrl}${JOB_PLATFORMS.PPSC.endpoints.jobs}`, {
      headers: JOB_PLATFORMS.PPSC.headers
    });
    
    if (!response.ok) {
      throw new Error(`PPSC API error: ${response.status}`);
    }
    
    const data = await response.json();
    return data.jobs || [];
  } catch (error) {
    console.error('PPSC fetch error:', error);
    return [];
  }
}

// FPSC API Integration
export async function fetchFPSCJobs(): Promise<any[]> {
  try {
    const response = await fetch(`${JOB_PLATFORMS.FPSC.baseUrl}${JOB_PLATFORMS.FPSC.endpoints.jobs}`);
    const data = await response.json();
    return data.advertisements || [];
  } catch (error) {
    console.error('FPSC fetch error:', error);
    return [];
  }
}

// NTS API Integration
export async function fetchNTSJobs(): Promise<any[]> {
  try {
    const response = await fetch(`${JOB_PLATFORMS.NTS.baseUrl}${JOB_PLATFORMS.NTS.endpoints.jobs}`);
    const data = await response.json();
    return data.tests || [];
  } catch (error) {
    console.error('NTS fetch error:', error);
    return [];
  }
}
*/

// Web Scraping Integration (Alternative approach)
export interface ScrapingConfig {
  url: string;
  selectors: {
    jobTitle: string;
    company: string;
    location: string;
    deadline: string;
    applyLink: string;
  };
}

export const SCRAPING_CONFIGS: Record<string, ScrapingConfig> = {
  PPSC: {
    url: 'https://ppsc.gop.pk/jobs',
    selectors: {
      jobTitle: '.job-title',
      company: '.company-name',
      location: '.job-location',
      deadline: '.deadline',
      applyLink: '.apply-btn'
    }
  },
  FPSC: {
    url: 'https://fpsc.gov.pk/advertisements',
    selectors: {
      jobTitle: '.ad-title',
      company: '.department',
      location: '.location',
      deadline: '.last-date',
      applyLink: '.apply-link'
    }
  }
};

// Security and Validation
export function validateResumeFile(file: File): { valid: boolean; error?: string } {
  const allowedTypes = [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain'
  ];
  
  const maxSize = 5 * 1024 * 1024; // 5MB
  
  if (!allowedTypes.includes(file.type)) {
    return { valid: false, error: 'Invalid file type. Please upload PDF, DOCX, or TXT files only.' };
  }
  
  if (file.size > maxSize) {
    return { valid: false, error: 'File size too large. Maximum size is 5MB.' };
  }
  
  return { valid: true };
}

// Rate Limiting for API calls
export class RateLimiter {
  private requests: Map<string, number[]> = new Map();
  
  canMakeRequest(platform: string, maxRequests: number = 10, windowMs: number = 60000): boolean {
    const now = Date.now();
    const platformRequests = this.requests.get(platform) || [];
    
    // Remove old requests outside the window
    const validRequests = platformRequests.filter(time => now - time < windowMs);
    
    if (validRequests.length >= maxRequests) {
      return false;
    }
    
    validRequests.push(now);
    this.requests.set(platform, validRequests);
    return true;
  }
}

export const rateLimiter = new RateLimiter();