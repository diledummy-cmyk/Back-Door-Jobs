import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

export default function EmployerPage() {
  return (
    <div className="flex flex-col gap-6">
       <div>
        <h1 className="text-3xl font-bold tracking-tight">Employer Portal</h1>
        <p className="text-muted-foreground">
          Access premium features to find the best talent in Pakistan.
        </p>
      </div>

      <Card className="mx-auto w-full max-w-2xl text-center">
        <CardHeader>
          <CardTitle className="text-2xl">Unlock Your Hiring Potential</CardTitle>
          <CardDescription>
            Our Employer Portal provides powerful tools to connect with top candidates who aren't on mainstream job boards.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
            <p>Post jobs directly to our platform, get access to our AI-matched candidate pool, and manage your company's profile to attract the right talent.</p>
            <Button size="lg" className="bg-primary text-primary-foreground">
                Sign Up for Premium <ArrowRight className="ml-2" />
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
