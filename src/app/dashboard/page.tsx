'use client';

import type { FC } from 'react';
import { useState } from 'react';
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

const DashboardPage: FC = () => {
  const [cgmData, setCgmData] = useState<CgmDataPoint[]>(initialCgmData);
  const [moodData, setMoodData] = useState<MoodDataPoint[]>(initialMoodData);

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
