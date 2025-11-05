import { getJobMatches } from '@/app/matches/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export const revalidate = 0; // Disable caching for this page

export default async function MatchesPage() {
  const matches = await getJobMatches();

  return (
    <div className="flex flex-col gap-6">
       <div>
        <h1 className="text-3xl font-bold tracking-tight">AI-Powered Job Matches</h1>
        <p className="text-muted-foreground">
          Jobs matched to your profile by our AI, tailored for the Pakistani market.
        </p>
      </div>

      <div className="space-y-6">
        {matches.map(({ job, matchScore, reasons }) => (
          <Card key={job.id}>
            <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex items-start gap-4">
                        {job.logoComponent}
                        <div>
                            <CardTitle className="text-lg">{job.title}</CardTitle>
                            <CardDescription>{job.company} - {job.location}</CardDescription>
                        </div>
                    </div>
                    <div className="flex-shrink-0">
                         <Badge variant="secondary" className="text-base py-1 px-3">
                            {matchScore}% Match
                        </Badge>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <span className="text-sm font-semibold">Match Score</span>
                <Progress value={matchScore} className="h-2 mt-1" />
              </div>
              <div>
                <span className="text-sm font-semibold">AI Reasoning</span>
                <p className="text-sm text-muted-foreground mt-1 rounded-md border bg-muted/50 p-3">
                  {reasons}
                </p>
              </div>
              <div className="flex gap-2">
                <Button className="bg-primary text-primary-foreground">Apply Now</Button>
                <Button variant="outline">View Job</Button>
              </div>
            </CardContent>
          </Card>
        ))}
         {matches.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <h3 className="text-xl font-semibold">No Matches Found</h3>
              <p className="text-muted-foreground mt-2">
                We couldn&apos;t find any AI-powered matches right now.
                <br />
                Make sure your profile is complete and check back later.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
