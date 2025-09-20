'use client';

import type { FC } from 'react';
import { useState } from 'react';
import { getCgmReadingsAction } from '@/lib/actions';
import type { GetCgmReadingsOutput } from '@/ai/flows/cgm-readings-retrieval';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Loader2, DatabaseZap } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const CgmRetrieval: FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GetCgmReadingsOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  const handleRetrieve = async () => {
    if (!user) return;
    setIsLoading(true);
    setResult(null);
    setError(null);

    const response = await getCgmReadingsAction({ userId: user.uid });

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
        <CardTitle>Retrieve CGM Data</CardTitle>
        <CardDescription>
          Click the button to fetch the latest CGM readings from your records.
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Button
          onClick={handleRetrieve}
          disabled={isLoading || !user}
          className="w-full"
        >
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <DatabaseZap className="mr-2 h-4 w-4" />
          )}
          Fetch CGM Readings
        </Button>
      </CardFooter>
      {result && (
        <CardContent>
          {result.readings.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Glucose (mg/dL)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {result.readings.map((reading, index) => (
                  <TableRow key={index}>
                    <TableCell>{reading.date}</TableCell>
                    <TableCell className="text-right">
                      {reading.glucose}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p>No CGM records available.</p>
          )}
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

export default CgmRetrieval;
