'use client';
import { useState } from 'react';
import { Search } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';
import { Separator } from '../ui/separator';
import { Checkbox } from '../ui/checkbox';

const allLocations = [
    { id: 'all', label: 'All Pakistan' },
    { id: 'remote', label: 'Remote' },
    { id: 'karachi', label: 'Karachi' },
    { id: 'lahore', label: 'Lahore' },
    { id: 'islamabad', label: 'Islamabad' },
    { id: 'rawalpindi', label: 'Rawalpindi' },
    { id: 'faisalabad', label: 'Faisalabad' },
    { id: 'peshawar', label: 'Peshawar' },
    { id: 'multan', label: 'Multan' },
    { id: 'quetta', label: 'Quetta' },
    { id: 'hyderabad', label: 'Hyderabad' },
    { id: 'gujranwala', label: 'Gujranwala' },
    { id: 'sialkot', label: 'Sialkot' },
    { id: 'sargodha', label: 'Sargodha' },
    { id: 'bahawalpur', label: 'Bahawalpur' },
    { id: 'sukkur', label: 'Sukkur' },
    { id: 'larkana', label: 'Larkana' },
    { id: 'sheikhupura', label: 'Sheikhupura' },
    { id: 'jhang', label: 'Jhang' },
    { id: 'gujrat', label: 'Gujrat' },
    { id: 'mardan', label: 'Mardan' },
    { id: 'kasur', label: 'Kasur' },
    { id: 'rahim-yar-khan', label: 'Rahim Yar Khan' },
    { id: 'sahiwal', label: 'Sahiwal' },
    { id: 'okara', label: 'Okara' },
    { id: 'wah-cantonment', label: 'Wah Cantonment' },
    { id: 'dera-ghazi-khan', label: 'Dera Ghazi Khan' },
    { id: 'mingora', label: 'Mingora' },
    { id: 'nawabshah', label: 'Nawabshah' },
    { id: 'kamoke', label: 'Kamoke' },
    { id: 'chiniot', label: 'Chiniot' },
    { id: 'burewala', label: 'Burewala' },
    { id: 'jhelum', label: 'Jhelum' },
    { id: 'sadiqabad', label: 'Sadiqabad' },
    { id: 'abbottabad', label: 'Abbottabad' },
    { id: 'gojra', label: 'Gojra' },
    { id: 'mandi-bahauddin', label: 'Mandi Bahauddin' },
];


export function JobFilterSidebar() {
    const [salary, setSalary] = useState([20000, 150000]);
    const [locationSearch, setLocationSearch] = useState('');

    const filteredLocations = allLocations.filter(location => 
        location.label.toLowerCase().includes(locationSearch.toLowerCase())
    );

  return (
    <aside className="sticky top-20 h-[calc(100vh-80px)] w-full max-w-[280px] border-r bg-card p-4 flex-col gap-6 overflow-y-auto max-h-screen hidden md:flex">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search hidden jobs..." className="pl-10" />
      </div>

      <Accordion type="multiple" defaultValue={['sector', 'location', 'salary']} className="w-full">
        <AccordionItem value="sector">
          <AccordionTrigger>Sector</AccordionTrigger>
          <AccordionContent className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="sector-govt">Government</Label>
              <Switch id="sector-govt" />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="sector-private">Private</Label>
              <Switch id="sector-private" defaultChecked />
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="location">
          <AccordionTrigger>Location</AccordionTrigger>
          <AccordionContent>
            <div className="relative mt-2 mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                    placeholder="Search locations..." 
                    className="pl-10" 
                    value={locationSearch}
                    onChange={(e) => setLocationSearch(e.target.value)}
                />
            </div>
            <div className="mt-2 space-y-2 max-h-40 overflow-y-auto">
                {filteredLocations.map(location => (
                    <div key={location.id} className="flex items-center space-x-2">
                        <Checkbox id={`loc-${location.id}`} />
                        <Label htmlFor={`loc-${location.id}`}>{location.label}</Label>
                    </div>
                ))}
            </div>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="salary">
          <AccordionTrigger>Salary Range</AccordionTrigger>
          <AccordionContent className="pt-4">
             <Slider
                defaultValue={[20000, 150000]}
                max={300000}
                min={10000}
                step={10000}
                onValueChange={setSalary}
                />
            <div className="flex justify-between text-xs text-muted-foreground mt-2">
                <span>PKR {salary[0].toLocaleString()}</span>
                <span>PKR {salary[1].toLocaleString()}+</span>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="experience">
          <AccordionTrigger>Experience</AccordionTrigger>
          <AccordionContent>
            <RadioGroup defaultValue="all" className="mt-2 space-y-2">
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="fresh" id="exp-fresh" />
                    <Label htmlFor="exp-fresh">Fresh</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="0-1" id="exp-0-1" />
                    <Label htmlFor="exp-0-1">0-1 yr</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="1-3" id="exp-1-3" />
                    <Label htmlFor="exp-1-3">1-3 yrs</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="3-5" id="exp-3-5" />
                    <Label htmlFor="exp-3-5">3-5 yrs</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="5+" id="exp-5+" />
                    <Label htmlFor="exp-5+">5+ yrs</Label>
                </div>
            </RadioGroup>
          </AccordionContent>
        </AccordionItem>

         <AccordionItem value="jobType">
          <AccordionTrigger>Job Type</AccordionTrigger>
          <AccordionContent>
            <RadioGroup defaultValue="all" className="mt-2 space-y-2">
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="full-time" id="type-full-time" />
                    <Label htmlFor="type-full-time">Full-Time</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="part-time" id="type-part-time" />
                    <Label htmlFor="type-part-time">Part-Time</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="contract" id="type-contract" />
                    <Label htmlFor="type-contract">Contract</Label>
                </div>
                 <div className="flex items-center space-x-2">
                    <RadioGroupItem value="internship" id="type-internship" />
                    <Label htmlFor="type-internship">Internship</Label>
                </div>
            </RadioGroup>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="closing">
          <AccordionTrigger>Closing Soon</AccordionTrigger>
          <AccordionContent>
            <RadioGroup defaultValue="all" className="mt-2 space-y-2">
                 <div className="flex items-center space-x-2">
                    <RadioGroupItem value="all" id="closing-all" />
                    <Label htmlFor="closing-all">All</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="7" id="closing-7" />
                    <Label htmlFor="closing-7">Next 7 Days</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="15" id="closing-15" />
                    <Label htmlFor="closing-15">Next 15 Days</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="30" id="closing-30" />
                    <Label htmlFor="closing-30">Next 30 Days</Label>
                </div>
            </RadioGroup>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="sort">
          <AccordionTrigger>Sort By</AccordionTrigger>
          <AccordionContent>
            <RadioGroup defaultValue="newest" className="mt-2 space-y-2">
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="newest" id="sort-newest" />
                    <Label htmlFor="sort-newest">Newest First</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="salary" id="sort-salary" />
                    <Label htmlFor="sort-salary">Highest Salary</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="score" id="sort-score" />
                    <Label htmlFor="sort-score">Hidden Score</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="expiry" id="sort-expiry" />
                    <Label htmlFor="sort-expiry">Expiry Soonest</Label>
                </div>
            </RadioGroup>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <Separator />

      <div className="space-y-2">
        <Button className="w-full">Apply Filters</Button>
        <Button variant="ghost" className="w-full">Reset All</Button>
      </div>
    </aside>
  );
}
