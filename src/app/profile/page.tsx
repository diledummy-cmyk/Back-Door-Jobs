'use client';

import { useState, useCallback } from 'react';
import { Upload, User, FileText, Brain, MapPin, Calendar, Briefcase, Star, Eye, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';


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
  }
];

const PLATFORMS = [
  { name: 'PPSC', color: 'bg-green-500', fullName: 'Punjab Public Service Commission' },
  { name: 'FPSC', color: 'bg-blue-500', fullName: 'Federal Public Service Commission' },
  { name: 'NTS', color: 'bg-purple-500', fullName: 'National Testing Service' },
  { name: 'NJP', color: 'bg-yellow-500', fullName: 'National Job Portal' }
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
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [jobMatches, setJobMatches] = useState<JobMatch[]>([]);
  const [selectedPlatform, setSelectedPlatform] = useState<string>('All');
  

  const handleFileUpload = useCallback((file: File) => {
    setResumeFile(file);
    setIsUploading(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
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
    <div className="bg-slate-900 text-slate-50 min-h-screen p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-2">
            Profile & AI Matcher
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Build your profile, upload a resume, and get AI-matched with jobs from PPSC, FPSC, NTS & more.
          </p>
        </header>

        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)} className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-2xl mx-auto bg-slate-800/60 p-2 rounded-xl">
            <TabsTrigger value="profile" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <User className="mr-2 h-4 w-4" /> Profile
            </TabsTrigger>
            <TabsTrigger value="resume" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Upload className="mr-2 h-4 w-4" /> Resume
            </TabsTrigger>
            <TabsTrigger value="matches" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Brain className="mr-2 h-4 w-4" /> AI Matches
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="profile" className="mt-8">
            <Card className="bg-slate-800/40 border-slate-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><User /> Personal Information</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div><Label htmlFor="name">Full Name</Label><Input id="name" type="text" className="bg-slate-700/50 border-slate-600"/></div>
                  <div><Label htmlFor="cnic">CNIC</Label><Input id="cnic" type="text" className="bg-slate-700/50 border-slate-600"/></div>
                  <div><Label htmlFor="email">Email</Label><Input id="email" type="email" className="bg-slate-700/50 border-slate-600"/></div>
                  <div><Label htmlFor="phone">Phone</Label><Input id="phone" type="tel" className="bg-slate-700/50 border-slate-600"/></div>
                  <div className="md:col-span-2"><Label htmlFor="address">Address</Label><Input id="address" type="text" className="bg-slate-700/50 border-slate-600"/></div>
                  <div className="md:col-span-2"><Label htmlFor="education">Education</Label><Textarea id="education" className="bg-slate-700/50 border-slate-600"/></div>
                  <div className="md:col-span-2"><Label htmlFor="experience">Experience</Label><Textarea id="experience" className="bg-slate-700/50 border-slate-600"/></div>
                  <div className="md:col-span-2 flex justify-end"><Button>Save Profile</Button></div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="resume" className="mt-8">
             <Card className="bg-slate-800/40 border-slate-700">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><FileText /> Resume Upload & AI Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                    <div 
                      onDrop={handleDrop} 
                      onDragOver={(e) => e.preventDefault()}
                      className={cn("border-2 border-dashed border-slate-600 rounded-lg p-8 text-center transition-colors duration-300", resumeFile ? "bg-green-500/10 border-green-500" : "hover:bg-slate-700/50 hover:border-blue-500")}
                    >
                        <input
                            type="file"
                            accept=".pdf,.docx,.txt"
                            onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
                            className="hidden"
                            id="resume-upload"
                        />
                        {resumeFile ? (
                           <div>
                                <FileText className="mx-auto h-12 w-12 text-green-400 mb-4" />
                                <p className="font-semibold text-lg">{resumeFile.name}</p>
                                {isUploading && (
                                    <div className="mt-4">
                                        <Progress value={uploadProgress} className="w-full" />
                                        <p className="text-sm text-slate-400 mt-2">{uploadProgress}% Uploaded</p>
                                    </div>
                                )}
                           </div>
                        ) : (
                            <div>
                                <Upload className="mx-auto h-12 w-12 text-slate-400 mb-4" />
                                <Label htmlFor="resume-upload" className="font-semibold text-blue-400 cursor-pointer">
                                Choose a file
                                </Label>
                                <p className="text-slate-500 text-sm mt-1">or drag and drop</p>
                                <p className="text-xs text-slate-500 mt-2">PDF, DOCX, or TXT up to 5MB</p>
                            </div>
                        )}
                    </div>
                     {isAnalyzing && (
                        <div className="text-center p-6">
                            <p className="text-blue-400 text-lg animate-pulse">AI is analyzing your resume...</p>
                        </div>
                    )}
                </CardContent>
             </Card>
          </TabsContent>
          
          <TabsContent value="matches" className="mt-8">
            <Card className="bg-slate-800/40 border-slate-700">
                <CardHeader>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <CardTitle className="flex items-center gap-2"><Brain /> AI Job Matches ({filteredMatches.length} found)</CardTitle>
                      <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
                          <SelectTrigger className="w-full sm:w-[240px] bg-slate-700/50 border-slate-600">
                              <SelectValue placeholder="Filter by platform" />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-800 border-slate-700 text-white">
                              <SelectItem value="All">All Platforms</SelectItem>
                              {PLATFORMS.map(p => <SelectItem key={p.name} value={p.name}>{p.fullName}</SelectItem>)}
                          </SelectContent>
                      </Select>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {filteredMatches.length > 0 ? (
                    filteredMatches.map(job => {
                      const platform = PLATFORMS.find(p => p.name === job.platform);
                      return (
                        <Card key={job.id} className="bg-slate-900/50 border-slate-700 hover:border-blue-500 transition-colors">
                          <CardHeader>
                              <div className="flex justify-between items-start gap-2">
                                <div>
                                  <CardTitle>{job.title}</CardTitle>
                                  <CardDescription className="text-slate-400">{job.organization} • {job.department}</CardDescription>
                                </div>
                                <div className="flex flex-col items-end gap-2 flex-shrink-0">
                                   {platform && <div className={cn("text-xs font-bold px-2 py-1 rounded-full text-white", platform.color)}>{job.platform}</div>}
                                   <div className="flex items-center gap-1.5 text-yellow-400 font-semibold">
                                       <Star className="h-4 w-4"/> {job.matchScore}% Match
                                   </div>
                                </div>
                              </div>
                          </CardHeader>
                          <CardContent className="space-y-4">
                              <div className="flex items-center gap-4 text-sm text-slate-400">
                                <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4"/> {job.location}</span>
                                <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4"/> Deadline: {new Date(job.deadline).toLocaleDateString()}</span>
                              </div>
                              <div>
                                  <h4 className="text-sm font-semibold text-slate-300 mb-2">Requirements:</h4>
                                  <div className="flex flex-wrap gap-2">
                                      {job.requirements.map((req, i) => <div key={i} className="text-xs bg-blue-900/50 text-blue-300 px-2 py-1 rounded-md">{req}</div>)}
                                  </div>
                              </div>
                          </CardContent>
                          <CardContent className="flex gap-2 pt-0">
                              <Button asChild className="flex-1"><a href={job.applyUrl} target="_blank" rel="noopener noreferrer"><Briefcase className="mr-2 h-4 w-4"/> Apply Now</a></Button>
                              <Button variant="outline" className="bg-transparent border-slate-600 hover:bg-slate-700"><Eye className="mr-2 h-4 w-4"/> View Details</Button>
                          </CardContent>
                        </Card>
                      )
                    })
                  ) : (
                    <div className="text-center py-16">
                        <Brain className="mx-auto h-16 w-16 text-slate-500" />
                        <h3 className="mt-4 text-xl font-semibold">No Matches Found</h3>
                        <p className="mt-2 text-slate-400">Upload your resume to get AI-powered job matches.</p>
                    </div>
                  )}
                </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
