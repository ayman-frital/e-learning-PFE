import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLessonProgress } from '../../hooks/useLessonProgress';
import ProgressBar from '../ui/ProgressBar';
import certificateService from '../services/certificateService';
import { toast } from 'react-toastify';
import { Award } from 'lucide-react';

const ContinueLearningBanner = ({ pathId, pathName }) => {
  const { progressData, loading, refreshProgress } = useLessonProgress(pathId);
  const navigate = useNavigate();
  const [claiming, setClaiming] = useState(false);

  if (loading) return <div className="animate-pulse h-32 bg-gray-100 rounded-lg mb-8"></div>;
  if (!progressData) return null;

  const { percentage, nextLesson, isCompleted, certificateId } = progressData;

  const handleClaimCertificate = async () => {
    setClaiming(true);
    try {
      await certificateService.claimCertificate(pathId);
      toast.success('Certificate claimed successfully!');
      refreshProgress(); // Refresh to get the certificate ID
    } catch (error) {
      // Error handled by service
    } finally {
      setClaiming(false);
    }
  };

  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-6 text-white shadow-lg mb-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-2">
            {isCompleted ? 'Course Completed! 🎉' : 'Continue Learning'}
          </h2>
          <p className="text-blue-100 mb-4 text-lg">
            {pathName}
          </p>
          
          <div className="max-w-md">
            <div className="flex justify-between text-sm mb-1">
              <span>{percentage}% Completed</span>
              <span>{progressData.completedCount} / {progressData.totalLessons} Lessons</span>
            </div>
            <ProgressBar percentage={percentage} color="bg-white" height="h-2.5" />
          </div>
        </div>

        <div className="shrink-0">
          {isCompleted ? (
            certificateId ? (
              <button
                onClick={() => navigate(`/certificates`)} // Or specific cert view
                className="bg-yellow-400 text-yellow-900 px-6 py-3 rounded-lg font-bold hover:bg-yellow-300 transition shadow-md flex items-center gap-2"
              >
                <Award className="w-5 h-5" />
                View Certificate
              </button>
            ) : (
              <button
                onClick={handleClaimCertificate}
                disabled={claiming}
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition shadow-md flex items-center gap-2"
              >
                {claiming ? 'Claiming...' : 'Claim Certificate'}
              </button>
            )
          ) : (
            nextLesson && (
              <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm border border-white/20">
                <p className="text-xs text-blue-200 uppercase tracking-wider font-semibold mb-1">Up Next</p>
                <h3 className="font-medium text-lg mb-3 line-clamp-1">{nextLesson.title}</h3>
                <button
                  onClick={() => navigate(`/lessons/${nextLesson._id}`)}
                  className="w-full bg-white text-blue-600 px-4 py-2 rounded font-semibold hover:bg-blue-50 transition text-sm"
                >
                  Resume Lesson
                </button>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default ContinueLearningBanner;