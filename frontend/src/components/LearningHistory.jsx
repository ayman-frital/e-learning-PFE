import React, { useMemo } from 'react';
import { Calendar, Clock, CheckCircle2, Zap } from 'lucide-react';
import ProgressBar from './ProgressBar';

/**
 * LearningHistory Component
 * Display recent learning activity and resource progress details
 */
const LearningHistory = ({ 
  progress = [], 
  loading = false,
  sortBy = 'lastAccessed'
}) => {
  // Format date to readable string
  const formatDate = (date) => {
    if (!date) return 'Never';
    const d = new Date(date);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (d.toDateString() === today.toDateString()) {
      return `Today at ${d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`;
    } else if (d.toDateString() === yesterday.toDateString()) {
      return `Yesterday at ${d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`;
    } else {
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
  };

  // Format time spent in hours/minutes
  const formatTime = (seconds) => {
    if (!seconds) return '0 min';
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  // Sort progress data
  const sortedProgress = useMemo(() => {
    return [...progress].sort((a, b) => {
      switch (sortBy) {
        case 'percentage':
          return b.percentage - a.percentage;
        case 'timeSpent':
          return b.timeSpent - a.timeSpent;
        case 'lastAccessed':
        default:
          return new Date(b.lastAccessed || 0) - new Date(a.lastAccessed || 0);
      }
    });
  }, [progress, sortBy]);

  // Get status badge
  const getStatusBadge = (status) => {
    switch (status) {
      case 'completed':
        return {
          label: 'Completed',
          color: 'bg-green-100 text-green-800',
          icon: CheckCircle2
        };
      case 'in_progress':
        return {
          label: 'In Progress',
          color: 'bg-blue-100 text-blue-800',
          icon: Zap
        };
      default:
        return {
          label: 'Not Started',
          color: 'bg-gray-100 text-gray-800',
          icon: Clock
        };
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {Array(5).fill(0).map((_, idx) => (
          <div key={idx} className="bg-gray-100 rounded-lg h-24 animate-pulse"></div>
        ))}
      </div>
    );
  }

  if (progress.length === 0) {
    return (
      <div className="text-center py-12">
        <Clock className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-500 font-medium">No learning history yet</p>
        <p className="text-gray-400 text-sm">Start exploring resources to build your learning journey</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {sortedProgress.map((item, idx) => {
        const statusBadge = getStatusBadge(item.status);
        const StatusIcon = statusBadge.icon;
        const resourceTitle = item.resource?.title || 'Unknown Resource';
        
        return (
          <div
            key={idx}
            className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 line-clamp-2 mb-1">
                  {resourceTitle}
                </h3>
                <div className="flex flex-wrap items-center gap-3 text-xs text-gray-600">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{formatDate(item.lastAccessed)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{formatTime(item.timeSpent)}</span>
                  </div>
                </div>
              </div>
              <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusBadge.color} whitespace-nowrap ml-2`}>
                <StatusIcon className="w-3 h-3" />
                <span>{statusBadge.label}</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-2">
              <ProgressBar 
                percentage={item.percentage}
                status={item.status}
                size="sm"
                showLabel={true}
              />
            </div>

            {/* Notes if available */}
            {item.notes && (
              <p className="text-xs text-gray-600 italic mt-2 p-2 bg-gray-50 rounded">
                Note: {item.notes}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default LearningHistory;
