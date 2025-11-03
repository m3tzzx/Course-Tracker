import React, { useState } from 'react';
import { Course, CurriculumItem, CurriculumType } from '../types';
import { ProgressBar } from './ProgressBar';
import { ArrowLeftIcon, PlusIcon, TrashIcon, ArchiveIcon, PencilIcon, BookOpenIcon, ClipboardListIcon } from './IconComponents';

interface CourseDetailProps {
  course: Course;
  onBack: () => void;
  onToggleItem: (courseId: string, itemId: string) => void;
  onAddItem: (courseId: string, title: string, type: CurriculumType) => void;
  onEdit: () => void;
  onArchive: (courseId: string) => void;
  onDelete: (courseId: string) => void;
}

export const CourseDetail: React.FC<CourseDetailProps> = ({
  course,
  onBack,
  onToggleItem,
  onAddItem,
  onEdit,
  onArchive,
  onDelete,
}) => {
  const [newItemTitle, setNewItemTitle] = useState('');
  const [newItemType, setNewItemType] = useState<CurriculumType>(CurriculumType.LESSON);
  
  const completedItems = course.curriculum.filter(item => item.completed).length;
  const totalItems = course.curriculum.length;
  const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (newItemTitle.trim()) {
      onAddItem(course.id, newItemTitle.trim(), newItemType);
      setNewItemTitle('');
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button onClick={onBack} className="flex items-center text-sm font-semibold text-primary hover:underline mb-6">
        <ArrowLeftIcon className="h-4 w-4 mr-1" />
        Back to Dashboard
      </button>

      <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-md p-6 mb-6">
        <div className="flex flex-col md:flex-row justify-between md:items-center mb-4">
            <h1 className="text-3xl font-bold text-white">{course.title}</h1>
            <div className="flex items-center space-x-2 mt-4 md:mt-0">
                <button onClick={onEdit} className="p-2 text-gray-400 hover:text-primary hover:bg-indigo-500/20 rounded-full transition-colors"><PencilIcon className="h-5 w-5"/></button>
                <button onClick={() => onArchive(course.id)} className="p-2 text-gray-400 hover:text-yellow-500 hover:bg-yellow-500/20 rounded-full transition-colors"><ArchiveIcon className="h-5 w-5"/></button>
                <button onClick={() => onDelete(course.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-500/20 rounded-full transition-colors"><TrashIcon className="h-5 w-5"/></button>
            </div>
        </div>
        <p className="text-gray-300 mb-6">{course.description}</p>
        <div className="flex justify-between items-center text-sm text-gray-400 mb-2">
          <span>Overall Progress</span>
          <span className="font-semibold text-gray-200">{progress}%</span>
        </div>
        <ProgressBar progress={progress} />
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-200 mb-4">Curriculum</h2>
        <form onSubmit={handleAddItem} className="flex flex-col sm:flex-row gap-2 mb-6">
            <input 
                type="text" 
                value={newItemTitle}
                onChange={(e) => setNewItemTitle(e.target.value)}
                placeholder={`New ${newItemType} Title...`}
                className="flex-grow p-2 bg-gray-700 text-white placeholder-gray-400 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <div className="flex items-center gap-2">
                <select 
                    value={newItemType}
                    onChange={(e) => setNewItemType(e.target.value as CurriculumType)}
                    className="p-2 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                    <option value={CurriculumType.LESSON}>Lesson</option>
                    <option value={CurriculumType.PROJECT}>Project</option>
                </select>
                <button type="submit" className="bg-primary text-white p-2 rounded-lg hover:bg-indigo-700 transition-colors">
                    <PlusIcon className="h-5 w-5" />
                </button>
            </div>
        </form>
        
        <ul className="space-y-3">
          {course.curriculum.length > 0 ? course.curriculum.map(item => (
            <li key={item.id} className="flex items-center p-3 bg-gray-700/50 rounded-lg">
                <input 
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => onToggleItem(course.id, item.id)}
                    className="h-5 w-5 rounded border-gray-500 bg-gray-700 text-primary focus:ring-primary cursor-pointer focus:ring-offset-gray-800"
                />
                <span className={`ml-3 flex-grow ${item.completed ? 'line-through text-gray-500' : 'text-white'}`}>{item.title}</span>
                {item.type === CurriculumType.LESSON ? 
                    <BookOpenIcon className="h-5 w-5 text-blue-400" /> : 
                    <ClipboardListIcon className="h-5 w-5 text-purple-400" />
                }
            </li>
          )) : (
              <p className="text-center text-gray-400 py-4">No curriculum items yet. Add one above!</p>
          )}
        </ul>
      </div>
    </main>
  );
};
