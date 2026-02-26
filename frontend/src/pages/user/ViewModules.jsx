import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BookOpen, Plus, Edit2, Trash2, ChevronRight } from 'lucide-react';
import Sidebar from '../../components/Sidebar';
import moduleService from '../../services/moduleService';
import { toast } from 'react-toastify';

const ViewModules = () => {
  const { pathId } = useParams();
  const navigate = useNavigate();
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchModules();
  }, [pathId]);

  const fetchModules = async () => {
    try {
      setLoading(true);
      const response = await moduleService.getModulesByPath(pathId);
      // Response structure: { learningPath: {...}, modules: [...], totalModules: N, totalLessons: M }
      const modulesData = Array.isArray(response) ? response : response.modules || [];
      setModules(modulesData);
    } catch (err) {
      console.error('Error fetching modules:', err);
      setError('Failed to load modules');
      toast.error('Failed to load modules');
    } finally {
      setLoading(false);
    }
  };

  const handleViewLessons = (moduleId) => {
    navigate(`/modules/${moduleId}/lessons`);
  };

  const handleEditModule = (moduleId) => {
    navigate(`/admin/modules/${moduleId}/edit`, { state: { pathId } });
  };

  const handleDeleteModule = async (moduleId) => {
    if (!window.confirm('Are you sure you want to delete this module?')) {
      return;
    }
    try {
      await moduleService.deleteModule(moduleId);
      toast.success('Module deleted successfully');
      fetchModules();
    } catch (err) {
      toast.error('Failed to delete module');
    }
  };

  if (loading) {
    return (
      <div className="flex gap-4">
        <Sidebar />
        <div className="flex-1 p-8">
          <div className="animate-pulse space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 bg-gray-200 rounded-lg"></div>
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
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <BookOpen className="w-8 h-8 text-indigo-600" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Modules</h1>
                <p className="text-gray-600">
                  {modules.length} module{modules.length !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          {modules.length === 0 ? (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No modules found</p>
            </div>
          ) : (
            <div className="space-y-4">
              {modules.map((module, index) => (
                <div
                  key={module._id}
                  className="bg-white rounded-lg shadow hover:shadow-lg transition p-6 border-l-4 border-indigo-600"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 cursor-pointer" onClick={() => handleViewLessons(module._id)}>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full">
                          Module {index + 1}
                        </span>
                      </div>
                      <h2 className="text-xl font-bold text-gray-900 mt-2 hover:text-indigo-600 transition">
                        {module.title}
                      </h2>
                      {module.description && (
                        <p className="text-gray-600 mt-2 line-clamp-2">{module.description}</p>
                      )}
                      <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
                        <span>{module.lessons?.length || 0} lessons</span>
                        {module.isPublished && (
                          <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-semibold">
                            Published
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleViewLessons(module._id)}
                        className="p-2 hover:bg-indigo-100 text-indigo-600 rounded transition"
                        title="View lessons"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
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

export default ViewModules;
