import React from 'react';
import { Course } from '../types';
import { CourseCard } from './CourseCard';

interface CourseListProps {
  courses: Course[];
  onSelectCourse: (course: Course) => void;
}

export const CourseList: React.FC<CourseListProps> = ({ courses, onSelectCourse }) => {
  if (courses.length === 0) {
    return (
      <div className="text-center py-16">
        <h3 className="text-xl font-semibold text-gray-200">No courses found.</h3>
        <p className="text-gray-400 mt-2">Try adjusting your search or filter.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {courses.map(course => (
        <CourseCard key={course.id} course={course} onSelectCourse={onSelectCourse} />
      ))}
    </div>
  );
};
