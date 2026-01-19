export type Grade = 'A' | 'A-' | 'B+' | 'B' | 'B-' | 'C+' | 'C' | 'C-' | 'D+' | 'D' | 'F' | 'P' | 'IP';

export interface Course {
  id: string;
  name: string;
  credits: number;
  description: string;
  department: string;
}

export interface CompletedCourse {
  courseId: string;
  grade: Grade;
  semester: string;
  year: number;
}

export interface Semester {
  id: string;
  name: string;
  year: number;
  courses: Course[];
}

export interface Student {
  id: string;
  name: string;
  major: string;
  minor: string | null;
  graduationYear: number;
  avatarUrl: string;
  completedCourses: CompletedCourse[];
  semesterPlan: Semester[];
}

export interface Requirement {
  id: string;
  description: string;
  type: 'course' | 'credits' | 'gpa';
  // For 'course' type
  courses?: string[]; // e.g., ['CS101']
  count?: number; // e.g., take 1 from the list
  // For 'credits' type
  creditHours?: number;
  credit_options?: {
    from: string[]; // List of course IDs
    gpa?: number;
  };
  // For 'gpa' type
  minGpa?: number;
}

export interface RequirementCategory {
  id: string;
  name: string;
  requirements: Requirement[];
}

export interface Degree {
  id: string;
  name: string;
  totalCredits: number;
  categories: RequirementCategory[];
}

export type AuditStatus = 'met' | 'in-progress' | 'unmet';

export interface AuditedRequirement {
  requirement: Requirement;
  status: AuditStatus;
  notes: string;
  fulfillingCourses: (CompletedCourse | { courseId: string; grade: 'IP' })[];
}

export interface AuditedCategory {
  category: RequirementCategory;
  auditedRequirements: AuditedRequirement[];
  isMet: boolean;
}

export interface AuditResult {
  overallStatus: 'met' | 'in-progress' | 'unmet';
  auditedCategories: AuditedCategory[];
  gpa: {
    cumulative: string;
    major: string;
  };
}

export interface AiSuggestions {
  suggestedCourses: string[];
  reasoning: string;
}

export interface FullAuditResponse {
  auditResult: AuditResult;
  aiSuggestions: AiSuggestions;
}
