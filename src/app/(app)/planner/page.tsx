import SemesterCard from "@/components/planner/semester-card";
import { sampleStudent, courseCatalog } from "@/lib/data";

export default function PlannerPage() {
  const allPlannedCourses = sampleStudent.semesterPlan.flatMap(s => s.courses.map(c => c.id));
  const availableCourses = courseCatalog.filter(c => 
    !sampleStudent.completedCourses.some(completed => completed.courseId === c.id) &&
    !allPlannedCourses.includes(c.id)
  );
    
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Course Planner</h2>
        <p className="text-muted-foreground">
          Map out your academic journey, semester by semester.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {sampleStudent.semesterPlan.map(semester => (
            <SemesterCard 
                key={semester.id} 
                semester={semester}
                availableCourses={availableCourses}
            />
        ))}
      </div>
    </div>
  )
}
