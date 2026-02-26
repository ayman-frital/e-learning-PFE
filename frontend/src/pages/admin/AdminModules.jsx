import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Plus, Edit2, Trash2, ChevronLeft } from 'lucide-react';
import AdminSidebar from '../../components/AdminSidebar';
import moduleService from '../../services/moduleService';
import { toast } from 'react-toastify';

const AdminModules = () => {
  const { pathId } = useParams();
  const navigate = useNavigate();
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    order: 0,
    isPublished: false,
  });

  useEffect(() => {
    fetchModules();
  }, [pathId]);

  const fetchModules = async () => {
    try {
      setLoading(true);
      const response = await moduleService.getModulesByPath(pathId);
      setModules(response.modules || response || []);
    } catch (err) {
      toast.error('Failed to load modules');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await moduleService.updateModule(editingId, formData);
        toast.success('Module updated successfully');
      } else {
        await moduleService.createModule(pathId, formData);
        toast.success('Module created successfully');
      }
      setFormData({ title: '', description: '', order: 0, isPublished: false });
      setEditingId(null);
      setShowForm(false);
      fetchModules();
    } catch (err) {
      toast.error(editingId ? 'Failed to update module' : 'Failed to create module');
    }
  };

  const handleEdit = (module) => {
    setFormData({
      title: module.title,
      description: module.description || '',
      order: module.order || 0,
      isPublished: module.isPublished || false,
    });
    setEditingId(module._id);
    setShowForm(true);
  };

  const handleDelete = async (moduleId) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await moduleService.deleteModule(moduleId);
      toast.success('Module deleted successfully');
      fetchModules();
    } catch (err) {
      toast.error('Failed to delete module');
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ title: '', description: '', order: 0, isPublished: false });
  };

  return (
    <div className="flex gap-4 min-h-screen bg-gray-50">
      <AdminSidebar />
      <div className="flex-1 p-8">
        <div className="max-w-5xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 mb-4"
              >
                <ChevronLeft className="w-5 h-5" />
                Back
              </button>
              <h1 className="text-3xl font-bold text-gray-900">Manage Modules</h1>
            </div>
            {!showForm && (
              <button
                onClick={() => setShowForm(true)}
                className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
              >
                <Plus className="w-5 h-5" />
                New Module
              </button>
            )}
          </div>

          {/* Form */}
          {showForm && (
            <div className="bg-white rounded-lg shadow p-6 mb-8">
              <h2 className="text-xl font-bold mb-4">
                {editingId ? 'Edit Module' : 'Create Module'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-1">
                    Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    placeholder="Module title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-1">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows="4"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    placeholder="Module description"
                  ></textarea>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-1">
                      Order
                    </label>
                    <input
                      type="number"
                      name="order"
                      value={formData.order}
                      onChange={handleInputChange}
                      min="0"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-900 mt-7">
                      <input
                        type="checkbox"
                        name="isPublished"
                        checked={formData.isPublished}
                        onChange={handleInputChange}
                        className="w-4 h-4 text-indigo-600 rounded"
                      />
                      Published
                    </label>
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <button
                    type="submit"
                    className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-semibold"
                  >
                    {editingId ? 'Update' : 'Create'}
                  </button>
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="px-6 py-2 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300 transition font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Modules List */}
          {loading ? (
            <div className="animate-pulse space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-24 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          ) : modules.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No modules found</p>
            </div>
          ) : (
            <div className="space-y-4">
              {modules.map((module) => (
                <div
                  key={module._id}
                  className="bg-white rounded-lg shadow p-6 flex items-start justify-between hover:shadow-lg transition"
                >
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900">{module.title}</h3>
                    {module.description && (
                      <p className="text-gray-600 mt-2 line-clamp-2">{module.description}</p>
                    )}
                    <div className="flex gap-4 mt-3 text-sm text-gray-500">
                      <span>{module.lessons?.length || 0} lessons</span>
                      {module.isPublished && (
                        <span className="text-green-600 font-semibold">Published</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigate(`/admin/modules/${module._id}/lessons`)}
                      className="p-2 hover:bg-green-100 text-green-600 rounded transition"
                      title="Manage lessons"
                    >
                      📚
                    </button>
                    <button
                      onClick={() => handleEdit(module)}
                      className="p-2 hover:bg-blue-100 text-blue-600 rounded transition"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(module._id)}
                      className="p-2 hover:bg-red-100 text-red-600 rounded transition"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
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

export default AdminModules;
