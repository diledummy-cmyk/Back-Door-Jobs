'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useState } from 'react';
import { Sparkles, LoaderCircle } from 'lucide-react';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { UserProfile } from '@/lib/types';
import { generateProfileSummary } from '@/ai/flows/generate-profile-summary';
import { useToast } from '@/hooks/use-toast';
import { userProfileData as defaultUserProfileData } from '@/lib/data';


const profileFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  headline: z.string().min(10, { message: 'Headline must be at least 10 characters.' }),
  email: z.string().email(),
  skills: z.string().min(10, { message: 'Please list some of your skills.' }),
  experience: z.string().min(20, { message: 'Experience description is too short.' }),
  summary: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

interface ProfileFormProps {
    userProfile: UserProfile;
}

export function ProfileForm({ userProfile: initialUserProfile }: ProfileFormProps) {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [userProfile, setUserProfile] = useState(initialUserProfile);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      name: userProfile.name || '',
      headline: userProfile.headline || '',
      email: userProfile.email || '',
      skills: userProfile.skills || '',
      experience: userProfile.experience || '',
      summary: userProfile.summary || '',
    },
    mode: 'onChange',
  });

  async function handleGenerateSummary() {
    setIsGenerating(true);
    const { skills, experience } = form.getValues();

    if (!skills || !experience) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Skills and Experience must be filled to generate a summary.',
      });
      setIsGenerating(false);
      return;
    }

    try {
      const result = await generateProfileSummary({ skills, experience });
      form.setValue('summary', result.summary, { shouldValidate: true });
      toast({
        title: 'Summary Generated!',
        description: 'Your AI-powered summary is ready.',
      });
    } catch (e) {
      console.error(e);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate summary. Please try again.',
      });
    } finally {
      setIsGenerating(false);
    }
  }

  function onSubmit(data: ProfileFormValues) {
    // In a real app, you'd save this data.
    // For now, we'll just update the local state.
    setUserProfile(current => ({ ...current, ...data }));
    toast({
      title: 'Profile Updated',
      description: 'Your profile has been successfully saved.',
    });
  }

  return (
    <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                    <Image src={userProfile.avatarUrl} alt={userProfile.name} width={80} height={80} className="rounded-full border-2 border-primary" data-ai-hint="person portrait"/>
                    <div>
                        <CardTitle className="text-2xl">{form.watch('name')}</CardTitle>
                        <CardDescription>{form.watch('email')}</CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Full Name</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g. Ahmed Ali" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g. ahmed@example.com" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                    <FormField
                        control={form.control}
                        name="headline"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Professional Headline</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g. Senior Software Engineer at XYZ" {...field} />
                            </FormControl>
                             <FormDescription>Your professional title or a short, impactful summary.</FormDescription>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Professional Details</CardTitle>
                    <CardDescription>This information helps our AI find the best job matches for you.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <FormField
                    control={form.control}
                    name="skills"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Skills</FormLabel>
                        <FormControl>
                            <Textarea
                            placeholder="List your skills, separated by commas (e.g., React, Node.js, Python)"
                            className="min-h-[100px]"
                            {...field}
                            />
                        </FormControl>
                        <FormDescription>This will be used by our AI to match you with jobs.</FormDescription>
                        <FormMessage />
                        </FormItem>
                    )}
                    />

                    <FormField
                    control={form.control}
                    name="experience"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Experience</FormLabel>
                        <FormControl>
                            <Textarea
                            placeholder="Describe your professional experience."
                            className="min-h-[150px]"
                            {...field}
                            />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle>AI Professional Summary</CardTitle>
                </CardHeader>
                <CardContent>
                    <FormField
                    control={form.control}
                    name="summary"
                    render={({ field }) => (
                        <FormItem>
                        <div className="flex items-center justify-between mb-4">
                            <FormLabel>Your Summary</FormLabel>
                            <Button onClick={handleGenerateSummary} variant="outline" size="sm" type="button" disabled={isGenerating}>
                            {isGenerating ? (
                                <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <Sparkles className="mr-2 h-4 w-4" />
                            )}
                            Generate with AI
                            </Button>
                        </div>
                         <FormDescription className="mb-2">
                                Click 'Generate with AI' to create a professional summary based on your skills and experience.
                            </FormDescription>
                        <FormControl>
                            <Textarea
                            
                            className="min-h-[150px]"
                            {...field}
                            />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </CardContent>
            </Card>

            <div className="flex justify-end">
                <Button type="submit" size="lg">Update Profile</Button>
            </div>
          </form>
    </Form>
  );
}
