import { sampleStudent } from '@/lib/data';
import ProfileCard from '@/components/dashboard/profile-card';
import GpaCard from '@/components/dashboard/gpa-card';
import ProgressSummaryCard from '@/components/dashboard/progress-summary-card';
import CurrentCoursesCard from '@/components/dashboard/current-courses-card';
import { CompletedCourse } from '@/lib/types';
import { courseCatalog } from '@/lib/data';

const gradeToPoints: { [key: string]: number } = {
  'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7,
  'C+': 2.3, 'C': 2.0, 'C-': 1.7, 'D+': 1.3, 'D': 1.0, 'F': 0.0
};

function calculateGpa(courses: CompletedCourse[]) {
  let totalPoints = 0;
  let totalCredits = 0;
  
  courses.forEach(completed => {
    const course = courseCatalog.find(c => c.id === completed.courseId);
    if (!course || !gradeToPoints.hasOwnProperty(completed.grade)) return;

    const points = gradeToPoints[completed.grade] * course.credits;
    totalPoints += points;
    totalCredits += course.credits;
  });

  return totalCredits > 0 ? (totalPoints / totalCredits) : 0;
}

export default function DashboardPage() {
  const student = sampleStudent;
  const gpa = calculateGpa(student.completedCourses);
  const totalCompletedCredits = student.completedCourses.reduce((acc, c) => {
    const course = courseCatalog.find(catC => catC.id === c.courseId);
    return acc + (course?.credits || 0);
  }, 0);

  return (
    <div className="grid gap-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <ProfileCard student={student} />
        <GpaCard gpa={gpa} />
        <ProgressSummaryCard completedCredits={totalCompletedCredits} />
      </div>
      <CurrentCoursesCard 
        completedCourses={student.completedCourses} 
        courseCatalog={courseCatalog}
      />
    </div>
  );
}
