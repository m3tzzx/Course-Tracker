import React from 'react';
import { Course, CourseStatus } from '../types';
import { ProgressBar } from './ProgressBar';

interface CourseCardProps {
  course: Course;
  onSelectCourse: (course: Course) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onSelectCourse }) => {
  const completedItems = course.curriculum.filter(item => item.completed).length;
  const totalItems = course.curriculum.length;
  const progress = totalItems > 0 ? (completedItems / totalItems) * 100 : 0;

  const getStatusBadge = () => {
    switch (course.status) {
      case CourseStatus.COMPLETED:
        return <span className="text-xs font-semibold bg-green-900 text-green-300 px-2 py-1 rounded-full">Completed</span>;
      case CourseStatus.ARCHIVED:
        return <span className="text-xs font-semibold bg-gray-700 text-gray-200 px-2 py-1 rounded-full">Archived</span>;
      default:
        return <span className="text-xs font-semibold bg-blue-900 text-blue-300 px-2 py-1 rounded-full">Active</span>;
    }
  };

  return (
    <div
      onClick={() => onSelectCourse(course)}
      className="bg-gray-800 rounded-xl shadow-md hover:shadow-lg hover:bg-gray-700 transition-all cursor-pointer flex flex-col justify-between overflow-hidden border border-gray-700"
    >
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-bold text-white mb-2 pr-2">{course.title}</h3>
            {getStatusBadge()}
        </div>
        <p className="text-gray-300 text-sm h-10 overflow-hidden">{course.description}</p>
      </div>
      <div className="px-6 pb-6">
        <div className="flex justify-between items-center text-sm text-gray-400 mb-1">
          <span>Progress</span>
          <span>{completedItems}/{totalItems}</span>
        </div>
        <ProgressBar progress={progress} />
      </div>
    </div>
  );
};
