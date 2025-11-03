import React from 'react';
import { Course, FilterStatus } from '../types';
import { CourseList } from './CourseList';
import { ProgressChart } from './ProgressChart';
import { SearchIcon, ArchiveIcon, CheckCircleIcon, ClockIcon, CollectionIcon } from './IconComponents';

interface DashboardProps {
  courses: Course[];
  activeCourses: Course[];
  filteredCourses: Course[];
  onSelectCourse: (course: Course) => void;
  filter: FilterStatus;
  setFilter: (filter: FilterStatus) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

interface StatCardProps {
    icon: React.ReactNode;
    title: string;
    value: number | string;
    color: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, title, value, color }) => (
    <div className="bg-gray-800 p-6 rounded-xl shadow-md flex items-center space-x-4 border border-gray-700">
        <div className={`rounded-full p-3 ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-gray-400 text-sm font-medium">{title}</p>
            <p className="text-2xl font-bold text-white">{value}</p>
        </div>
    </div>
);

export const Dashboard: React.FC<DashboardProps> = ({
  courses,
  activeCourses,
  filteredCourses,
  onSelectCourse,
  filter,
  setFilter,
  searchTerm,
  setSearchTerm,
}) => {
  const totalCourses = courses.length;
  const completedCourses = courses.filter(c => c.status === 'Completed').length;
  const inProgressCourses = courses.filter(c => c.status === 'Active').length;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard icon={<CollectionIcon className="h-6 w-6 text-white"/>} title="Total Courses" value={totalCourses} color="bg-blue-500"/>
        <StatCard icon={<CheckCircleIcon className="h-6 w-6 text-white"/>} title="Completed" value={completedCourses} color="bg-green-500"/>
        <StatCard icon={<ClockIcon className="h-6 w-6 text-white"/>} title="In Progress" value={inProgressCourses} color="bg-yellow-500"/>
      </div>

      <div className="bg-gray-800 border border-gray-700 p-6 rounded-xl shadow-md mb-8">
        <h2 className="text-xl font-semibold text-gray-200 mb-4">Progress Overview</h2>
        <ProgressChart data={activeCourses} />
      </div>

      <div className="bg-gray-800 border border-gray-700 p-6 rounded-xl shadow-md">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <div className="relative w-full md:w-1/3">
            <input
              type="text"
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon className="h-5 w-5 text-gray-400" />
            </div>
          </div>
          <div className="flex items-center space-x-2 bg-gray-700 p-1 rounded-lg">
            {(['all', 'active', 'completed', 'archived'] as FilterStatus[]).map(status => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${
                  filter === status
                    ? 'bg-primary text-white shadow'
                    : 'text-gray-300 hover:bg-gray-600'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <CourseList courses={filteredCourses} onSelectCourse={onSelectCourse} />
      </div>
    </main>
  );
};
