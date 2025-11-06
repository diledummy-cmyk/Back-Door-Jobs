
'use client';

import { useState, useMemo } from 'react';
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
  { id: '1', title: "Computer Operator", company: "PPSC", companyInfo: "Punjab Public Service Commission", location: "Lahore", salary: "Rs 35,000-45,000", vacancies: "20", lastDate: "2025-11-12", applyUrl: "https://ppsc.gop.pk/apply/computer-op-2024", source: "govt", category: "Computer Operator", department: "IT", keywords: ["computer", "operator", "data", "entry"], popularity: 95 },
  { id: '2', title: "Assistant Computer Operator", company: "Govt of Punjab", companyInfo: "Education Department Punjab", location: "Faisalabad", salary: "Rs 30,000-40,000", vacancies: "15", lastDate: "2025-11-18", applyUrl: "https://jobs.punjab.gov.pk/apply/asst-comp-op-2024", source: "govt", category: "Computer Operator", department: "Education", keywords: ["assistant", "computer", "operator"], popularity: 88 },
  { id: '3', title: "Data Entry Operator", company: "PPSC", companyInfo: "Punjab Public Service Commission", location: "Multiple Cities", salary: "Rs 25,000-35,000", vacancies: "50", lastDate: "2025-11-15", applyUrl: "https://ppsc.gop.pk/apply/data-entry-2024", source: "govt", category: "Computer Operator", department: "Administration", keywords: ["data", "entry", "operator", "typing"], popularity: 92 },
  { id: '4', title: "LDC (Lower Division Clerk)", company: "Govt of Punjab", companyInfo: "Finance Department Punjab", location: "Multan", salary: "Rs 28,000-38,000", vacancies: "30", lastDate: "2025-11-20", applyUrl: "https://jobs.punjab.gov.pk/apply/ldc-2024", source: "govt", category: "Computer Operator", department: "Finance", keywords: ["ldc", "clerk", "lower", "division"], popularity: 85 },
  { id: '5', title: "UDC (Upper Division Clerk)", company: "Govt of Punjab", companyInfo: "Health Department Punjab", location: "Rawalpindi", salary: "Rs 40,000-50,000", vacancies: "25", lastDate: "2025-11-22", applyUrl: "https://jobs.punjab.gov.pk/apply/udc-2024", source: "govt", category: "Computer Operator", department: "Health", keywords: ["udc", "clerk", "upper", "division"], popularity: 90 },
  { id: '6', title: "Office Assistant", company: "PPSC", companyInfo: "Punjab Public Service Commission", location: "Lahore", salary: "Rs 32,000-42,000", vacancies: "40", lastDate: "2025-11-25", applyUrl: "https://ppsc.gop.pk/apply/office-assistant-2024", source: "govt", category: "Computer Operator", department: "Administration", keywords: ["office", "assistant", "clerical"], popularity: 87 },
  { id: '7', title: "Junior Clerk", company: "Govt of Punjab", companyInfo: "Education Department Punjab", location: "Karachi", salary: "Rs 30,000-40,000", vacancies: "35", lastDate: "2025-11-18", applyUrl: "https://jobs.punjab.gov.pk/apply/clerk-edu-2024", source: "govt", category: "Computer Operator", department: "Education", keywords: ["junior", "clerk", "clerical"], popularity: 83 },
  { id: '8', title: "Software Engineer", company: "Systems Limited", companyInfo: "Leading IT services company", location: "Karachi", salary: "Rs 80,000-120,000", vacancies: "8", lastDate: "2025-11-30", applyUrl: "https://systems.com/careers/software-engineer-2024", source: "private", category: "IT", department: "Technology", keywords: ["software", "engineer", "programming"], popularity: 96 },
  { id: '9', title: "Branch Manager", company: "HBL", companyInfo: "Pakistan's largest private bank", location: "Islamabad", salary: "Rs 100,000-150,000", vacancies: "5", lastDate: "2025-11-22", applyUrl: "https://hbl.com/careers/branch-manager-2024", source: "private", category: "Banking", department: "Management", keywords: ["branch", "manager", "banking"], popularity: 93 },
  { id: '10', title: "Marketing Executive", company: "Nestle Pakistan", companyInfo: "Global food & beverage company", location: "Karachi", salary: "Rs 60,000-85,000", vacancies: "6", lastDate: "2025-12-05", applyUrl: "https://nestle.pk/jobs/careers/marketing-exec-2024", source: "private", category: "Marketing", department: "Marketing", keywords: ["marketing", "executive"], popularity: 87 }
];

const generateAdditionalJobs = (): JobData[] => {
  const additionalJobs: JobData[] = [];
  const baseJobs = COMPREHENSIVE_JOBS.slice(0, 10);
  
  for (let i = 11; i <= 120; i++) {
    const baseJob = baseJobs[i % baseJobs.length];
    const locations = ["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Multan"];
    const companies = ["Govt of Punjab", "PPSC", "Systems Limited", "HBL", "MCB Bank", "Jazz"];
    
    additionalJobs.push({
      ...baseJob,
      id: i.toString(),
      title: `${baseJob.title} ${Math.floor(i/10)}`,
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
const CATEGORIES = ["All", "Computer Operator", "IT", "Banking", "Marketing"];
const SORT_OPTIONS = ["Latest", "Popular", "High Salary", "Closing Soon"];

const getDaysUntilExpiry = (lastDate: string): number => {
  const date = new Date(lastDate);
  const today = new Date();
  today.setHours(0,0,0,0);
  return Math.max(0, Math.floor((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));
};

const NebulaParticles = () => {
  const particles = Array.from({ length: 50 }, (_, i) => (
    <div key={i} className="nebula-orb" style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 15}s` }} />
  ));
  return <div className="nebula-particles">{particles}</div>;
};

const HeroSection = ({ onSearch, onCategoryChange }: { onSearch: (query: string) => void; onCategoryChange: (category: string) => void }) => {
  const [heroSearch, setHeroSearch] = useState('');
  const [heroCategory, setHeroCategory] = useState('All');

  const handleSearch = () => {
    onSearch(heroSearch);
    onCategoryChange(heroCategory);
    document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="cosmic-hero">
      <NebulaParticles />
      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 2rem', maxWidth: '1000px', margin: '0 auto' }}>
        
        <div style={{ background: 'white', borderRadius: '16px', padding: '1.5rem', boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ flex: '1', minWidth: '250px', position: 'relative' }}>
              <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#3B82F6' }} />
              <input
                type="text"
                placeholder="Search jobs, companies, locations..."
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '12px', border: '1px solid #E2E8F0', fontSize: '1rem', color: '#1A202C' }}
              />
            </div>
            
            <select value={heroCategory} onChange={(e) => setHeroCategory(e.target.value)} style={{ padding: '1rem', borderRadius: '12px', border: '1px solid #E2E8F0', fontSize: '1rem', color: '#1A202C', minWidth: '180px', background: 'white' }}>
              {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            
            <button onClick={handleSearch} className="apply-btn" style={{ padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Search size={18} />
              Search Jobs
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function JobDiscoveryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Latest');
  const [displayedJobs, setDisplayedJobs] = useState(12);
  const [showFilters, setShowFilters] = useState(false);

  const filteredAndSortedJobs = useMemo(() => {
    let jobs = ALL_JOBS;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      jobs = jobs.filter(job => 
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query) ||
        job.location.toLowerCase().includes(query) ||
        job.keywords.some(keyword => keyword.toLowerCase().includes(query))
      );
    }

    if (selectedCategory !== 'All') {
      jobs = jobs.filter(job => job.category === selectedCategory);
    }

    jobs = [...jobs].sort((a, b) => {
      switch (sortBy) {
        case 'High Salary':
          return parseInt(b.salary.replace(/[^\d]/g, '')) - parseInt(a.salary.replace(/[^\d]/g, ''));
        case 'Closing Soon':
          return getDaysUntilExpiry(a.lastDate) - getDaysUntilExpiry(b.lastDate);
        case 'Popular':
          return b.popularity - a.popularity;
        default:
          return new Date(b.lastDate).getTime() - new Date(a.lastDate).getTime();
      }
    });

    return jobs;
  }, [searchQuery, selectedCategory, sortBy]);

  const jobsToShow = useMemo(() => filteredAndSortedJobs.slice(0, displayedJobs), [filteredAndSortedJobs, displayedJobs]);

  return (
    <>
      <HeroSection onSearch={setSearchQuery} onCategoryChange={setSelectedCategory} />
      
      <div id="results-section" style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem' }}>
        <div style={{ marginBottom: '2rem' }}>
          <button onClick={() => setShowFilters(!showFilters)} className="glassmorphic-btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Filter size={18} />
            Advanced Filters
            <ChevronDown size={16} style={{ transform: showFilters ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }} />
          </button>

          {showFilters && (
            <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '1.5rem', marginTop: '1rem', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div>
                  <label style={{ color: '#4A5568', marginBottom: '0.5rem', display: 'block', fontWeight: '600' }}>Category</label>
                  <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #E2E8F0', background: 'white', color: '#1A202C' }}>
                    {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ color: '#4A5568', marginBottom: '0.5rem', display: 'block', fontWeight: '600' }}>Sort By</label>
                  <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #E2E8F0', background: 'white', color: '#1A202C' }}>
                    {SORT_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'inline-block', padding: '1rem 2rem', background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)', borderRadius: '12px', color: 'white', fontWeight: '700', boxShadow: '0 4px 12px rgba(59, 130, 246, 0.2)' }}>
            {filteredAndSortedJobs.length} Jobs Found
            {selectedCategory !== 'All' && ` in ${selectedCategory}`}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
          {jobsToShow.map((job, index) => {
            const daysUntilExpiry = getDaysUntilExpiry(job.lastDate);
            const isClosingSoon = daysUntilExpiry <= 5;

            return (
              <div key={job.id} className="cosmic-glass-card card-streak" style={{ padding: '1.5rem', animationDelay: `${index * 50}ms` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <div style={{ width: '48px', height: '48px', background: job.source === 'govt' ? 'linear-gradient(135deg, #10B981, #059669)' : 'linear-gradient(135deg, #3B82F6, #2563EB)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Briefcase size={24} color="white" />
                  </div>
                  <div className="verified-badge"></div>
                  <div style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#3B82F6', padding: '0.25rem 0.75rem', borderRadius: '12px', fontSize: '0.8rem', fontWeight: '600', marginLeft: 'auto' }}>
                    {job.category}
                  </div>
                </div>

                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1A202C', marginBottom: '0.5rem' }}>{job.title}</h3>
                <p style={{ color: '#4A5568', marginBottom: '1rem', fontSize: '0.9rem' }}><strong>{job.company}</strong> • {job.companyInfo}</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#3B82F6' }}>
                    <MapPin size={16} />
                    <span>{job.location}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#10B981', fontWeight: '600' }}>
                    <span>💰</span>
                    <span>{job.salary}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#3B82F6', fontWeight: '600' }}>
                    <Users size={16} />
                    <span>{job.vacancies} Vacancies</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#4A5568', fontSize: '0.9rem' }}>
                    <CalendarDays size={16} />
                    <span>{format(new Date(job.lastDate), 'MMM dd, yyyy')}</span>
                  </div>
                  {isClosingSoon && (
                    <div style={{ background: '#EF4444', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Clock size={12} />
                      Closing Soon
                    </div>
                  )}
                </div>

                <a href={job.applyUrl} target="_blank" rel="noopener noreferrer" className="apply-btn" style={{ display: 'block', width: '100%', textAlign: 'center', textDecoration: 'none' }}>
                  Apply Now
                </a>
              </div>
            );
          })}
        </div>

        {filteredAndSortedJobs.length > displayedJobs && (
          <div style={{ textAlign: 'center' }}>
            <button onClick={() => setDisplayedJobs(prev => prev + 12)} className="glassmorphic-btn">
              LOAD MORE ({filteredAndSortedJobs.length - displayedJobs} remaining)
            </button>
          </div>
        )}
      </div>
    </>
  );
}
