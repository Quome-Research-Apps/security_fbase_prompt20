import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { CompletedCourse, Course } from '@/lib/types';
import { Badge } from '../ui/badge';

type CurrentCoursesCardProps = {
    completedCourses: CompletedCourse[];
    courseCatalog: Course[];
};

export default function CurrentCoursesCard({ completedCourses, courseCatalog }: CurrentCoursesCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Course History</CardTitle>
        <CardDescription>A record of all courses you have completed.</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-72">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Course Code</TableHead>
                        <TableHead>Course Name</TableHead>
                        <TableHead>Credits</TableHead>
                        <TableHead>Semester</TableHead>
                        <TableHead className="text-right">Grade</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                {completedCourses.map((completed) => {
                    const course = courseCatalog.find(c => c.id === completed.courseId);
                    if (!course) return null;
                    return (
                        <TableRow key={completed.courseId + completed.semester}>
                            <TableCell className="font-medium font-code">{course.id}</TableCell>
                            <TableCell>{course.name}</TableCell>
                            <TableCell>{course.credits}</TableCell>
                            <TableCell>{completed.semester} {completed.year}</TableCell>
                            <TableCell className="text-right">
                                <Badge variant={completed.grade.startsWith('A') || completed.grade.startsWith('B') ? 'default' : 'secondary'}>
                                    {completed.grade}
                                </Badge>
                            </TableCell>
                        </TableRow>
                    );
                })}
                </TableBody>
            </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
