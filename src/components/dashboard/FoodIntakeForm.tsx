'use client';

import type { FC } from 'react';
import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { categorizeFoodIntakeAction } from '@/lib/actions';
import type { CategorizeFoodIntakeOutput } from '@/ai/flows/food-intake-categorization';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Loader2, UtensilsCrossed } from 'lucide-react';

const formSchema = z.object({
  mealDescription: z
    .string()
    .min(10, 'Please describe your meal in more detail.'),
});

type FormData = z.infer<typeof formSchema>;

const FoodIntakeForm: FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<CategorizeFoodIntakeOutput | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { mealDescription: '' },
  });

  const onSubmit: SubmitHandler<FormData> = async data => {
    setIsLoading(true);
    setResult(null);
    setError(null);

    const response = await categorizeFoodIntakeAction(data);

    if (response.success && response.data) {
      setResult(response.data);
    } else {
      setError(response.error || 'An unknown error occurred.');
    }
    setIsLoading(false);
  };

  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle>Log Food Intake</CardTitle>
        <CardDescription>Describe your meal to get a nutrient breakdown.</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent>
            <FormField
              control={form.control}
              name="mealDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="sr-only">Meal Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., A bowl of oatmeal with berries and a coffee"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <UtensilsCrossed className="mr-2 h-4 w-4" />
              )}
              Categorize Meal
            </Button>
          </CardFooter>
        </form>
      </Form>
      {result && (
        <CardContent>
          <Card className="bg-muted/50">
            <CardHeader>
              <CardTitle className="text-lg">Nutrient Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p>
                <strong>Carbs:</strong>{' '}
                {result.nutrientBreakdown.carbs}
              </p>
              <p>
                <strong>Protein:</strong>{' '}
                {result.nutrientBreakdown.protein}
              </p>
              <p>
                <strong>Fat:</strong> {result.nutrientBreakdown.fat}
              </p>
            </CardContent>
          </Card>
        </CardContent>
      )}
      {error && (
        <CardContent>
          <p className="text-sm text-destructive">{error}</p>
        </CardContent>
      )}
    </Card>
  );
};

export default FoodIntakeForm;
