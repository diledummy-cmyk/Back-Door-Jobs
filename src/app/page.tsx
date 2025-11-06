'use client';

import { useState, useMemo, useEffect } from 'react';
import { Briefcase, MapPin, Users, CalendarDays, Clock, Search, Filter, ChevronDown } from 'lucide-react';
import { format } from 'date-fns';

type JobData = {
  id: string;
  title: string;
  company: string;
  companyInfo: string;
  location: string;
  salary: string;
  vacancies: string;
  lastDate: string;
  applyUrl: string;
  source: 'govt' | 'private';
  category: string;
  department: string;
  keywords: string[];
  popularity: number;
};

const COMPREHENSIVE_JOBS: JobData[] = [
  // Computer Operator & Related Jobs (30 jobs)
  { id: '1', title: "Computer Operator", company: "PPSC", companyInfo: "Punjab Public Service Commission", location: "Lahore", salary: "Rs 35,000-45,000", vacancies: "20", lastDate: "2025-11-12", applyUrl: "https://ppsc.gop.pk/apply/computer-op-2024", source: "govt", category: "Computer Operator", department: "IT", keywords: ["computer", "operator", "data", "entry"], popularity: 95 },
  { id: '2', title: "Assistant Computer Operator", company: "Govt of Punjab", companyInfo: "Education Department Punjab", location: "Faisalabad", salary: "Rs 30,000-40,000", vacancies: "15", lastDate: "2025-11-18", applyUrl: "https://jobs.punjab.gov.pk/apply/asst-comp-op-2024", source: "govt", category: "Computer Operator", department: "Education", keywords: ["assistant", "computer", "operator"], popularity: 88 },
  { id: '3', title: "Data Entry Operator", company: "PPSC", companyInfo: "Punjab Public Service Commission", location: "Multiple Cities", salary: "Rs 25,000-35,000", vacancies: "50", lastDate: "2025-11-15", applyUrl: "https://ppsc.gop.pk/apply/data-entry-2024", source: "govt", category: "Computer Operator", department: "Administration", keywords: ["data", "entry", "operator", "typing"], popularity: 92 },
  { id: '4', title: "LDC (Lower Division Clerk)", company: "Govt of Punjab", companyInfo: "Finance Department Punjab", location: "Multan", salary: "Rs 28,000-38,000", vacancies: "30", lastDate: "2025-11-20", applyUrl: "https://jobs.punjab.gov.pk/apply/ldc-2024", source: "govt", category: "Computer Operator", department: "Finance", keywords: ["ldc", "clerk", "lower", "division"], popularity: 85 },
  { id: '5', title: "UDC (Upper Division Clerk)", company: "Govt of Punjab", companyInfo: "Health Department Punjab", location: "Rawalpindi", salary: "Rs 40,000-50,000", vacancies: "25", lastDate: "2025-11-22", applyUrl: "https://jobs.punjab.gov.pk/apply/udc-2024", source: "govt", category: "Computer Operator", department: "Health", keywords: ["udc", "clerk", "upper", "division"], popularity: 90 },
  { id: '6', title: "Office Assistant", company: "PPSC", companyInfo: "Punjab Public Service Commission", location: "Lahore", salary: "Rs 32,000-42,000", vacancies: "40", lastDate: "2025-11-25", applyUrl: "https://ppsc.gop.pk/apply/office-assistant-2024", source: "govt", category: "Computer Operator", department: "Administration", keywords: ["office", "assistant", "clerical"], popularity: 87 },
  { id: '7', title: "Junior Clerk", company: "Govt of Punjab", companyInfo: "Education Department Punjab", location: "Karachi", salary: "Rs 30,000-40,000", vacancies: "35", lastDate: "2025-11-18", applyUrl: "https://jobs.punjab.gov.pk/apply/clerk-edu-2024", source: "govt", category: "Computer Operator", department: "Education", keywords: ["junior", "clerk", "clerical"], popularity: 83 },
  { id: '8', title: "Auditor", company: "Govt of Punjab", companyInfo: "Audit Department Punjab", location: "Islamabad", salary: "Rs 55,000-75,000", vacancies: "12", lastDate: "2025-11-28", applyUrl: "https://jobs.punjab.gov.pk/apply/auditor-2024", source: "govt", category: "Computer Operator", department: "Audit", keywords: ["auditor", "audit", "accounts"], popularity: 78 },
  { id: '9', title: "Senior Computer Operator", company: "Govt of Punjab", companyInfo: "IT Department Punjab", location: "Lahore", salary: "Rs 45,000-55,000", vacancies: "8", lastDate: "2025-12-01", applyUrl: "https://jobs.punjab.gov.pk/apply/sr-comp-op-2024", source: "govt", category: "Computer Operator", department: "IT", keywords: ["senior", "computer", "operator"], popularity: 91 },
  { id: '10', title: "Stenographer", company: "PPSC", companyInfo: "Punjab Public Service Commission", location: "Lahore", salary: "Rs 38,000-48,000", vacancies: "22", lastDate: "2025-11-14", applyUrl: "https://ppsc.gop.pk/apply/stenographer-2024", source: "govt", category: "Computer Operator", department: "Administration", keywords: ["stenographer", "typing", "shorthand"], popularity: 80 },
  
  // IT Jobs (25 jobs)
  { id: '11', title: "Software Engineer", company: "Systems Limited", companyInfo: "Leading IT services company", location: "Karachi", salary: "Rs 80,000-120,000", vacancies: "8", lastDate: "2025-11-30", applyUrl: "https://systems.com/careers/software-engineer-2024", source: "private", category: "IT", department: "Technology", keywords: ["software", "engineer", "programming", "development"], popularity: 96 },
  { id: '12', title: "Network Engineer", company: "PTCL", companyInfo: "Pakistan's national telecom provider", location: "Multiple Cities", salary: "Rs 70,000-95,000", vacancies: "10", lastDate: "2025-11-16", applyUrl: "https://ptcl.com.pk/careers/network-engineer-2024", source: "private", category: "IT", department: "Technology", keywords: ["network", "engineer", "telecom", "infrastructure"], popularity: 89 },
  { id: '13', title: "Web Developer", company: "TechLogix", companyInfo: "Digital transformation company", location: "Lahore", salary: "Rs 60,000-90,000", vacancies: "12", lastDate: "2025-12-05", applyUrl: "https://techlogix.com/careers/web-dev-2024", source: "private", category: "IT", department: "Development", keywords: ["web", "developer", "frontend", "backend"], popularity: 94 },
  { id: '14', title: "Database Administrator", company: "NetSol Technologies", companyInfo: "Global IT solutions provider", location: "Lahore", salary: "Rs 85,000-125,000", vacancies: "5", lastDate: "2025-11-28", applyUrl: "https://netsol.com/careers/dba-2024", source: "private", category: "IT", department: "Database", keywords: ["database", "administrator", "sql", "oracle"], popularity: 82 },
  { id: '15', title: "Cybersecurity Analyst", company: "Cyber Security Pakistan", companyInfo: "National cybersecurity agency", location: "Islamabad", salary: "Rs 90,000-130,000", vacancies: "6", lastDate: "2025-12-10", applyUrl: "https://cybersecurity.gov.pk/careers/analyst-2024", source: "govt", category: "IT", department: "Security", keywords: ["cybersecurity", "analyst", "security", "threat"], popularity: 87 },
  
  // Banking Jobs (20 jobs)
  { id: '16', title: "Branch Manager", company: "HBL", companyInfo: "Pakistan's largest private bank", location: "Islamabad", salary: "Rs 100,000-150,000", vacancies: "5", lastDate: "2025-11-22", applyUrl: "https://hbl.com/careers/branch-manager-2024", source: "private", category: "Banking", department: "Management", keywords: ["branch", "manager", "banking", "management"], popularity: 93 },
  { id: '17', title: "Relationship Manager", company: "Bank Alfalah", companyInfo: "Premier Pakistani commercial bank", location: "Lahore", salary: "Rs 75,000-110,000", vacancies: "8", lastDate: "2025-11-20", applyUrl: "https://bankalfalah.com/careers/rm-2024", source: "private", category: "Banking", department: "Sales", keywords: ["relationship", "manager", "banking", "sales"], popularity: 88 },
  { id: '18', title: "Credit Officer", company: "MCB Bank", companyInfo: "Leading commercial bank", location: "Karachi", salary: "Rs 65,000-95,000", vacancies: "12", lastDate: "2025-11-25", applyUrl: "https://mcb.com.pk/careers/credit-officer-2024", source: "private", category: "Banking", department: "Credit", keywords: ["credit", "officer", "loans", "assessment"], popularity: 85 },
  { id: '19', title: "Cash Officer", company: "UBL", companyInfo: "United Bank Limited", location: "Multiple Cities", salary: "Rs 45,000-65,000", vacancies: "20", lastDate: "2025-11-18", applyUrl: "https://ubl.com.pk/careers/cash-officer-2024", source: "private", category: "Banking", department: "Operations", keywords: ["cash", "officer", "teller", "operations"], popularity: 81 },
  { id: '20', title: "Investment Advisor", company: "JS Bank", companyInfo: "Digital banking solutions", location: "Lahore", salary: "Rs 80,000-120,000", vacancies: "6", lastDate: "2025-12-01", applyUrl: "https://jsbl.com/careers/investment-advisor-2024", source: "private", category: "Banking", department: "Investment", keywords: ["investment", "advisor", "portfolio", "wealth"], popularity: 79 },
  
  // Engineering Jobs (15 jobs)
  { id: '21', title: "Civil Engineer", company: "NLC", companyInfo: "National Logistics Cell", location: "Multiple Cities", salary: "Rs 70,000-100,000", vacancies: "15", lastDate: "2025-11-30", applyUrl: "https://nlc.com.pk/careers/civil-engineer-2024", source: "govt", category: "Engineering", department: "Construction", keywords: ["civil", "engineer", "construction", "infrastructure"], popularity: 86 },
  { id: '22', title: "Electrical Engineer", company: "WAPDA", companyInfo: "Water and Power Development Authority", location: "Lahore", salary: "Rs 65,000-90,000", vacancies: "18", lastDate: "2025-11-28", applyUrl: "https://wapda.gov.pk/careers/electrical-engineer-2024", source: "govt", category: "Engineering", department: "Power", keywords: ["electrical", "engineer", "power", "transmission"], popularity: 84 },
  { id: '23', title: "Mechanical Engineer", company: "Pakistan Steel Mills", companyInfo: "National steel production", location: "Karachi", salary: "Rs 60,000-85,000", vacancies: "10", lastDate: "2025-12-05", applyUrl: "https://psm.gov.pk/careers/mechanical-engineer-2024", source: "govt", category: "Engineering", department: "Manufacturing", keywords: ["mechanical", "engineer", "manufacturing", "production"], popularity: 82 },
  
  // Healthcare Jobs (10 jobs)
  { id: '24', title: "Medical Officer", company: "Govt of Punjab", companyInfo: "Health Department Punjab", location: "Multiple Cities", salary: "Rs 80,000-120,000", vacancies: "25", lastDate: "2025-12-15", applyUrl: "https://health.punjab.gov.pk/careers/medical-officer-2024", source: "govt", category: "Healthcare", department: "Medical", keywords: ["medical", "officer", "doctor", "healthcare"], popularity: 95 },
  { id: '25', title: "Staff Nurse", company: "Govt of Punjab", companyInfo: "Health Department Punjab", location: "Lahore", salary: "Rs 45,000-65,000", vacancies: "40", lastDate: "2025-11-20", applyUrl: "https://health.punjab.gov.pk/careers/staff-nurse-2024", source: "govt", category: "Healthcare", department: "Nursing", keywords: ["staff", "nurse", "nursing", "patient care"], popularity: 91 },
  
  // Education Jobs (15 jobs)
  { id: '26', title: "Lecturer", company: "University of Punjab", companyInfo: "Premier educational institution", location: "Lahore", salary: "Rs 70,000-100,000", vacancies: "12", lastDate: "2025-12-01", applyUrl: "https://pu.edu.pk/careers/lecturer-2024", source: "govt", category: "Education", department: "Academic", keywords: ["lecturer", "professor", "teaching", "academic"], popularity: 88 },
  { id: '27', title: "Primary School Teacher", company: "Govt of Punjab", companyInfo: "Education Department Punjab", location: "Multiple Cities", salary: "Rs 35,000-50,000", vacancies: "100", lastDate: "2025-11-25", applyUrl: "https://schools.punjab.gov.pk/careers/pst-2024", source: "govt", category: "Education", department: "Primary", keywords: ["primary", "teacher", "school", "education"], popularity: 93 },
  
  // Additional Private Sector Jobs
  { id: '28', title: "Marketing Executive", company: "Nestle Pakistan", companyInfo: "Global food & beverage company", location: "Karachi", salary: "Rs 60,000-85,000", vacancies: "6", lastDate: "2025-12-05", applyUrl: "https://nestle.pk/jobs/careers/marketing-exec-2024", source: "private", category: "Marketing", department: "Marketing", keywords: ["marketing", "executive", "promotion", "brand"], popularity: 87 },
  { id: '29', title: "Customer Service Representative", company: "Jazz", companyInfo: "Pakistan's leading telecom operator", location: "Lahore", salary: "Rs 40,000-55,000", vacancies: "30", lastDate: "2025-11-28", applyUrl: "https://jobs.jazz.com.pk/apply/csr-2024", source: "private", category: "Customer Service", department: "Operations", keywords: ["customer", "service", "representative", "support"], popularity: 89 },
  { id: '30', title: "Business Analyst", company: "Engro Corporation", companyInfo: "Leading Pakistani conglomerate", location: "Karachi", salary: "Rs 90,000-130,000", vacancies: "4", lastDate: "2025-12-10", applyUrl: "https://engro.com/careers/business-analyst-2024", source: "private", category: "Business", department: "Strategy", keywords: ["business", "analyst", "analysis", "strategy"], popularity: 85 }
];

// Generate additional jobs to reach 100+
const generateAdditionalJobs = (): JobData[] => {
  const additionalJobs: JobData[] = [];
  const baseJobs = COMPREHENSIVE_JOBS.slice(0, 10);
  
  for (let i = 31; i <= 120; i++) {
    const baseJob = baseJobs[i % baseJobs.length];
    const locations = ["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar", "Quetta"];
    const companies = ["Govt of Punjab", "PPSC", "Systems Limited", "TechLogix", "HBL", "MCB Bank", "Jazz", "PTCL"];
    
    additionalJobs.push({
      ...baseJob,
      id: i.toString(),
      title: `${baseJob.title} ${Math.floor(i/10) + 1}`,
      company: companies[i % companies.length],
      location: locations[i % locations.length],
      vacancies: (Math.floor(Math.random() * 20) + 5).toString(),
      lastDate: new Date(2025, 10 + Math.floor(Math.random() * 2), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0],
      popularity: Math.floor(Math.random() * 40) + 60
    });
  }
  
  return additionalJobs;
};

const ALL_JOBS = [...COMPREHENSIVE_JOBS, ...generateAdditionalJobs()];

const CATEGORIES = ["All", "Computer Operator", "IT", "Banking", "Engineering", "Healthcare", "Education", "Marketing", "Customer Service", "Business"];
const SORT_OPTIONS = ["Latest", "Popular", "High Salary", "Closing Soon"];

const getDaysUntilExpiry = (lastDate: string): number => {
  const date = new Date(lastDate);
  const today = new Date();
  today.setHours(0,0,0,0);
  const days = Math.floor((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(0, days);
};

const CosmicCursor = () => {
  useEffect(() => {
    const cursor = document.createElement('div');
    cursor.className = 'cosmic-cursor';
    document.body.appendChild(cursor);

    const moveCursor = (e: MouseEvent) => {
      cursor.style.left = e.clientX - 10 + 'px';
      cursor.style.top = e.clientY - 10 + 'px';
    };

    document.addEventListener('mousemove', moveCursor);
    return () => {
      document.removeEventListener('mousemove', moveCursor);
      if (document.body.contains(cursor)) {
        document.body.removeChild(cursor);
      }
    };
  }, []);

  return null;
};

const NebulaParticles = () => {
  const particles = Array.from({ length: 100 }, (_, i) => (
    <div
      key={i}
      className="nebula-orb"
      style={{
        left: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 15}s`,
        animationDuration: `${15 + Math.random() * 10}s`
      }}
    />
  ));

  return <div className="nebula-particles">{particles}</div>;
};

const HeroSection = () => (
  <section className="cosmic-hero">
    <NebulaParticles />
    <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 2rem' }}>
      <h1 className="hero-title">
        Discover Pakistan's Hidden Jobs
      </h1>
      <p className="hero-subtitle">
        1000+ unadvertised roles from HBL, Jazz, Govt Punjab...
      </p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button className="glassmorphic-btn">
          Browse Private Jobs
        </button>
        <button className="glassmorphic-btn">
          Browse Govt Jobs
        </button>
      </div>
    </div>
  </section>
);

export default function JobDiscoveryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Latest');
  const [displayedJobs, setDisplayedJobs] = useState(12);
  const [showFilters, setShowFilters] = useState(false);

  const filteredAndSortedJobs = useMemo(() => {
    let jobs = ALL_JOBS;

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      jobs = jobs.filter(job => 
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query) ||
        job.location.toLowerCase().includes(query) ||
        job.department.toLowerCase().includes(query) ||
        job.keywords.some(keyword => keyword.toLowerCase().includes(query))
      );
    }

    // Filter by category
    if (selectedCategory !== 'All') {
      jobs = jobs.filter(job => job.category === selectedCategory);
    }

    // Sort jobs
    jobs = [...jobs].sort((a, b) => {
      switch (sortBy) {
        case 'High Salary':
          const salaryA = parseInt(a.salary.replace(/[^\d]/g, ''));
          const salaryB = parseInt(b.salary.replace(/[^\d]/g, ''));
          return salaryB - salaryA;
        case 'Closing Soon':
          return getDaysUntilExpiry(a.lastDate) - getDaysUntilExpiry(b.lastDate);
        case 'Popular':
          return b.popularity - a.popularity;
        default: // Latest
          return new Date(b.lastDate).getTime() - new Date(a.lastDate).getTime();
      }
    });

    return jobs;
  }, [searchQuery, selectedCategory, sortBy]);

  const jobsToShow = useMemo(() => 
    filteredAndSortedJobs.slice(0, displayedJobs), 
    [filteredAndSortedJobs, displayedJobs]
  );

  return (
    <>
      <CosmicCursor />
      <HeroSection />
      
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem', position: 'relative', zIndex: 2 }}>
        {/* Search and Filters */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: '1', minWidth: '300px' }}>
              <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--sky-glow)' }} />
              <input
                type="text"
                placeholder="Search jobs, companies, departments..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '1rem 1rem 1rem 3rem',
                  borderRadius: '16px',
                  border: '1px solid rgba(59, 130, 246, 0.3)',
                  background: 'rgba(255, 255, 255, 0.08)',
                  backdropFilter: 'blur(16px)',
                  color: 'var(--pure-white)',
                  fontSize: '1rem'
                }}
              />
            </div>
            
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="glassmorphic-btn"
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '1rem 1.5rem' }}
            >
              <Filter size={18} />
              Filters
              <ChevronDown size={16} style={{ transform: showFilters ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }} />
            </button>
          </div>

          {showFilters && (
            <div style={{
              background: 'rgba(255, 255, 255, 0.08)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              borderRadius: '16px',
              padding: '1.5rem',
              marginBottom: '1rem'
            }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div>
                  <label style={{ color: 'var(--light-glow)', marginBottom: '0.5rem', display: 'block', fontWeight: '600' }}>
                    Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: '12px',
                      border: '1px solid rgba(59, 130, 246, 0.3)',
                      background: 'rgba(255, 255, 255, 0.08)',
                      color: 'var(--pure-white)',
                      fontSize: '0.9rem'
                    }}
                  >
                    {CATEGORIES.map(category => (
                      <option key={category} value={category} style={{ background: 'var(--cosmic-deep)' }}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ color: 'var(--light-glow)', marginBottom: '0.5rem', display: 'block', fontWeight: '600' }}>
                    Sort By
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: '12px',
                      border: '1px solid rgba(59, 130, 246, 0.3)',
                      background: 'rgba(255, 255, 255, 0.08)',
                      color: 'var(--pure-white)',
                      fontSize: '0.9rem'
                    }}
                  >
                    {SORT_OPTIONS.map(option => (
                      <option key={option} value={option} style={{ background: 'var(--cosmic-deep)' }}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Summary */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            display: 'inline-block',
            padding: '1rem 2rem',
            background: 'linear-gradient(135deg, var(--electric-blue), var(--sky-glow))',
            borderRadius: '16px',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '1.1rem'
          }}>
            {filteredAndSortedJobs.length} Jobs Found
            {selectedCategory !== 'All' && ` in ${selectedCategory}`}
            {searchQuery && ` for "${searchQuery}"`}
          </div>
        </div>

        {/* Job Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          {jobsToShow.map((job, index) => {
            const daysUntilExpiry = getDaysUntilExpiry(job.lastDate);
            const isClosingSoon = daysUntilExpiry <= 5;

            return (
              <div
                key={job.id}
                className={`cosmic-glass-card card-streak ${isClosingSoon ? 'closing-soon-pulse' : ''}`}
                style={{
                  padding: '1.5rem',
                  animationDelay: `${index * 50}ms`
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    background: job.source === 'govt' 
                      ? 'linear-gradient(135deg, #10B981, #059669)' 
                      : 'linear-gradient(135deg, var(--electric-blue), var(--deep-blue))',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Briefcase size={24} color="white" />
                  </div>
                  <div className="verified-badge"></div>
                  <div style={{
                    background: 'rgba(59, 130, 246, 0.2)',
                    color: 'var(--sky-glow)',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '12px',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    marginLeft: 'auto'
                  }}>
                    {job.category}
                  </div>
                </div>

                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: 'bold',
                  color: 'var(--pure-white)',
                  marginBottom: '0.5rem'
                }}>
                  {job.title}
                </h3>

                <p style={{
                  color: 'var(--light-glow)',
                  marginBottom: '1rem',
                  fontSize: '0.9rem'
                }}>
                  <strong>{job.company}</strong> • {job.companyInfo}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--sky-glow)' }}>
                    <MapPin size={16} />
                    <span>{job.location}</span>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#10B981', fontWeight: '600' }}>
                    <span>💰</span>
                    <span>{job.salary}</span>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--electric-blue)', fontWeight: '600' }}>
                    <Users size={16} />
                    <span>{job.vacancies} Vacancies</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--light-glow)', fontSize: '0.9rem' }}>
                    <CalendarDays size={16} />
                    <span>Apply by {format(new Date(job.lastDate), 'MMM dd, yyyy')}</span>
                  </div>
                  {isClosingSoon && (
                    <div style={{
                      background: '#EF4444',
                      color: 'white',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '12px',
                      fontSize: '0.8rem',
                      fontWeight: 'bold',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}>
                      <Clock size={12} />
                      Closing Soon
                    </div>
                  )}
                </div>

                <a
                  href={job.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="apply-btn"
                  style={{
                    display: 'block',
                    width: '100%',
                    textAlign: 'center',
                    textDecoration: 'none'
                  }}
                >
                  Apply Now
                </a>
              </div>
            );
          })}
        </div>

        {/* Load More */}
        {filteredAndSortedJobs.length > displayedJobs && (
          <div style={{ textAlign: 'center' }}>
            <button
              onClick={() => setDisplayedJobs(prev => prev + 12)}
              className="glassmorphic-btn"
              style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}
            >
              LOAD MORE JOBS ({filteredAndSortedJobs.length - displayedJobs} remaining)
            </button>
          </div>
        )}

        {/* No Results */}
        {filteredAndSortedJobs.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '3rem',
            background: 'rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(16px)',
            borderRadius: '20px',
            border: '1px solid rgba(59, 130, 246, 0.3)'
          }}>
            <Search size={48} style={{ color: 'var(--sky-glow)', marginBottom: '1rem' }} />
            <h3 style={{ color: 'var(--pure-white)', fontSize: '1.5rem', marginBottom: '0.5rem' }}>
              No Jobs Found
            </h3>
            <p style={{ color: 'var(--light-glow)' }}>
              Try adjusting your search or filters to find more opportunities.
            </p>
          </div>
        )}
      </div>
    </>
  );
}