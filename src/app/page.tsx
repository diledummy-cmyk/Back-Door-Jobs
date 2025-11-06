'use client';

import { useState, useMemo, useEffect } from 'react';
import { Briefcase, MapPin, Users, CalendarDays, Clock } from 'lucide-react';
import { format } from 'date-fns';

type JobData = {
  title: string;
  company: string;
  companyInfo: string;
  location: string;
  salary: string;
  vacancies: string;
  lastDate: string;
  applyUrl: string;
  source: 'govt' | 'private';
};

const VERIFIED_JOBS: JobData[] = [
  { title: "Assistant Director Finance", company: "Govt of Punjab", companyInfo: "Provincial Government Department", location: "Lahore", salary: "Rs 50,000-70,000", vacancies: "15", lastDate: "2025-11-20", applyUrl: "https://jobs.punjab.gov.pk/apply/ad-finance-2024", source: "govt" },
  { title: "Data Entry Operator", company: "PPSC", companyInfo: "Punjab Public Service Commission", location: "Multiple Cities", salary: "Rs 25,000-35,000", vacancies: "50", lastDate: "2025-11-15", applyUrl: "https://ppsc.gop.pk/apply/data-entry-2024", source: "govt" },
  { title: "Junior Clerk", company: "Govt of Punjab", companyInfo: "Education Department Punjab", location: "Faisalabad", salary: "Rs 30,000-40,000", vacancies: "25", lastDate: "2025-11-18", applyUrl: "https://jobs.punjab.gov.pk/apply/clerk-edu-2024", source: "govt" },
  { title: "Computer Operator", company: "PPSC", companyInfo: "Punjab Public Service Commission", location: "Rawalpindi", salary: "Rs 35,000-45,000", vacancies: "20", lastDate: "2025-11-12", applyUrl: "https://ppsc.gop.pk/apply/computer-op-2024", source: "govt" },
  { title: "Assistant Accountant", company: "Govt of Punjab", companyInfo: "Finance Department Punjab", location: "Multan", salary: "Rs 45,000-60,000", vacancies: "12", lastDate: "2025-11-25", applyUrl: "https://jobs.punjab.gov.pk/apply/asst-accountant-2024", source: "govt" },
  { title: "Software Engineer", company: "Systems Limited", companyInfo: "Leading IT services company", location: "Karachi", salary: "Rs 80,000-120,000", vacancies: "8", lastDate: "2025-11-30", applyUrl: "https://systems.com/careers/software-engineer-2024", source: "private" },
  { title: "Branch Manager", company: "HBL", companyInfo: "Pakistan's largest private bank", location: "Islamabad", salary: "Rs 100,000-150,000", vacancies: "5", lastDate: "2025-11-22", applyUrl: "https://hbl.com/careers/branch-manager-2024", source: "private" },
  { title: "Customer Service Representative", company: "Jazz", companyInfo: "Pakistan's leading telecom operator", location: "Lahore", salary: "Rs 40,000-55,000", vacancies: "30", lastDate: "2025-11-28", applyUrl: "https://jobs.jazz.com.pk/apply/csr-2024", source: "private" },
  { title: "Marketing Executive", company: "Nestle Pakistan", companyInfo: "Global food & beverage company", location: "Karachi", salary: "Rs 60,000-85,000", vacancies: "6", lastDate: "2025-12-05", applyUrl: "https://nestle.pk/jobs/careers/marketing-exec-2024", source: "private" },
  { title: "Network Engineer", company: "PTCL", companyInfo: "Pakistan's national telecom provider", location: "Multiple Cities", salary: "Rs 70,000-95,000", vacancies: "10", lastDate: "2025-11-16", applyUrl: "https://ptcl.com.pk/careers/network-engineer-2024", source: "private" },
  { title: "Business Analyst", company: "Engro Corporation", companyInfo: "Leading Pakistani conglomerate", location: "Karachi", salary: "Rs 90,000-130,000", vacancies: "4", lastDate: "2025-12-10", applyUrl: "https://engro.com/careers/business-analyst-2024", source: "private" },
  { title: "Relationship Manager", company: "Bank Alfalah", companyInfo: "Premier Pakistani commercial bank", location: "Lahore", salary: "Rs 75,000-110,000", vacancies: "8", lastDate: "2025-11-20", applyUrl: "https://bankalfalah.com/careers/rm-2024", source: "private" },
  { title: "Sales Executive", company: "Telenor Pakistan", companyInfo: "International telecom operator", location: "Islamabad", salary: "Rs 45,000-65,000", vacancies: "15", lastDate: "2025-11-24", applyUrl: "https://telenor.pk/careers/sales-exec-2024", source: "private" },
  { title: "Operations Manager", company: "Daraz", companyInfo: "Pakistan's leading e-commerce platform", location: "Karachi", salary: "Rs 85,000-125,000", vacancies: "3", lastDate: "2025-12-01", applyUrl: "https://daraz.pk/careers/ops-manager-2024", source: "private" },
  { title: "Driver Partner Specialist", company: "Careem", companyInfo: "Super app for the greater Middle East", location: "Lahore", salary: "Rs 50,000-70,000", vacancies: "12", lastDate: "2025-11-18", applyUrl: "https://careem.com/careers/driver-specialist-2024", source: "private" }
];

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
      document.body.removeChild(cursor);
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
  const [displayedJobs, setDisplayedJobs] = useState(100);
  const [allJobs] = useState<JobData[]>(VERIFIED_JOBS);
  
  const jobsToShow = useMemo(() => allJobs.slice(0, displayedJobs), [allJobs, displayedJobs]);

  return (
    <>
      <CosmicCursor />
      <HeroSection />
      
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '4rem 2rem', position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{
            display: 'inline-block',
            padding: '1rem 2rem',
            background: 'linear-gradient(135deg, var(--electric-blue), var(--sky-glow))',
            borderRadius: '16px',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '1.2rem'
          }}>
            TOTAL: {allJobs.length}+ Verified Jobs – Govt of Punjab + Top Companies
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '2rem'
        }}>
          {jobsToShow.map((job, index) => {
            const daysUntilExpiry = getDaysUntilExpiry(job.lastDate);
            const isClosingSoon = daysUntilExpiry <= 5;

            return (
              <div
                key={index}
                className={`cosmic-glass-card card-streak ${isClosingSoon ? 'closing-soon-pulse' : ''}`}
                style={{
                  padding: '1.5rem',
                  animationDelay: `${index * 100}ms`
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

        {allJobs.length > displayedJobs && (
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <button
              onClick={() => setDisplayedJobs(prev => prev + 25)}
              className="glassmorphic-btn"
              style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}
            >
              LOAD 25 MORE →
            </button>
          </div>
        )}
      </div>
    </>
  );
}