'use server';

import {
  AuditResult,
  AuditedCategory,
  AuditedRequirement,
  AuditStatus,
  CompletedCourse,
  Degree,
  Requirement,
  Student,
  AiSuggestions,
  FullAuditResponse,
} from '@/lib/types';
import { suggestRelevantCourses } from '@/ai/flows/suggest-relevant-courses';
import { courseCatalog } from './data';

const gradeToPoints: Record<string, number> = {
  'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7,
  'C+': 2.3, 'C': 2.0, 'C-': 1.7, 'D+': 1.3, 'D': 1.0, 'F': 0.0
};

function calculateGpa(courses: CompletedCourse[]) {
  let totalPoints = 0;
  let totalCredits = 0;
  let majorPoints = 0;
  let majorCredits = 0;

  courses.forEach(completed => {
    const course = courseCatalog.find(c => c.id === completed.courseId);
    if (!course || !gradeToPoints.hasOwnProperty(completed.grade)) return;

    const points = gradeToPoints[completed.grade] * course.credits;
    totalPoints += points;
    totalCredits += course.credits;

    if (course.department === 'CS') {
      majorPoints += points;
      majorCredits += course.credits;
    }
  });

  const cumulative = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : '0.00';
  const major = majorCredits > 0 ? (majorPoints / majorCredits).toFixed(2) : '0.00';

  return { cumulative, major };
}

function auditRequirement(
  req: Requirement,
  completedCourses: CompletedCourse[],
  plannedCourses: { courseId: string; grade: 'IP' }[]
): AuditedRequirement {
  const allStudentCourses = [...completedCourses.map(c => c.courseId), ...plannedCourses.map(p => p.courseId)];
  const allCoursesWithGrades = [...completedCourses, ...plannedCourses];

  const fulfillingCourses: (CompletedCourse | { courseId: string; grade: 'IP' })[] = [];

  let status: AuditStatus = 'unmet';
  let notes = '';

  if (req.type === 'course') {
    const requiredCourses = req.courses || [];
    const needed = req.count || requiredCourses.length;
    let found = 0;
    
    for (const reqCourse of requiredCourses) {
        if(allStudentCourses.includes(reqCourse)) {
            found++;
            const foundCourse = allCoursesWithGrades.find(c => c.courseId === reqCourse);
            if(foundCourse) fulfillingCourses.push(foundCourse);
        }
    }
    
    if (found >= needed) {
      status = fulfillingCourses.every(c => c.grade !== 'IP') ? 'met' : 'in-progress';
    }
    notes = `Fulfilled ${found} of ${needed} required courses.`;

  } else if (req.type === 'credits') {
    let creditsEarned = 0;
    let creditsInProgress = 0;
    const fromCourses = req.credit_options?.from || [];

    completedCourses.forEach(c => {
      const course = courseCatalog.find(catC => catC.id === c.courseId);
      if (course && fromCourses.includes(c.courseId)) {
        creditsEarned += course.credits;
        fulfillingCourses.push(c);
      }
    });

    plannedCourses.forEach(p => {
      const course = courseCatalog.find(catC => catC.id === p.courseId);
      if (course && fromCourses.includes(p.courseId)) {
        creditsInProgress += course.credits;
        fulfillingCourses.push(p);
      }
    });
    
    if(creditsEarned >= (req.creditHours || 0)) {
        status = 'met';
    } else if (creditsEarned + creditsInProgress >= (req.creditHours || 0)) {
        status = 'in-progress';
    }
    notes = `Fulfilled ${creditsEarned} of ${req.creditHours} credits. ${creditsInProgress} in progress.`;
  }

  return { requirement: req, status, notes, fulfillingCourses };
}


export async function runAudit(
    student: Student,
    degree: Degree
  ): Promise<FullAuditResponse | { error: string }> {
  try {
    const plannedCourses = student.semesterPlan.flatMap(s => s.courses.map(c => ({ courseId: c.id, grade: 'IP' as const })));

    const auditedCategories: AuditedCategory[] = degree.categories.map(cat => {
      const auditedRequirements = cat.requirements.map(req => auditRequirement(req, student.completedCourses, plannedCourses));
      const isMet = auditedRequirements.every(ar => ar.status === 'met');
      return { category: cat, auditedRequirements, isMet };
    });

    const allMet = auditedCategories.every(ac => ac.isMet);
    const anyInProgress = auditedCategories.some(ac => ac.auditedRequirements.some(ar => ar.status === 'in-progress'));

    const overallStatus: AuditStatus = allMet ? 'met' : anyInProgress ? 'in-progress' : 'unmet';

    const gpa = calculateGpa(student.completedCourses);
    
    const auditResult: AuditResult = {
      overallStatus,
      auditedCategories,
      gpa,
    };

    const academicHistory = student.completedCourses
      .map(c => `${c.courseId} (${c.grade})`)
      .join(', ');
    const remainingRequirements = auditedCategories
      .flatMap(ac => ac.auditedRequirements)
      .filter(ar => ar.status !== 'met')
      .map(ar => ar.requirement.description)
      .join('; ');

    const aiSuggestions: AiSuggestions = await suggestRelevantCourses({
      academicHistory,
      remainingRequirements,
      major: student.major,
    });

    return { auditResult, aiSuggestions };
  } catch (error) {
    console.error("Error running audit:", error);
    return { error: "An unexpected error occurred while running the audit." };
  }
}
