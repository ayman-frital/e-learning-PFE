import React from 'react';
import { useNavigate } from 'react-router-dom';

const CourseProgressCard = ({ progress }) => {
  const navigate = useNavigate();
  const { pathDetails, completedCount, lastActive, _id: pathId } = progress;

  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString(undefined, {
        year: 'numeric', month: 'short', day: 'numeric'
      });
    } catch (e) {
      return '';
    }
  };

  return (
    <div 
      className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer overflow-hidden flex flex-col h-full"
      onClick={() => navigate(`/learning-paths/${pathId}`)}
    >
      <div className="h-2 bg-blue-600 w-full"></div>
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-semibold tracking-wide uppercase text-blue-600 bg-blue-50 px-2 py-1 rounded">
            Course
          </span>
          <span className="text-xs text-gray-500" title={new Date(lastActive).toLocaleString()}>
            Active {formatDate(lastActive)}
          </span>
        </div>
        
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
          {pathDetails.name}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-1">
          {pathDetails.description}
        </p>
        
        <div className="mt-auto pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-700 font-medium">
              {completedCount} Lessons Completed
            </span>
            <span className="text-blue-600 hover:text-blue-800 font-medium flex items-center">
              View Details &rarr;
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseProgressCard;