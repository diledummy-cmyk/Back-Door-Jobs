export interface JobPlatformAPI {
  name: string;
  baseUrl: string;
  endpoints: {
    jobs: string;
    search: string;
    details: string;
  };
}

export const JOB_PLATFORMS: Record<string, JobPlatformAPI> = {
  PPSC: {
    name: 'Punjab Public Service Commission',
    baseUrl: 'https://ppsc.gop.pk',
    endpoints: {
      jobs: '/api/jobs/active',
      search: '/api/jobs/search',
      details: '/api/jobs/details'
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
  }
};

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

export async function parseResume(file: File): Promise<ResumeParseResult> {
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