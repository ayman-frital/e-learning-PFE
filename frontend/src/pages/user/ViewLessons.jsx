import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Play, ChevronLeft, BookOpen } from 'lucide-react';
import Sidebar from '../../components/Sidebar';
import lessonService from '../../services/lessonService';
import moduleService from '../../services/moduleService';
import { toast } from 'react-toastify';

const ViewLessons = () => {
  const { moduleId } = useParams();
  const navigate = useNavigate();
  const [lessons, setLessons] = useState([]);
  const [module, setModule] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, [moduleId]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [lessonsRes, moduleRes] = await Promise.all([
        lessonService.getLessonsByModule(moduleId),
        moduleService.getModuleById(moduleId),
      ]);
      // Lessons response: { module: {...}, lessons: [...], totalLessons: N, totalDuration: M }
      const lessonsData = Array.isArray(lessonsRes) ? lessonsRes : lessonsRes.lessons || [];
      setLessons(lessonsData);
      // Module response: {...}
      const moduleData = moduleRes.module || moduleRes;
      setModule(moduleData);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Failed to load lessons');
      toast.error('Failed to load lessons');
    } finally {
      setLoading(false);
    }
  };

  const handleViewLesson = (lessonId) => {
    navigate(`/lessons/${lessonId}`);
  };

  if (loading) {
    return (
      <div className="flex gap-4">
        <Sidebar />
        <div className="flex-1 p-8">
          <div className="animate-pulse space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-4 min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="max-w-4xl">
          {/* Header */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 mb-6"
          >
            <ChevronLeft className="w-5 h-5" />
            Back
          </button>

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {module?.title}
            </h1>
            {module?.description && (
              <p className="text-gray-600">{module.description}</p>
            )}
            <p className="text-sm text-gray-500 mt-2">
              {lessons.length} lesson{lessons.length !== 1 ? 's' : ''}
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          {lessons.length === 0 ? (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No lessons found</p>
            </div>
          ) : (
            <div className="space-y-4">
              {lessons.map((lesson, index) => (
                <div
                  key={lesson._id}
                  onClick={() => handleViewLesson(lesson._id)}
                  className="bg-white rounded-lg shadow hover:shadow-lg transition p-6 cursor-pointer border-l-4 border-indigo-600 group"
                >
                  <div className="flex items-start gap-4">
                    {/* Thumbnail */}
                    <div className="flex-shrink-0">
                      {lesson.videoUrl ? (
                        <div className="relative w-24 h-24 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center group-hover:scale-105 transition">
                          <Play className="w-8 h-8 text-white" />
                        </div>
                      ) : (
                        <div className="w-24 h-24 bg-gray-200 rounded-lg"></div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-semibold text-indigo-600 bg-indigo-100 px-2 py-1 rounded">
                          Lesson {index + 1}
                        </span>
                        {lesson.duration && (
                          <span className="text-xs text-gray-500">
                            {lesson.duration} min
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition">
                        {lesson.title}
                      </h3>
                      {lesson.content && (
                        <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                          {lesson.content}
                        </p>
                      )}
                    </div>

                    {/* Arrow */}
                    <div className="text-gray-400 group-hover:text-indigo-600 transition">
                      <Play className="w-5 h-5 transform rotate-180" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ViewLessons;
