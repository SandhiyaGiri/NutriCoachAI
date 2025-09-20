'use client';

import type { FC } from 'react';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import {
  cgmData as initialCgmData,
  moodData as initialMoodData,
  moods,
  type CgmDataPoint,
  type MoodDataPoint,
} from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/dashboard/Header';
import CgmChart from '@/components/dashboard/CgmChart';
import MoodChart from '@/components/dashboard/MoodChart';
import CgmLogForm from '@/components/dashboard/CgmLogForm';
import MoodTracker from '@/components/dashboard/MoodTracker';
import FoodIntakeForm from '@/components/dashboard/FoodIntakeForm';
import MealPlanGenerator from '@/components/dashboard/MealPlanGenerator';
import GeneralQnaWidget from '@/components/dashboard/GeneralQnaWidget';
import { Separator } from '@/components/ui/separator';
import CgmRetrieval from '@/components/dashboard/CgmRetrieval';
import { Skeleton } from '@/components/ui/skeleton';

const DashboardPage: FC = () => {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [cgmData, setCgmData] = useState<CgmDataPoint[]>(initialCgmData);
  const [moodData, setMoodData] = useState<MoodDataPoint[]>(initialMoodData);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/signin');
    }
  }, [user, loading, router]);

  const handleLogCgm = (glucose: number): void => {
    const newEntry: CgmDataPoint = {
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
      glucose,
    };
    setCgmData(prevData => [...prevData.slice(1), newEntry]);
  };

  const handleLogMood = (mood: string): void => {
    const newEntry: MoodDataPoint = {
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
      mood,
      score: moods.indexOf(mood) + 1,
    };
    setMoodData(prevData => [...prevData.slice(1), newEntry]);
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
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-2">
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle>
                  <Skeleton className="h-6 w-3/4" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Skeleton className="h-[300px] w-full" />
              </CardContent>
            </Card>
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle>
                  <Skeleton className="h-6 w-3/4" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Skeleton className="h-[300px] w-full" />
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-2">
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle>CGM Readings (Last 7 Days)</CardTitle>
            </CardHeader>
            <CardContent>
              <CgmChart data={cgmData} />
            </CardContent>
          </Card>
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle>Mood Scores (Last 7 Days)</CardTitle>
            </CardHeader>
            <CardContent>
              <MoodChart data={moodData} />
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 md:gap-8">
           <Card className="shadow-md">
            <CardHeader>
              <CardTitle>Log Vitals</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <CgmLogForm onLogCgm={handleLogCgm} />
              <Separator />
              <MoodTracker onLogMood={handleLogMood} />
            </CardContent>
          </Card>
          <div className="space-y-4">
             <FoodIntakeForm />
             <MealPlanGenerator />
             <CgmRetrieval />
          </div>
        </div>
      </main>
      <GeneralQnaWidget />
    </div>
  );
};

export default DashboardPage;
