import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bot } from 'lucide-react';
import type { AiSuggestions } from '@/lib/types';
import { courseCatalog } from '@/lib/data';

type AiCourseSuggestionsProps = {
  suggestions: AiSuggestions;
};

export default function AiCourseSuggestions({ suggestions }: AiCourseSuggestionsProps) {
  return (
    <Card className="bg-primary/5">
      <CardHeader>
        <div className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-primary"/>
            <CardTitle>AI Course Suggestions</CardTitle>
        </div>
        <CardDescription>Based on your progress, here are some recommended courses.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
            <h4 className="font-semibold mb-2">Suggested Courses</h4>
            <div className="flex flex-wrap gap-2">
            {suggestions.suggestedCourses.map(courseId => {
                const course = courseCatalog.find(c => c.id === courseId);
                return (
                    <Badge key={courseId} variant="default" className="text-sm font-normal">
                    <span className="font-code font-semibold">{courseId}</span>
                    {course ? `: ${course.name}` : ''}
                    </Badge>
                );
            })}
            </div>
        </div>
        <div>
            <h4 className="font-semibold mb-2">Reasoning</h4>
            <p className="text-sm text-muted-foreground bg-background/50 p-3 rounded-md border">
                {suggestions.reasoning}
            </p>
        </div>
      </CardContent>
    </Card>
  );
}
