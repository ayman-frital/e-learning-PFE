import React from 'react';
import { CheckCircle2, Clock, PlayCircle, Target } from 'lucide-react';

/**
 * Statistics Component
 * Display learning statistics with cards
 */
const Statistics = ({ stats = {}, loading = false }) => {
  const {
    total = 0,
    completed = 0,
    inProgress = 0,
    notStarted = 0,
    averagePercentage = 0
  } = stats;

  const formatPercentage = (percent) => {
    return typeof percent === 'string' 
      ? parseFloat(percent).toFixed(1)
      : percent.toFixed(1);
  };

  // Calculate completion rate
  const completionRate = total > 0 ? ((completed / total) * 100).toFixed(1) : 0;

  const statisticCards = [
    {
      id: 1,
      label: 'Total Resources',
      value: total,
      icon: Target,
      color: 'bg-blue-50',
      iconColor: 'text-blue-600'
    },
    {
      id: 2,
      label: 'Completed',
      value: completed,
      icon: CheckCircle2,
      color: 'bg-green-50',
      iconColor: 'text-green-600'
    },
    {
      id: 3,
      label: 'In Progress',
      value: inProgress,
      icon: Clock,
      color: 'bg-yellow-50',
      iconColor: 'text-yellow-600'
    },
    {
      id: 4,
      label: 'Not Started',
      value: notStarted,
      icon: PlayCircle,
      color: 'bg-gray-50',
      iconColor: 'text-gray-600'
    }
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array(4).fill(0).map((_, idx) => (
          <div key={idx} className="bg-gray-200 rounded-lg h-32 animate-pulse"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statisticCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.id} className={`${card.color} rounded-lg p-6 border border-gray-100`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-2">
                    {card.label}
                  </p>
                  <p className="text-3xl font-bold text-gray-900">
                    {card.value}
                  </p>
                </div>
                <Icon className={`${card.iconColor} w-8 h-8`} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Completion Rate */}
        <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-6 border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Completion Rate</h3>
          <div className="space-y-3">
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-purple-600">
                {completionRate}%
              </span>
              <span className="text-sm text-gray-600">
                {completed} of {total} completed
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${completionRate}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Average Progress */}
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg p-6 border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Average Progress</h3>
          <div className="space-y-3">
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-emerald-600">
                {formatPercentage(averagePercentage)}%
              </span>
              <span className="text-sm text-gray-600">
                average across resources
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${Math.min(formatPercentage(averagePercentage), 100)}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
