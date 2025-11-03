import React from 'react';
import { PlusIcon, BookOpenIcon } from './IconComponents';

interface HeaderProps {
  onAddCourse: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onAddCourse }) => {
  return (
    <header className="bg-gray-900 shadow-md sticky top-0 z-10 border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <BookOpenIcon className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold text-white">Course Tracker</h1>
        </div>
        <button
          onClick={onAddCourse}
          className="flex items-center justify-center bg-primary text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-primary transition-colors"
        >
          <PlusIcon className="h-5 w-5 mr-2" />
          Add Course
        </button>
      </div>
    </header>
  );
};
