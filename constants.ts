
import { Course, CourseStatus, CurriculumType } from './types';

export const INITIAL_COURSES: Course[] = [
  {
    id: '1',
    title: 'React for Beginners',
    description: 'Learn the fundamentals of React, including components, hooks, and state management.',
    status: CourseStatus.ACTIVE,
    curriculum: [
      { id: '1-1', title: 'Introduction to JSX', type: CurriculumType.LESSON, completed: true },
      { id: '1-2', title: 'Functional Components', type: CurriculumType.LESSON, completed: true },
      { id: '1-3', title: 'State and Props', type: CurriculumType.LESSON, completed: false },
      { id: '1-4', title: 'Building a Todo App', type: CurriculumType.PROJECT, completed: false },
    ],
  },
  {
    id: '2',
    title: 'Advanced Tailwind CSS',
    description: 'Master Tailwind CSS with advanced techniques like theming, plugins, and responsive design.',
    status: CourseStatus.ACTIVE,
    curriculum: [
      { id: '2-1', title: 'Configuration Deep Dive', type: CurriculumType.LESSON, completed: true },
      { id: '2-2', title: 'Creating Custom Plugins', type: CurriculumType.LESSON, completed: false },
      { id: '2-3', title: 'JIT Engine Optimization', type: CurriculumType.LESSON, completed: false },
    ],
  },
  {
    id: '3',
    title: 'Node.js Backend Development',
    description: 'Build robust and scalable backend services with Node.js and Express.',
    status: CourseStatus.COMPLETED,
    curriculum: [
      { id: '3-1', title: 'Creating an Express Server', type: CurriculumType.LESSON, completed: true },
      { id: '3-2', title: 'REST API Principles', type: CurriculumType.LESSON, completed: true },
      { id: '3-3', title: 'User Authentication with JWT', type: CurriculumType.PROJECT, completed: true },
    ],
  },
];
