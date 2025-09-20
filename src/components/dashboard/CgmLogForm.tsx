'use client';

import type { FC } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { FileHeart } from 'lucide-react';

interface CgmLogFormProps {
  onLogCgm: (glucose: number) => void;
}

const formSchema = z.object({
  glucose: z.coerce
    .number()
    .min(20, 'Value too low')
    .max(600, 'Value too high'),
});

type FormData = z.infer<typeof formSchema>;

const CgmLogForm: FC<CgmLogFormProps> = ({ onLogCgm }) => {
  const { toast } = useToast();
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      glucose: undefined,
    },
  });

  const onSubmit: SubmitHandler<FormData> = data => {
    onLogCgm(data.glucose);
    if (data.glucose < 80 || data.glucose > 300) {
      toast({
        variant: 'destructive',
        title: 'Alert: Glucose Out of Range',
        description: `Your reading of ${data.glucose} mg/dL is outside the target range (80-300 mg/dL).`,
      });
    } else {
      toast({
        title: 'CGM Reading Logged',
        description: `Your reading of ${data.glucose} mg/dL has been saved.`,
      });
    }
    form.reset();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="glucose"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Log Glucose Reading (mg/dL)</FormLabel>
              <FormControl>
                <div className="flex gap-2">
                  <Input type="number" placeholder="e.g., 120" {...field} />
                  <Button type="submit">
                    <FileHeart className="mr-2 h-4 w-4" /> Log
                  </Button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  );
};

export default CgmLogForm;
