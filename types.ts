
export enum CurriculumType {
  LESSON = 'Lesson',
  PROJECT = 'Project',
}

export interface CurriculumItem {
  id: string;
  title: string;
  type: CurriculumType;
  completed: boolean;
}

export enum CourseStatus {
  ACTIVE = 'Active',
  COMPLETED = 'Completed',
  ARCHIVED = 'Archived',
}

export interface Course {
  id: string;
  title: string;
  description: string;
  status: CourseStatus;
  curriculum: CurriculumItem[];
}

export type FilterStatus = 'all' | 'active' | 'completed' | 'archived';
