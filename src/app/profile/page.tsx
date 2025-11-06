'use client';

import { useState, useCallback } from 'react';
import { Upload, User, FileText, Brain, MapPin, Calendar, Briefcase, Star, Download, Eye, Filter } from 'lucide-react';

type UserProfile = {
  name: string;
  cnic: string;
  email: string;
  phone: string;
  address: string;
  education: string;
  skills: string[];
  experience: string;
  preferences: string[];
};

type JobMatch = {
  id: string;
  title: string;
  department: string;
  organization: string;
  platform: 'PPSC' | 'FPSC' | 'NTS' | 'JobPortal' | 'NJP';
  location: string;
  deadline: string;
  matchScore: number;
  requirements: string[];
  applyUrl: string;
};

const MOCK_JOB_MATCHES: JobMatch[] = [
  {
    id: '1',
    title: 'Assistant Director IT',
    department: 'Information Technology',
    organization: 'Punjab Public Service Commission',
    platform: 'PPSC',
    location: 'Lahore',
    deadline: '2025-12-15',
    matchScore: 95,
    requirements: ['Bachelor in IT', '3+ years experience', 'Database management'],
    applyUrl: 'https://ppsc.gop.pk/apply/ad-it-2024'
  },
  {
    id: '2',
    title: 'Computer Operator',
    department: 'Administration',
    organization: 'Federal Public Service Commission',
    platform: 'FPSC',
    location: 'Islamabad',
    deadline: '2025-11-30',
    matchScore: 88,
    requirements: ['Intermediate', 'Computer skills', 'Typing speed 40 WPM'],
    applyUrl: 'https://fpsc.gov.pk/apply/comp-op-2024'
  },
  {
    id: '3',
    title: 'Data Entry Operator',
    department: 'Health',
    organization: 'National Testing Service',
    platform: 'NTS',
    location: 'Karachi',
    deadline: '2025-12-01',
    matchScore: 82,
    requirements: ['Matric', 'MS Office', 'Data entry experience'],
    applyUrl: 'https://nts.org.pk/apply/data-entry-2024'
  },
  {
    id: '4',
    title: 'Software Engineer',
    department: 'Technology',
    organization: 'National Job Portal',
    platform: 'NJP',
    location: 'Multiple Cities',
    deadline: '2025-12-10',
    matchScore: 91,
    requirements: ['BS Computer Science', 'Programming skills', '2+ years experience'],
    applyUrl: 'https://njp.gov.pk/apply/software-eng-2024'
  }
];

const PLATFORMS = [
  { name: 'PPSC', color: '#10B981', fullName: 'Punjab Public Service Commission' },
  { name: 'FPSC', color: '#3B82F6', fullName: 'Federal Public Service Commission' },
  { name: 'NTS', color: '#8B5CF6', fullName: 'National Testing Service' },
  { name: 'NJP', color: '#F59E0B', fullName: 'National Job Portal' },
  { name: 'JobPortal', color: '#EF4444', fullName: 'Job Portal Pakistan' }
];

export default function ProfileBuilderPage() {
  const [activeTab, setActiveTab] = useState<'profile' | 'resume' | 'matches'>('profile');
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    cnic: '',
    email: '',
    phone: '',
    address: '',
    education: '',
    skills: [],
    experience: '',
    preferences: []
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [jobMatches, setJobMatches] = useState<JobMatch[]>([]);
  const [selectedPlatform, setSelectedPlatform] = useState<string>('All');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileUpload = useCallback((file: File) => {
    setResumeFile(file);
    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          // Simulate AI parsing
          setTimeout(() => {
            setIsAnalyzing(true);
            setTimeout(() => {
              setJobMatches(MOCK_JOB_MATCHES);
              setIsAnalyzing(false);
              setActiveTab('matches');
            }, 2000);
          }, 500);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    const file = files[0];
    if (file && ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'].includes(file.type)) {
      handleFileUpload(file);
    }
  }, [handleFileUpload]);

  const filteredMatches = selectedPlatform === 'All' 
    ? jobMatches 
    : jobMatches.filter(job => job.platform === selectedPlatform);

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, var(--cosmic-midnight) 0%, var(--cosmic-deep) 50%, var(--deep-blue) 100%)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{
            fontSize: '3rem',
            fontWeight: '900',
            color: 'var(--pure-white)',
            textShadow: '0 0 30px var(--electric-blue)',
            marginBottom: '1rem'
          }}>
            Profile Builder & AI Resume Matcher
          </h1>
          <p style={{ color: 'var(--light-glow)', fontSize: '1.2rem' }}>
            Build your profile, upload resume, and get AI-matched with jobs from PPSC, FPSC, NTS & more
          </p>
        </div>

        {/* Tab Navigation */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '2rem',
          background: 'rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(16px)',
          borderRadius: '16px',
          padding: '0.5rem'
        }}>
          {[
            { key: 'profile', label: 'Profile', icon: User },
            { key: 'resume', label: 'Resume Upload', icon: Upload },
            { key: 'matches', label: 'AI Job Matches', icon: Brain }
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '1rem 2rem',
                borderRadius: '12px',
                border: 'none',
                background: activeTab === key ? 'linear-gradient(135deg, var(--electric-blue), var(--sky-glow))' : 'transparent',
                color: activeTab === key ? 'white' : 'var(--light-glow)',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              <Icon size={20} />
              {label}
            </button>
          ))}
        </div>

        {/* Profile Section */}
        {activeTab === 'profile' && (
          <div style={{
            background: 'rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(16px)',
            borderRadius: '20px',
            border: '1px solid rgba(59, 130, 246, 0.3)',
            padding: '2rem'
          }}>
            <h2 style={{ color: 'var(--pure-white)', fontSize: '1.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <User size={24} />
              Personal Information
            </h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
              {[
                { key: 'name', label: 'Full Name', type: 'text' },
                { key: 'cnic', label: 'CNIC', type: 'text' },
                { key: 'email', label: 'Email', type: 'email' },
                { key: 'phone', label: 'Phone Number', type: 'tel' },
                { key: 'address', label: 'Address', type: 'text' },
                { key: 'education', label: 'Education', type: 'text' },
                { key: 'experience', label: 'Work Experience', type: 'textarea' }
              ].map(({ key, label, type }) => (
                <div key={key}>
                  <label style={{ color: 'var(--light-glow)', marginBottom: '0.5rem', display: 'block', fontWeight: '600' }}>
                    {label}
                  </label>
                  {type === 'textarea' ? (
                    <textarea
                      value={profile[key as keyof UserProfile] as string}
                      onChange={(e) => setProfile(prev => ({ ...prev, [key]: e.target.value }))}
                      rows={4}
                      style={{
                        width: '100%',
                        padding: '1rem',
                        borderRadius: '12px',
                        border: '1px solid rgba(59, 130, 246, 0.3)',
                        background: 'rgba(255, 255, 255, 0.08)',
                        color: 'var(--pure-white)',
                        fontSize: '1rem',
                        resize: 'vertical'
                      }}
                    />
                  ) : (
                    <input
                      type={type}
                      value={profile[key as keyof UserProfile] as string}
                      onChange={(e) => setProfile(prev => ({ ...prev, [key]: e.target.value }))}
                      style={{
                        width: '100%',
                        padding: '1rem',
                        borderRadius: '12px',
                        border: '1px solid rgba(59, 130, 246, 0.3)',
                        background: 'rgba(255, 255, 255, 0.08)',
                        color: 'var(--pure-white)',
                        fontSize: '1rem'
                      }}
                    />
                  )}
                </div>
              ))}
            </div>

            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
              <button
                className="glassmorphic-btn"
                style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}
              >
                Save Profile
              </button>
            </div>
          </div>
        )}

        {/* Resume Upload Section */}
        {activeTab === 'resume' && (
          <div style={{
            background: 'rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(16px)',
            borderRadius: '20px',
            border: '1px solid rgba(59, 130, 246, 0.3)',
            padding: '2rem'
          }}>
            <h2 style={{ color: 'var(--pure-white)', fontSize: '1.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FileText size={24} />
              Resume Upload & AI Analysis
            </h2>

            <div
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              style={{
                border: '2px dashed rgba(59, 130, 246, 0.5)',
                borderRadius: '16px',
                padding: '3rem',
                textAlign: 'center',
                marginBottom: '2rem',
                background: resumeFile ? 'rgba(16, 185, 129, 0.1)' : 'rgba(59, 130, 246, 0.05)',
                transition: 'all 0.3s ease'
              }}
            >
              {resumeFile ? (
                <div>
                  <FileText size={48} style={{ color: 'var(--sky-glow)', marginBottom: '1rem' }} />
                  <h3 style={{ color: 'var(--pure-white)', marginBottom: '0.5rem' }}>{resumeFile.name}</h3>
                  <p style={{ color: 'var(--light-glow)' }}>File uploaded successfully!</p>
                  {isUploading && (
                    <div style={{ marginTop: '1rem' }}>
                      <div style={{
                        width: '100%',
                        height: '8px',
                        background: 'rgba(59, 130, 246, 0.2)',
                        borderRadius: '4px',
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          width: `${uploadProgress}%`,
                          height: '100%',
                          background: 'linear-gradient(90deg, var(--electric-blue), var(--sky-glow))',
                          transition: 'width 0.3s ease'
                        }} />
                      </div>
                      <p style={{ color: 'var(--sky-glow)', marginTop: '0.5rem' }}>{uploadProgress}% uploaded</p>
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  <Upload size={48} style={{ color: 'var(--sky-glow)', marginBottom: '1rem' }} />
                  <h3 style={{ color: 'var(--pure-white)', marginBottom: '0.5rem' }}>Drop your resume here</h3>
                  <p style={{ color: 'var(--light-glow)', marginBottom: '1rem' }}>
                    Supports PDF, DOCX, and TXT files
                  </p>
                  <input
                    type="file"
                    accept=".pdf,.docx,.txt"
                    onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
                    style={{ display: 'none' }}
                    id="resume-upload"
                  />
                  <label
                    htmlFor="resume-upload"
                    className="glassmorphic-btn"
                    style={{ cursor: 'pointer', display: 'inline-block', padding: '1rem 2rem' }}
                  >
                    Choose File
                  </label>
                </div>
              )}
            </div>

            {isAnalyzing && (
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <div className="infinity-loader" style={{ margin: '0 auto 1rem' }}>
                  <div className="infinity-segment"></div>
                  <div className="infinity-segment"></div>
                  <div className="infinity-segment"></div>
                </div>
                <p style={{ color: 'var(--sky-glow)', fontSize: '1.1rem' }}>
                  AI is analyzing your resume and matching with jobs...
                </p>
              </div>
            )}
          </div>
        )}

        {/* Job Matches Section */}
        {activeTab === 'matches' && (
          <div>
            {/* Platform Filter */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.08)',
              backdropFilter: 'blur(16px)',
              borderRadius: '16px',
              padding: '1.5rem',
              marginBottom: '2rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              flexWrap: 'wrap'
            }}>
              <Filter size={20} style={{ color: 'var(--sky-glow)' }} />
              <span style={{ color: 'var(--light-glow)', fontWeight: '600' }}>Filter by Platform:</span>
              <select
                value={selectedPlatform}
                onChange={(e) => setSelectedPlatform(e.target.value)}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '8px',
                  border: '1px solid rgba(59, 130, 246, 0.3)',
                  background: 'rgba(255, 255, 255, 0.08)',
                  color: 'var(--pure-white)'
                }}
              >
                <option value="All">All Platforms</option>
                {PLATFORMS.map(platform => (
                  <option key={platform.name} value={platform.name}>
                    {platform.fullName}
                  </option>
                ))}
              </select>
            </div>

            {/* Job Matches */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.08)',
              backdropFilter: 'blur(16px)',
              borderRadius: '20px',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              padding: '2rem'
            }}>
              <h2 style={{ color: 'var(--pure-white)', fontSize: '1.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Brain size={24} />
                AI Job Matches ({filteredMatches.length} found)
              </h2>

              <div style={{ display: 'grid', gap: '1.5rem' }}>
                {filteredMatches.map((job) => {
                  const platform = PLATFORMS.find(p => p.name === job.platform);
                  return (
                    <div
                      key={job.id}
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(59, 130, 246, 0.2)',
                        borderRadius: '16px',
                        padding: '1.5rem',
                        transition: 'all 0.3s ease'
                      }}
                      className="cosmic-glass-card"
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                        <div style={{ flex: 1 }}>
                          <h3 style={{ color: 'var(--pure-white)', fontSize: '1.25rem', marginBottom: '0.5rem' }}>
                            {job.title}
                          </h3>
                          <p style={{ color: 'var(--light-glow)', marginBottom: '0.5rem' }}>
                            {job.organization} • {job.department}
                          </p>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--sky-glow)' }}>
                              <MapPin size={16} />
                              {job.location}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--light-glow)' }}>
                              <Calendar size={16} />
                              Deadline: {new Date(job.deadline).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: '1rem' }}>
                          <div style={{
                            background: platform?.color,
                            color: 'white',
                            padding: '0.5rem 1rem',
                            borderRadius: '12px',
                            fontSize: '0.9rem',
                            fontWeight: '600'
                          }}>
                            {job.platform}
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Star size={16} style={{ color: '#F59E0B' }} />
                            <span style={{ color: 'var(--pure-white)', fontWeight: '600' }}>
                              {job.matchScore}% Match
                            </span>
                          </div>
                        </div>
                      </div>

                      <div style={{ marginBottom: '1rem' }}>
                        <h4 style={{ color: 'var(--light-glow)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                          Requirements:
                        </h4>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                          {job.requirements.map((req, index) => (
                            <span
                              key={index}
                              style={{
                                background: 'rgba(59, 130, 246, 0.2)',
                                color: 'var(--sky-glow)',
                                padding: '0.25rem 0.75rem',
                                borderRadius: '12px',
                                fontSize: '0.8rem'
                              }}
                            >
                              {req}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '1rem' }}>
                        <a
                          href={job.applyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="apply-btn"
                          style={{
                            flex: 1,
                            textAlign: 'center',
                            textDecoration: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem'
                          }}
                        >
                          <Briefcase size={16} />
                          Apply Now
                        </a>
                        <button
                          className="glassmorphic-btn"
                          style={{ padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                          <Eye size={16} />
                          View Details
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {filteredMatches.length === 0 && (
                <div style={{ textAlign: 'center', padding: '3rem' }}>
                  <Brain size={48} style={{ color: 'var(--sky-glow)', marginBottom: '1rem' }} />
                  <h3 style={{ color: 'var(--pure-white)', marginBottom: '0.5rem' }}>
                    No matches found
                  </h3>
                  <p style={{ color: 'var(--light-glow)' }}>
                    Upload your resume to get AI-powered job matches
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}