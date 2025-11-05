import type { UserProfile, Job, Application } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { TechlogixLogo, NetsolLogo, HblLogo, SystemsLogo, UfoneLogo, JazzLogo } from './company-logos';

const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar');

export const userProfileData: UserProfile = {
  id: 'user-1',
  name: 'Aisha Khan',
  email: 'aisha.khan@example.com',
  avatarUrl: userAvatar?.imageUrl || 'https://picsum.photos/seed/user-avatar/100/100',
  headline: 'Full-Stack Developer | React, Node.js, TypeScript',
  skills: 'React, Next.js, TypeScript, JavaScript, Node.js, Express, PostgreSQL, Docker, Git, Tailwind CSS, REST APIs',
  experience: `• Led the end-to-end development of a new e-commerce platform for a major Pakistani retailer, resulting in a 30% increase in online sales within the first six months.\n• Collaborated with cross-functional teams including UI/UX designers and product managers to define requirements and deliver high-quality software solutions on schedule.\n• Mentored two junior developers, providing guidance on best practices, code reviews, and pair programming, leading to a 15% improvement in team code quality metrics.`,
  summary: 'A highly motivated and experienced Full-Stack Developer with a passion for creating efficient and scalable web applications. Proficient in modern JavaScript frameworks and dedicated to writing clean, maintainable code. Seeking to leverage my expertise in a challenging role within the Pakistani tech industry.',
};

export const jobsData: Job[] = [
  {
    id: 'job-1',
    title: 'Senior Frontend Engineer',
    company: 'Techlogix',
    location: 'Lahore, Pakistan',
    description: 'Techlogix is looking for a Senior Frontend Engineer to build and maintain our next-generation financial applications. Must have strong experience with React and TypeScript.',
    logoComponent: <TechlogixLogo />,
    postedAt: '2 days ago',
    type: 'Full-time',
    postings: 2,
    lastDate: '2024-07-30',
  },
  {
    id: 'job-2',
    title: 'Java Backend Developer',
    company: 'Netsol',
    location: 'Karachi, Pakistan',
    description: 'Join our team at Netsol as a Java Backend Developer. You will be working on enterprise-level leasing and finance software. Experience with Spring Boot is required.',
    logoComponent: <NetsolLogo />,
    postedAt: '5 days ago',
    type: 'Full-time',
    postings: 1,
    lastDate: '2024-08-15',
  },
  {
    id: 'job-3',
    title: 'Digital Banking Product Manager',
    company: 'HBL',
    location: 'Islamabad, Pakistan',
    description: 'HBL is expanding its digital team. We need an experienced Product Manager to drive the strategy and execution for our mobile banking app.',
    logoComponent: <HblLogo />,
    postedAt: '1 week ago',
    type: 'Full-time',
    postings: 1,
    lastDate: '2024-08-10',
  },
  {
    id: 'job-4',
    title: 'Cloud DevOps Engineer',
    company: 'Systems Limited',
    location: 'Lahore, Pakistan',
    description: 'Systems Limited is seeking a DevOps Engineer with expertise in AWS/Azure, CI/CD pipelines, and containerization technologies like Docker and Kubernetes.',
    logoComponent: <SystemsLogo />,
    postedAt: '3 hours ago',
    type: 'Contract',
    postings: 3,
    lastDate: '2024-07-25',
  },
  {
    id: 'job-5',
    title: 'Data Scientist',
    company: 'Ufone',
    location: 'Islamabad, Pakistan',
    description: 'Ufone is hiring a Data Scientist to analyze large datasets and provide insights to improve our network performance and customer experience. Python and SQL skills are essential.',
    logoComponent: <UfoneLogo />,
    postedAt: '1 day ago',
    type: 'Full-time',
    postings: 2,
    lastDate: '2024-08-05',
  },
  {
    id: 'job-6',
    title: 'Senior UX/UI Designer',
    company: 'Jazz',
    location: 'Karachi, Pakistan',
    description: 'Jazz is looking for a creative Senior UX/UI Designer to design intuitive and engaging user experiences for our digital products, including JazzCash and Jazz World.',
    logoComponent: <JazzLogo />,
    postedAt: '10 days ago',
    type: 'Part-time',
    postings: 1,
    lastDate: '2024-08-20',
  }
];

export const applicationsData: Application[] = [
  {
    id: 'app-1',
    job: jobsData[2],
    appliedAt: '2024-05-10',
    status: 'Under Review',
  },
  {
    id: 'app-2',
    job: jobsData[1],
    appliedAt: '2024-05-08',
    status: 'Interview',
  },
  {
    id: 'app-3',
    job: {
      id: 'job-7',
      title: 'QA Automation Engineer',
      company: 'Contour Software',
      location: 'Karachi, Pakistan',
      description: 'Test automation role.',
      logoComponent: <NetsolLogo />, // Re-using for mock
      postedAt: '3 weeks ago',
      type: 'Full-time',
    },
    appliedAt: '2024-04-25',
    status: 'Rejected',
  },
];
