'use client';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

export interface FilterState {
  location: string;
  salary: [number, number];
  experience: string;
  jobType: string;
}

interface JobFilterBarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

export function JobFilterBar({ filters, onFiltersChange }: JobFilterBarProps) {
  const handleLocationChange = (value: string) => {
    onFiltersChange({ ...filters, location: value });
  };

  const handleSalaryChange = (value: [number, number]) => {
    onFiltersChange({ ...filters, salary: value });
  };
  
  const handleExperienceChange = (value: string) => {
    onFiltersChange({ ...filters, experience: value });
  };

  const handleJobTypeChange = (value: string) => {
    onFiltersChange({ ...filters, jobType: value });
  };


  return (
    <div className="sticky top-20 z-20 bg-background/80 backdrop-blur-sm rounded-lg p-4 -mx-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
        {/* Location Filter */}
        <div className="space-y-2">
          <Label htmlFor="location-filter">Location</Label>
          <Select
            value={filters.location}
            onValueChange={handleLocationChange}
          >
            <SelectTrigger id="location-filter">
              <SelectValue placeholder="Select Location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Pakistan</SelectItem>
              <SelectItem value="Karachi">Karachi</SelectItem>
              <SelectItem value="Lahore">Lahore</SelectItem>
              <SelectItem value="Islamabad">Islamabad</SelectItem>
              <SelectItem value="Remote">Remote</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Salary Filter */}
        <div className="space-y-2">
          <Label>Salary Range (PKR)</Label>
          <div className="flex items-center gap-4 pt-2">
             <Slider
                value={filters.salary}
                onValueChange={handleSalaryChange}
                min={20000}
                max={100000}
                step={5000}
                />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{filters.salary[0]}k</span>
            <span>{filters.salary[1]}k+</span>
          </div>
        </div>

        {/* Experience Filter */}
        <div className="space-y-2">
            <Label>Experience</Label>
            <div className="flex flex-wrap gap-2">
                {['all', '0-1 yr', '1-3 yrs', '3-5 yrs', '5+ yrs', 'Fresh'].map(exp => (
                    <Button 
                        key={exp} 
                        variant={filters.experience === exp ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => handleExperienceChange(exp)}
                        className="text-xs h-8"
                    >
                        {exp.charAt(0).toUpperCase() + exp.slice(1)}
                    </Button>
                ))}
            </div>
        </div>

        {/* Job Type Filter */}
        <div className="space-y-2">
            <Label>Job Type</Label>
             <div className="flex flex-wrap gap-2">
                {['all', 'Full-Time', 'Part-Time', 'Contract', 'Internship'].map(type => (
                    <Button 
                        key={type} 
                        variant={filters.jobType === type ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => handleJobTypeChange(type)}
                        className="text-xs h-8"
                    >
                        {type}
                    </Button>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
}
