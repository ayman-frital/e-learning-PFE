import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Plus, Edit2, Trash2, ChevronLeft } from 'lucide-react';
import AdminSidebar from '../../components/AdminSidebar';
import lessonService from '../../services/lessonService';
import moduleService from '../../services/moduleService';
import { toast } from 'react-toastify';

const AdminLessons = () => {
  const { moduleId } = useParams();
  const navigate = useNavigate();
  const [lessons, setLessons] = useState([]);
  const [module, setModule] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    videoUrl: '',
    duration: 0,
    order: 0,
    isPublished: true,
  });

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
      setLessons(lessonsRes.lessons || lessonsRes || []);
      setModule(moduleRes.module || moduleRes);
    } catch (err) {
      toast.error('Failed to load lessons');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await lessonService.updateLesson(editingId, formData);
        toast.success('Lesson updated successfully');
      } else {
        await lessonService.createLesson(moduleId, formData);
        toast.success('Lesson created successfully');
      }
      setFormData({ title: '', description: '', content: '', videoUrl: '', duration: 0, order: 0, isPublished: true });
      setEditingId(null);
      setShowForm(false);
      fetchData();
    } catch (err) {
      toast.error(editingId ? 'Failed to update lesson' : 'Failed to create lesson');
      console.error(err);
    }
  };

  const handleEdit = (lesson) => {
    setFormData({
      title: lesson.title,
      description: lesson.description || '',
      content: lesson.content || '',
      videoUrl: lesson.videoUrl || '',
      duration: lesson.duration || 0,
      order: lesson.order || 0,
      isPublished: lesson.isPublished !== false,
    });
    setEditingId(lesson._id);
    setShowForm(true);
  };

  const handleDelete = async (lessonId) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await lessonService.deleteLesson(lessonId);
      toast.success('Lesson deleted successfully');
      fetchData();
    } catch (err) {
      toast.error('Failed to delete lesson');
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ title: '', description: '', content: '', videoUrl: '', duration: 0, order: 0, isPublished: true });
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
              <h1 className="text-3xl font-bold text-gray-900">Manage Lessons</h1>
              {module && <p className="text-gray-600">Module: {module.title}</p>}
            </div>
            {!showForm && (
              <button
                onClick={() => setShowForm(true)}
                className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
              >
                <Plus className="w-5 h-5" />
                New Lesson
              </button>
            )}
          </div>

          {/* Form */}
          {showForm && (
            <div className="bg-white rounded-lg shadow p-6 mb-8">
              <h2 className="text-xl font-bold mb-4">
                {editingId ? 'Edit Lesson' : 'Create Lesson'}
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
                    placeholder="Lesson title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-1">
                    Description
                  </label>
                  <input
                    type="text"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    placeholder="Brief description"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-1">
                    Content
                  </label>
                  <textarea
                    name="content"
                    value={formData.content}
                    onChange={handleInputChange}
                    rows="4"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    placeholder="Lesson content/description"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-1">
                    Video URL
                  </label>
                  <input
                    type="url"
                    name="videoUrl"
                    value={formData.videoUrl}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    placeholder="https://example.com/video.mp4"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-1">
                      Duration (minutes)
                    </label>
                    <input
                      type="number"
                      name="duration"
                      value={formData.duration}
                      onChange={handleInputChange}
                      min="0"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    />
                  </div>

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

                  <div className="flex items-end">
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                      <input
                        type="checkbox"
                        name="isPublished"
                        checked={formData.isPublished}
                        onChange={handleInputChange}
                        className="w-4 h-4 border border-gray-300 rounded"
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

          {/* Lessons List */}
          {loading ? (
            <div className="animate-pulse space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-24 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          ) : lessons.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No lessons found</p>
            </div>
          ) : (
            <div className="space-y-4">
              {lessons.map((lesson) => (
                <div
                  key={lesson._id}
                  className="bg-white rounded-lg shadow p-6 flex items-start justify-between hover:shadow-lg transition"
                >
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900">{lesson.title}</h3>
                    {lesson.content && (
                      <p className="text-gray-600 mt-2 line-clamp-2">{lesson.content}</p>
                    )}
                    <div className="flex gap-4 mt-3 text-sm text-gray-500">
                      {lesson.duration && <span>{lesson.duration} min</span>}
                      {lesson.videoUrl && (
                        <span className="text-blue-600 font-semibold">Has video</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEdit(lesson)}
                      className="p-2 hover:bg-blue-100 text-blue-600 rounded transition"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(lesson._id)}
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

export default AdminLessons;
