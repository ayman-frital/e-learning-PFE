import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Download, Share2 } from 'lucide-react';
import Sidebar from '../../components/Sidebar';
import VideoPlayer from './VideoPlayer'; // Using the updated local file
import lessonService from '../../services/lessonService';
import moduleService from '../../services/moduleService';
import progressService from '../../services/progressService';
import { useLessonProgress } from '../../services/useLessonProgress';
import { toast } from 'react-toastify';

const LessonPlayer = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState(null);
  const [module, setModule] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pathId, setPathId] = useState(null);
  const [initialTime, setInitialTime] = useState(0);
  const [lastSavedTime, setLastSavedTime] = useState(0);
  const { markComplete } = useLessonProgress(pathId);

  useEffect(() => {
    fetchLesson();
  }, [lessonId]);

  const fetchLesson = async () => {
    try {
      setLoading(true);
      const response = await lessonService.getLessonById(lessonId);
      // Response: { _id, title, content, videoUrl, duration, order, ... }
      setLesson(response);

      // Resolve Path ID for progress tracking
      if (response.module) {
        if (response.module.learningPath) {
          setPathId(response.module.learningPath._id || response.module.learningPath);
        } else {
          // If learningPath not populated, fetch module details
          const moduleId = response.module._id || response.module;
          try {
            const moduleRes = await moduleService.getModuleById(moduleId);
            const mod = moduleRes.module || moduleRes;
            setPathId(mod.learningPath);
          } catch (e) {
            console.error('Failed to resolve path ID for progress', e);
          }
        }
      }

      // Fetch existing progress for resume
      const progress = await progressService.getLessonProgress(lessonId);
      if (progress && progress.lastPosition) {
        setInitialTime(progress.lastPosition);
        toast.info(`Resumed at ${Math.floor(progress.lastPosition / 60)}:${Math.floor(progress.lastPosition % 60).toString().padStart(2, '0')}`, { autoClose: 2000 });
      }
    } catch (err) {
      console.error('Error fetching lesson:', err);
      setError('Failed to load lesson');
      toast.error('Failed to load lesson');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (lesson?.videoUrl) {
      const a = document.createElement('a');
      a.href = lesson.videoUrl;
      a.download = `${lesson.title}.mp4`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: lesson?.title,
        text: `Check out this lesson: ${lesson?.title}`,
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard');
    }
  };

  const handleVideoEnd = () => {
    if (lesson && pathId) {
      const moduleId = lesson.module?._id || lesson.module;
      markComplete(lesson._id, moduleId);
    }
  };

  const handleTimeUpdate = (currentTime) => {
    // Save progress every 10 seconds
    if (lesson && pathId && Math.abs(currentTime - lastSavedTime) > 10) {
      const moduleId = lesson.module?._id || lesson.module;
      progressService.updateProgress(lesson._id, moduleId, pathId, currentTime);
      setLastSavedTime(currentTime);
    }
  };

  if (loading) {
    return (
      <div className="flex gap-4">
        <Sidebar />
        <div className="flex-1 p-8">
          <div className="max-w-5xl">
            <div className="animate-pulse">
              <div className="h-96 bg-gray-200 rounded-lg mb-6"></div>
              <div className="space-y-4">
                <div className="h-8 bg-gray-200 rounded w-2/3"></div>
                <div className="h-4 bg-gray-200 rounded w-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !lesson) {
    return (
      <div className="flex gap-4">
        <Sidebar />
        <div className="flex-1 p-8">
          <div className="max-w-5xl">
            <div className="p-6 bg-red-100 border border-red-400 text-red-700 rounded-lg">
              {error || 'Lesson not found'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-4 min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="max-w-5xl">
          {/* Header */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 mb-6"
          >
            <ChevronLeft className="w-5 h-5" />
            Back
          </button>

          {/* Video Player */}
          <div className="mb-8">
            <VideoPlayer
              videoUrl={lesson.videoUrl}
              title={lesson.title}
              autoPlay={false}
              onEnded={handleVideoEnd}
              onTimeUpdate={handleTimeUpdate}
              initialTime={initialTime}
            />
          </div>

          {/* Lesson Info */}
          <div className="bg-white rounded-lg shadow p-8">
            {/* Title & Actions */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {lesson.title}
                </h1>
                <div className="flex items-center gap-4 text-gray-600 text-sm">
                  {lesson.duration && (
                    <span>{lesson.duration} minutes</span>
                  )}
                  {lesson.order !== undefined && (
                    <span>Lesson {lesson.order + 1}</span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                {lesson.videoUrl && (
                  <button
                    onClick={handleDownload}
                    className="p-2 hover:bg-gray-100 rounded-lg transition"
                    title="Download"
                  >
                    <Download className="w-5 h-5 text-gray-600" />
                  </button>
                )}
                <button
                  onClick={handleShare}
                  className="p-2 hover:bg-gray-100 rounded-lg transition"
                  title="Share"
                >
                  <Share2 className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Content */}
            {lesson.content && (
              <div className="prose max-w-none">
                <div className="mb-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    Description
                  </h2>
                  <p className="text-gray-700 whitespace-pre-wrap">
                    {lesson.content}
                  </p>
                </div>
              </div>
            )}

            {/* Metadata */}
            <div className="border-t pt-6 mt-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Lesson ID</span>
                  <p className="text-gray-900 font-mono">{lesson._id}</p>
                </div>
                <div>
                  <span className="text-gray-500">Last Updated</span>
                  <p className="text-gray-900">
                    {new Date(lesson.updatedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex gap-4 mt-8">
            <button
              onClick={() => navigate(-1)}
              className="px-6 py-2 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300 transition font-semibold"
            >
              Back to Lessons
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonPlayer;
