'use client';

import type { FC } from 'react';
import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { dietaryPreferences, moods } from '@/lib/data';
import { generateMealPlanAction } from '@/lib/actions';
import type { MealPlanOutput } from '@/ai/flows/meal-plan-generation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Sparkles } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';

const formSchema = z.object({
  dietaryPreference: z.string().optional(),
  medicalConditions: z.string().min(1, 'Required'),
  mood: z.string().min(1, 'Required'),
  cgmData: z.string().min(1, 'Required'),
});

type FormData = z.infer<typeof formSchema>;

const MealPlanGenerator: FC = () => {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<MealPlanOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { userDetails } = useAuth();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      dietaryPreference: userDetails?.dietaryPreference,
      medicalConditions: 'None',
      mood: 'Neutral',
      cgmData: '120 mg/dL at 9:00 AM',
    },
  });

  const onSubmit: SubmitHandler<FormData> = async data => {
    setIsLoading(true);
    setResult(null);
    setError(null);

    const response = await generateMealPlanAction(data);

    if (response.success && response.data) {
      setResult(response.data);
    } else {
      setError(response.error || 'An unknown error occurred.');
    }
    setIsLoading(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full shadow-md">
          <Sparkles className="mr-2 h-4 w-4 text-primary" />
          Generate Meal Plan
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] md:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Generate a New Meal Plan</DialogTitle>
          <DialogDescription>
            Fill in your details below to get a personalized meal plan from our AI.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="dietaryPreference"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Dietary Preference (leave blank to use profile setting)</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger><SelectValue placeholder="Select a preference..." /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {dietaryPreferences.map(pref => (
                        <SelectItem key={pref} value={pref}>{pref}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="medicalConditions"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Medical Conditions</FormLabel>
                  <FormControl><Input placeholder="e.g., Type 2 Diabetes" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="mood"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Current Mood</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {moods.map(mood => (<SelectItem key={mood} value={mood}>{mood}</SelectItem>))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="cgmData"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Latest CGM Data</FormLabel>
                  <FormControl><Input placeholder="e.g., 140 mg/dL at 12:00 PM" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate Plan
              </Button>
            </DialogFooter>
          </form>
        </Form>
        {result && (
          <Card className="mt-4 bg-muted/50">
            <CardHeader><CardTitle>Your Personalized Meal Plan</CardTitle></CardHeader>
            <CardContent>
              <pre className="whitespace-pre-wrap font-sans text-sm">{result.mealPlan}</pre>
            </CardContent>
          </Card>
        )}
        {error && <p className="mt-4 text-sm text-destructive">{error}</p>}
      </DialogContent>
    </Dialog>
  );
};

export default MealPlanGenerator;
