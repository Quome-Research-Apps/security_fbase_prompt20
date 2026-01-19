import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap } from 'lucide-react';

type GpaCardProps = {
  gpa: number;
};

export default function GpaCard({ gpa }: GpaCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Cumulative GPA</CardTitle>
        <GraduationCap className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold text-primary">{gpa.toFixed(2)}</div>
        <p className="text-xs text-muted-foreground">Based on completed courses</p>
      </CardContent>
    </Card>
  );
}
