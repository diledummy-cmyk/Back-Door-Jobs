import { jobsData } from '@/lib/data.tsx';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, MapPin } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Discover Hidden Jobs
        </h1>
        <p className="text-muted-foreground">
          Freshly scraped jobs from top company career pages in Pakistan.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {jobsData.map((job) => (
          <Card key={job.id} className="flex flex-col transition-transform transform hover:-translate-y-1 hover:shadow-lg">
            <CardHeader className="flex flex-row items-start gap-4">
              {job.logoComponent}
              <div className="flex-1">
                <CardTitle className="text-lg">{job.title}</CardTitle>
                <CardDescription>{job.company}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col flex-grow gap-4">
              <p className="text-sm text-muted-foreground flex-grow line-clamp-3">
                {job.description}
              </p>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{job.postedAt}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{job.type}</Badge>
              </div>
            </CardContent>
            <CardFooter>
                <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                    View Details
                </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
