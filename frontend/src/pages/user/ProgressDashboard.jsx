import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft, RefreshCw, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import progressService from '../../services/progressService';
import Statistics from '../../components/Statistics';
import LearningHistory from '../../components/LearningHistory';

/**
 * ProgressDashboard Page
 * Display user's learning progress with statistics and history
 */
const ProgressDashboard = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [progress, setProgress] = useState([]);
  const [stats, setStats] = useState({});
  const [sortBy, setSortBy] = useState('lastAccessed');
  const [filterStatus, setFilterStatus] = useState('');

  // Fetch user progress
  const fetchProgress = async () => {
    if (!user?._id) return;
    
    try {
      setRefreshing(true);
      const options = {
        sortBy,
        ...(filterStatus && { status: filterStatus })
      };
      
      const data = await progressService.getUserProgress(user._id, options);
      setProgress(data.progress || []);
      setStats(data.stats || {});
    } catch (error) {
      console.error('Error fetching progress:', error);
      toast.error(error.response?.data?.message || 'Failed to load progress');
    } finally {
      setRefreshing(false);
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchProgress();
  }, [user?._id, sortBy, filterStatus]);

  // Manual refresh
  const handleRefresh = async () => {
    await fetchProgress();
    toast.success('Progress updated!');
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Please log in to view your progress</p>
          <button
            onClick={() => navigate('/login')}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(-1)}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Learning Progress</h1>
                <p className="text-sm text-gray-600">Track your learning journey</p>
              </div>
            </div>
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="p-2 hover:bg-gray-100 rounded-lg transition disabled:opacity-50"
            >
              <RefreshCw className={`w-5 h-5 text-gray-600 ${refreshing ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Array(4).fill(0).map((_, idx) => (
                <div key={idx} className="bg-gray-200 rounded-lg h-32 animate-pulse"></div>
              ))}
            </div>
            <div className="bg-gray-200 rounded-lg h-96 animate-pulse"></div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Statistics Section */}
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Overview</h2>
              <Statistics stats={stats} loading={loading} />
            </section>

            {/* Filters */}
            <section className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                <div className="flex items-center gap-2">
                  <Filter className="w-5 h-5 text-gray-600" />
                  <span className="font-semibold text-gray-900">Filters</span>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setFilterStatus('')}
                    className={`px-4 py-2 rounded-lg font-medium transition ${
                      filterStatus === ''
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setFilterStatus('not_started')}
                    className={`px-4 py-2 rounded-lg font-medium transition ${
                      filterStatus === 'not_started'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Not Started
                  </button>
                  <button
                    onClick={() => setFilterStatus('in_progress')}
                    className={`px-4 py-2 rounded-lg font-medium transition ${
                      filterStatus === 'in_progress'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    In Progress
                  </button>
                  <button
                    onClick={() => setFilterStatus('completed')}
                    className={`px-4 py-2 rounded-lg font-medium transition ${
                      filterStatus === 'completed'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Completed
                  </button>
                </div>

                <div className="md:ml-auto">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 hover:border-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="lastAccessed">Sort: Recently Accessed</option>
                    <option value="percentage">Sort: Progress High to Low</option>
                    <option value="timeSpent">Sort: Time Spent</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Learning History Section */}
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Learning History</h2>
              <LearningHistory 
                progress={progress}
                loading={loading}
                sortBy={sortBy}
              />
            </section>

            {/* Empty State */}
            {!loading && progress.length === 0 && (
              <section className="text-center py-12">
                <p className="text-gray-500 text-lg font-medium">
                  No learning data yet
                </p>
                <p className="text-gray-400 mt-2">
                  Start exploring resources to see your progress here
                </p>
                <button
                  onClick={() => navigate('/learning-paths')}
                  className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                >
                  Explore Learning Paths
                </button>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProgressDashboard;
