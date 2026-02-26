import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/shared/hooks/redux';
import { fetchCourses } from '@/entities/course';
import { selectAllCourses, selectCourseLoading, selectCourseError } from '@/entities/course/model/selectors';
import { CourseCard } from '@/entities/course/ui/CourseCard';
import Loader from '@/shared/components/Loader';

export const CourseListWidget = ({ page = 1, level, search }) => {
  const dispatch = useAppDispatch();
  const courses = useAppSelector(selectAllCourses);
  const isLoading = useAppSelector(selectCourseLoading);
  const error = useAppSelector(selectCourseError);

  useEffect(() => {
    dispatch(fetchCourses({ page, level, search }));
  }, [dispatch, page, level, search]);

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return <div className="text-red-500 text-center p-4">Error: {error}</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {courses.map((course) => (
        <CourseCard key={course._id} course={course} />
      ))}
    </div>
  );
};