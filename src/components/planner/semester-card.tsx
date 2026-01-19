import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { Course, Semester } from "@/lib/types";
import AddCourseDialog from "./add-course-dialog";
import { Badge } from "../ui/badge";

type SemesterCardProps = {
    semester: Semester;
    availableCourses: Course[];
};

export default function SemesterCard({ semester, availableCourses }: SemesterCardProps) {
    const totalCredits = semester.courses.reduce((sum, course) => sum + course.credits, 0);

  return (
    <Card className="flex flex-col">
        <CardHeader>
            <div className="flex justify-between items-center">
                <CardTitle>{semester.name} {semester.year}</CardTitle>
                <Badge variant="secondary">{totalCredits} Credits</Badge>
            </div>
            <CardDescription>
                {semester.courses.length} courses planned
            </CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col justify-between space-y-4">
            <ul className="space-y-2">
                {semester.courses.map(course => (
                    <li key={course.id} className="text-sm p-2 rounded-md border bg-background hover:bg-accent/10 transition-colors">
                        <div className="flex justify-between">
                            <span className="font-medium">{course.name}</span>
                            <span className="text-muted-foreground font-code">{course.id}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{course.credits} credits</p>
                    </li>
                ))}
                 {semester.courses.length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-4">No courses planned for this semester.</p>
                )}
            </ul>
           <AddCourseDialog availableCourses={availableCourses} />
        </CardContent>
    </Card>
  );
}
