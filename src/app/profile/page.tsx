'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { dietaryPreferences } from '@/lib/data';
import Header from '@/components/dashboard/Header';
import { useAuth } from '@/hooks/use-auth';
import { Skeleton } from '@/components/ui/skeleton';


export default function ProfilePage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/signin');
    }
  }, [user, loading, router]);


  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd save the profile data.
    // For this prototype, we'll navigate to the dashboard.
    router.push('/dashboard');
  };

  if (loading || !user) {
    return (
       <div className="flex min-h-screen w-full flex-col bg-background">
         <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
          <Skeleton className="h-8 w-36" />
          <div className="ml-auto flex flex-col items-end gap-1">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-3 w-40" />
          </div>
        </header>
        <main className="flex flex-1 items-center justify-center p-4">
          <Card className="w-full max-w-3xl shadow-lg">
            <CardHeader>
              <CardTitle><Skeleton className="h-8 w-48" /></CardTitle>
              <CardDescription><Skeleton className="h-4 w-full" /></CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
               <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="grid gap-2"><Skeleton className="h-10 w-full" /></div>
                  <div className="grid gap-2"><Skeleton className="h-10 w-full" /></div>
                  <div className="grid gap-2"><Skeleton className="h-10 w-full" /></div>
                  <div className="grid gap-2"><Skeleton className="h-10 w-full" /></div>
                  <div className="grid gap-2"><Skeleton className="h-10 w-full" /></div>
                  <div className="grid gap-2"><Skeleton className="h-10 w-full" /></div>
                  <div className="grid gap-2"><Skeleton className="h-10 w-full" /></div>
                  <div className="grid gap-2"><Skeleton className="h-10 w-full" /></div>
                  <div className="grid gap-2 md:col-span-2"><Skeleton className="h-10 w-full" /></div>
               </div>
                <div className="flex justify-end gap-2">
                    <Skeleton className="h-10 w-32" />
                </div>
            </CardContent>
          </Card>
        </main>
       </div>
    )
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex flex-1 items-center justify-center p-4">
        <Card className="w-full max-w-3xl shadow-lg">
          <CardHeader>
            <CardTitle>Your Profile</CardTitle>
            <CardDescription>
              Complete your profile to get personalized insights.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSaveProfile} className="grid gap-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Jane Doe" defaultValue={user.displayName || ''} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="age">Age</Label>
                  <Input id="age" type="number" placeholder="30" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="height">Height (cm)</Label>
                  <Input id="height" type="number" placeholder="165" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input id="weight" type="number" placeholder="60" required />
                </div>
                 <div className="grid gap-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                      <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="dietary-preference">
                    Dietary Preferences
                  </Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select preference" />
                    </SelectTrigger>
                    <SelectContent>
                      {dietaryPreferences.map(pref => (
                        <SelectItem key={pref} value={pref}>
                          {pref}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="city">City & Country</Label>
                  <Input id="city" placeholder="e.g., San Francisco, USA" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="marital-status">Marital Status</Label>
                   <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="single">Single</SelectItem>
                      <SelectItem value="married">Married</SelectItem>
                      <SelectItem value="divorced">Divorced</SelectItem>
                      <SelectItem value="widowed">Widowed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                 <div className="grid gap-2 md:col-span-2">
                  <Label htmlFor="occupation">Occupation</Label>
                  <Input id="occupation" placeholder="e.g., Software Engineer" />
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button type="submit">Save and Continue</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
