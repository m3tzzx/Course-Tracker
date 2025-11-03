import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Course, CurriculumItem, FilterStatus, CourseStatus, CurriculumType } from './types';
import { INITIAL_COURSES } from './constants';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { CourseDetail } from './components/CourseDetail';
import { AddCourseModal } from './components/AddCourseModal';
import { EditCourseModal } from './components/EditCourseModal';

const App: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    try {
      const storedCourses = localStorage.getItem('courses');
      if (storedCourses) {
        setCourses(JSON.parse(storedCourses));
      } else {
        setCourses(INITIAL_COURSES);
      }
    } catch (error) {
      console.error("Failed to parse courses from localStorage", error);
      setCourses(INITIAL_COURSES);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('courses', JSON.stringify(courses));
    } catch (error) {
      console.error("Failed to save courses to localStorage", error);
    }
  }, [courses]);

  const handleAddCourse = useCallback((newCourseData: Omit<Course, 'id' | 'curriculum' | 'status'>) => {
    const newCourse: Course = {
      ...newCourseData,
      id: Date.now().toString(),
      curriculum: [],
      status: CourseStatus.ACTIVE,
    };
    setCourses(prev => [newCourse, ...prev]);
    setIsAddModalOpen(false);
  }, []);

  const handleUpdateCourse = useCallback((updatedCourseData: Course) => {
    setCourses(prev => prev.map(c => (c.id === updatedCourseData.id ? updatedCourseData : c)));
    setSelectedCourse(updatedCourseData);
    setIsEditModalOpen(false);
  }, []);

  const handleDeleteCourse = useCallback((courseId: string) => {
    if (window.confirm('Are you sure you want to permanently delete this course?')) {
      setCourses(prev => prev.filter(c => c.id !== courseId));
      setSelectedCourse(null);
    }
  }, []);

  const handleToggleArchiveCourse = useCallback((courseId: string) => {
    setCourses(prev =>
      prev.map(c => {
        if (c.id === courseId) {
          const newStatus = c.status === CourseStatus.ARCHIVED ? CourseStatus.ACTIVE : CourseStatus.ARCHIVED;
          return { ...c, status: newStatus };
        }
        return c;
      })
    );
    setSelectedCourse(null);
  }, []);

  const handleToggleCurriculumItem = useCallback((courseId: string, itemId: string) => {
    setCourses(prevCourses =>
      prevCourses.map(course => {
        if (course.id === courseId) {
          const updatedCurriculum = course.curriculum.map(item =>
            item.id === itemId ? { ...item, completed: !item.completed } : item
          );
          const completedCount = updatedCurriculum.filter(item => item.completed).length;
          const totalCount = updatedCurriculum.length;
          let newStatus = course.status;
          if (course.status !== CourseStatus.ARCHIVED) {
            newStatus = totalCount > 0 && completedCount === totalCount ? CourseStatus.COMPLETED : CourseStatus.ACTIVE;
          }

          const updatedCourse = { ...course, curriculum: updatedCurriculum, status: newStatus };
          if(selectedCourse && selectedCourse.id === courseId) {
            setSelectedCourse(updatedCourse);
          }
          return updatedCourse;
        }
        return course;
      })
    );
  }, [selectedCourse]);
  
  const handleAddCurriculumItem = useCallback((courseId: string, title: string, type: CurriculumType) => {
      const newItem: CurriculumItem = {
          id: `${courseId}-${Date.now()}`,
          title,
          type,
          completed: false
      };
      setCourses(prev => prev.map(course => {
          if (course.id === courseId) {
              const updatedCourse = {
                  ...course,
                  curriculum: [...course.curriculum, newItem],
                  status: CourseStatus.ACTIVE // A new item makes it active
              };
               if(selectedCourse && selectedCourse.id === courseId) {
                setSelectedCourse(updatedCourse);
              }
              return updatedCourse;
          }
          return course;
      }));
  }, [selectedCourse]);

  const filteredCourses = useMemo(() => {
    return courses
      .filter(course => {
        if (filter === 'all') return course.status !== CourseStatus.ARCHIVED;
        if (filter === 'active') return course.status === CourseStatus.ACTIVE;
        if (filter === 'completed') return course.status === CourseStatus.COMPLETED;
        if (filter === 'archived') return course.status === CourseStatus.ARCHIVED;
        return true;
      })
      .filter(course =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
  }, [courses, filter, searchTerm]);
  
  const activeCourses = useMemo(() => courses.filter(c => c.status === CourseStatus.ACTIVE), [courses]);


  if (selectedCourse) {
    return (
      <div className="bg-dark min-h-screen text-light">
        <Header onAddCourse={() => setIsAddModalOpen(true)} />
        <CourseDetail
          course={selectedCourse}
          onBack={() => setSelectedCourse(null)}
          onToggleItem={handleToggleCurriculumItem}
          onAddItem={handleAddCurriculumItem}
          onEdit={() => setIsEditModalOpen(true)}
          onArchive={handleToggleArchiveCourse}
          onDelete={handleDeleteCourse}
        />
        {isEditModalOpen && (
          <EditCourseModal
            course={selectedCourse}
            onClose={() => setIsEditModalOpen(false)}
            onSave={handleUpdateCourse}
          />
        )}
      </div>
    );
  }

  return (
    <div className="bg-dark min-h-screen text-light">
      <Header onAddCourse={() => setIsAddModalOpen(true)} />
      <Dashboard
        courses={courses}
        activeCourses={activeCourses}
        filteredCourses={filteredCourses}
        onSelectCourse={setSelectedCourse}
        filter={filter}
        setFilter={setFilter}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
      {isAddModalOpen && (
        <AddCourseModal
          onClose={() => setIsAddModalOpen(false)}
          onAdd={handleAddCourse}
        />
      )}
    </div>
  );
};

export default App;