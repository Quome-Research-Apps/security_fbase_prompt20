import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle } from 'lucide-react';

type ProgressSummaryCardProps = {
    completedCredits: number;
};

const TOTAL_CREDITS = 120;

export default function ProgressSummaryCard({ completedCredits }: ProgressSummaryCardProps) {
    const progressPercentage = (completedCredits / TOTAL_CREDITS) * 100;
  return (
    <Card>
        <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center justify-between">
                Degree Progress
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardTitle>
            <CardDescription>{completedCredits} of {TOTAL_CREDITS} credits completed</CardDescription>
        </CardHeader>
        <CardContent>
            <Progress value={progressPercentage} aria-label={`${Math.round(progressPercentage)}% complete`} />
            <p className="text-center text-lg font-bold text-primary mt-2">{Math.round(progressPercentage)}%</p>
        </CardContent>
    </Card>
  );
}
