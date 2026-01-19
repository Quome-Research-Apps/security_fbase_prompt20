import type { Student, Course, Degree } from '@/lib/types';
import { PlaceHolderImages } from './placeholder-images';

const studentAvatar = PlaceHolderImages.find(img => img.id === 'student-avatar');

export const courseCatalog: Course[] = [
  { id: 'CS101', name: 'Introduction to Computer Science', credits: 3, department: 'CS', description: 'Fundamentals of programming and computer science.' },
  { id: 'CS201', name: 'Data Structures', credits: 3, department: 'CS', description: 'Study of data structures and algorithms.' },
  { id: 'CS202', name: 'Algorithms', credits: 3, department: 'CS', description: 'Advanced algorithm design and analysis.' },
  { id: 'CS301', name: 'Operating Systems', credits: 3, department: 'CS', description: 'Principles of operating system design.' },
  { id: 'CS350', name: 'Software Engineering', credits: 3, department: 'CS', description: 'Methods and tools for large-scale software development.' },
  { id: 'CS401', name: 'Artificial Intelligence', credits: 3, department: 'CS', description: 'Introduction to AI concepts and techniques.' },
  { id: 'CS410', name: 'Machine Learning', credits: 3, department: 'CS', description: 'Theory and practice of machine learning.' },
  { id: 'CS420', name: 'Computer Networks', credits: 3, department: 'CS', description: 'Protocols, and architecture of computer networks.' },
  { id: 'MATH150', name: 'Calculus I', credits: 4, department: 'MATH', description: 'Differential calculus.' },
  { id: 'MATH250', name: 'Calculus II', credits: 4, department: 'MATH', description: 'Integral calculus.' },
  { id: 'PHYS201', name: 'University Physics I', credits: 4, department: 'PHYS', description: 'Mechanics, heat, and sound.' },
  { id: 'ENGL101', name: 'Composition I', credits: 3, department: 'ENGL', description: 'College-level writing.' },
  { id: 'HIST101', name: 'World History', credits: 3, department: 'HIST', description: 'A survey of world history.' },
];

export const csDegree: Degree = {
  id: 'bs-cs',
  name: 'B.S. in Computer Science',
  totalCredits: 120,
  categories: [
    {
      id: 'core',
      name: 'CS Core Requirements',
      requirements: [
        { id: 'core-1', description: 'CS101: Intro to CS', type: 'course', courses: ['CS101'] },
        { id: 'core-2', description: 'CS201: Data Structures', type: 'course', courses: ['CS201'] },
        { id: 'core-3', description: 'CS202: Algorithms', type: 'course', courses: ['CS202'] },
        { id: 'core-4', description: 'CS301: Operating Systems', type: 'course', courses: ['CS301'] },
        { id: 'core-5', description: 'CS350: Software Engineering', type: 'course', courses: ['CS350'] },
      ],
    },
    {
      id: 'electives',
      name: 'CS Electives',
      requirements: [
        { 
          id: 'elec-1', 
          description: '9 credits of 400-level CS courses', 
          type: 'credits', 
          creditHours: 9, 
          credit_options: {
            from: ['CS401', 'CS410', 'CS420']
          }
        },
      ],
    },
    {
      id: 'math-science',
      name: 'Math & Science',
      requirements: [
        { id: 'math-1', description: 'MATH150: Calculus I', type: 'course', courses: ['MATH150'] },
        { id: 'math-2', description: 'MATH250: Calculus II', type: 'course', courses: ['MATH250'] },
        { id: 'sci-1', description: 'PHYS201: University Physics I', type: 'course', courses: ['PHYS201'] },
      ],
    },
    {
        id: 'gen-ed',
        name: 'General Education',
        requirements: [
            { id: 'gen-ed-1', description: 'ENGL101: Composition I', type: 'course', courses: ['ENGL101'] },
            { id: 'gen-ed-2', description: '3 credits of History', type: 'credits', creditHours: 3, credit_options: { from: ['HIST101'] } },
        ]
    }
  ],
};

export const sampleStudent: Student = {
  id: 'student-123',
  name: 'Alex Johnson',
  major: 'B.S. in Computer Science',
  minor: null,
  graduationYear: 2026,
  avatarUrl: studentAvatar?.imageUrl || "https://picsum.photos/seed/1/200/200",
  completedCourses: [
    { courseId: 'CS101', grade: 'A', semester: 'Fall', year: 2023 },
    { courseId: 'MATH150', grade: 'B+', semester: 'Fall', year: 2023 },
    { courseId: 'ENGL101', grade: 'A-', semester: 'Fall', year: 2023 },
    { courseId: 'CS201', grade: 'A', semester: 'Spring', year: 2024 },
    { courseId: 'MATH250', grade: 'A', semester: 'Spring', year: 2024 },
    { courseId: 'HIST101', grade: 'B', semester: 'Spring', year: 2024 },
  ],
  semesterPlan: [
    {
      id: 'fall-2024',
      name: 'Fall',
      year: 2024,
      courses: courseCatalog.filter(c => ['CS202', 'PHYS201'].includes(c.id)),
    },
    {
      id: 'spring-2025',
      name: 'Spring',
      year: 2025,
      courses: courseCatalog.filter(c => ['CS301', 'CS350'].includes(c.id)),
    },
  ],
};
