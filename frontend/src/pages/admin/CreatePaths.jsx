import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, Save, Trash2 } from "lucide-react";
import AdminSidebar from "../../components/AdminSidebar";
import learningPathService from "../../services/learningPathService";
import categoryService from "../../services/categoryService";
import { toast } from "react-toastify";

const CreatePaths = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(true);
  
  const [learningPath, setLearningPath] = useState({
    category: "",
    name: "",
    description: "",
    technologies: [],
    isPublished: false,
  });

  const [currentTech, setCurrentTech] = useState({
    name: "",
    description: "",
    icon: "",
    resources: [],
  });

  const [currentResource, setCurrentResource] = useState({
    type: "video",
    title: "",
    url: "",
    description: "",
    difficulty: "beginner",
  });

  const [isAddingTech, setIsAddingTech] = useState(false);
  const [isAddingResource, setIsAddingResource] = useState(false);
  const [activeTechIndex, setActiveTechIndex] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setFormLoading(true);
      const data = await categoryService.getAllCategories(false);
      setCategories(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error loading categories:", err);
      toast.error("Failed to load categories");
      setCategories([]);
    } finally {
      setFormLoading(false);
    }
  };

  const handlePathChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLearningPath({
      ...learningPath,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleTechChange = (e) => {
    setCurrentTech({
      ...currentTech,
      [e.target.name]: e.target.value,
    });
  };

  const handleResourceChange = (e) => {
    setCurrentResource({
      ...currentResource,
      [e.target.name]: e.target.value,
    });
  };

  const handleIconUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("icon", file);

    try {
      const response = await fetch("http://localhost:5000/api/upload-icon", {
        method: "POST",
        body: formData,
        credentials: 'include'
      });
      
      if (!response.ok) throw new Error("Upload failed");
      const data = await response.json();

      setCurrentTech({
        ...currentTech,
        icon: `/icons/${data.filename}`,
      });
      toast.success("Icon uploaded successfully");
    } catch (error) {
      console.error("Error uploading icon:", error);
      toast.error("Failed to upload icon");
    }
  };

  const addTechnology = () => {
    if (!currentTech.name || !currentTech.description) {
      toast.error("Technology name and description are required");
      return;
    }

    setLearningPath({
      ...learningPath,
      technologies: [...learningPath.technologies, { ...currentTech, resources: [] }],
    });

    setCurrentTech({
      name: "",
      description: "",
      icon: "",
      resources: [],
    });

    setIsAddingTech(false);
  };

  const addResource = () => {
    if (!currentResource.title || !currentResource.url) {
      toast.error("Resource title and URL are required");
      return;
    }

    const updatedTechnologies = [...learningPath.technologies];
    updatedTechnologies[activeTechIndex].resources.push({ ...currentResource });

    setLearningPath({
      ...learningPath,
      technologies: updatedTechnologies,
    });

    setCurrentResource({
      type: "video",
      title: "",
      url: "",
      description: "",
      difficulty: "beginner",
    });

    setIsAddingResource(false);
  };

  const removeTechnology = (index) => {
    const updatedTechnologies = learningPath.technologies.filter((_, i) => i !== index);
    setLearningPath({
      ...learningPath,
      technologies: updatedTechnologies,
    });
    if (activeTechIndex === index) {
      setActiveTechIndex(null);
    }
  };

  const removeResource = (techIndex, resourceIndex) => {
    const updatedTechnologies = [...learningPath.technologies];
    updatedTechnologies[techIndex].resources = updatedTechnologies[techIndex].resources.filter(
      (_, i) => i !== resourceIndex
    );

    setLearningPath({
      ...learningPath,
      technologies: updatedTechnologies,
    });
  };

  const saveLearningPath = async () => {
    if (!learningPath.category) {
      toast.error("Please select a category");
      return;
    }

    if (!learningPath.name || !learningPath.description) {
      toast.error("Path name and description are required");
      return;
    }

    try {
      setLoading(true);
      await learningPathService.createLearningPath({
        categoryId: learningPath.category,
        name: learningPath.name,
        description: learningPath.description,
        technologies: learningPath.technologies,
        isPublished: learningPath.isPublished,
      });

      toast.success("Learning path created successfully!");
      setTimeout(() => navigate("/admin/learning-paths/all"), 2000);
    } catch (error) {
      console.error("Error saving learning path:", error);
      toast.error(error.message || "Failed to create learning path");
    } finally {
      setLoading(false);
    }
  };

  const getTechIcon = (iconPath) => {
    if (!iconPath) return null;
    return <img src={iconPath} alt="Tech Icon" className="w-6 h-6 rounded" />;
  };

  const getResourceIcon = (type) => {
    const icons = {
      video: "🎥",
      book: "📚",
      mindmap: "🧠",
    };
    return <span className="text-lg">{icons[type] || "📄"}</span>;
  };

  return (
    <div className="flex">
      <AdminSidebar />
      <div className="flex-1 p-6 max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="text-indigo-600 hover:text-indigo-700"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-bold">Create Learning Path</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Path Details */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Path Details</h2>

            {formLoading ? (
              <div className="animate-pulse space-y-4">
                <div className="h-10 bg-gray-200 rounded"></div>
                <div className="h-10 bg-gray-200 rounded"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
              </div>
            ) : (
              <>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Category *</label>
                  <select
                    name="category"
                    value={learningPath.category}
                    onChange={handlePathChange}
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    required
                  >
                    <option value="">Select a category</option>
                    {categories.map((cat) => (
                      <option key={cat._id} value={cat._id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Path Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={learningPath.name}
                    onChange={handlePathChange}
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    placeholder="e.g., React Fundamentals"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Description *</label>
                  <textarea
                    name="description"
                    value={learningPath.description}
                    onChange={handlePathChange}
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-600 h-32"
                    placeholder="Describe this learning path..."
                    required
                  />
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="isPublished"
                    name="isPublished"
                    checked={learningPath.isPublished}
                    onChange={handlePathChange}
                    className="w-4 h-4 border border-gray-300 rounded"
                  />
                  <label htmlFor="isPublished" className="text-sm font-medium">
                    Publish immediately
                  </label>
                </div>
              </>
            )}
          </div>

          {/* Technologies */}
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Technologies</h2>
              {!isAddingTech && (
                <button
                  onClick={() => setIsAddingTech(true)}
                  className="flex items-center gap-1 text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                >
                  ➕ Add Technology
                </button>
              )}
            </div>

            {isAddingTech ? (
              <div className="border p-4 rounded mb-4">
                <h3 className="font-medium mb-2">New Technology</h3>
                <div className="mb-3">
                  <label className="block text-sm font-medium mb-1">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={currentTech.name}
                    onChange={handleTechChange}
                    className="w-full p-2 border rounded"
                    placeholder="React, Node.js, etc."
                  />
                </div>

                <div className="mb-3">
                  <label className="block text-sm font-medium mb-1">Description</label>
                  <textarea
                    name="description"
                    value={currentTech.description}
                    onChange={handleTechChange}
                    className="w-full p-2 border rounded"
                    placeholder="Describe this technology..."
                  />
                </div>

                <div className="mb-3">
                  <label className="block text-sm font-medium mb-1">Icon</label>
                  <input
                    type="file"
                    name="icon"
                    onChange={handleIconUpload}
                    className="w-full p-2 border rounded"
                    accept="image/*"
                  />
                </div>

                <div className="flex justify-end gap-2 mt-4">
                  <button
                    onClick={() => setIsAddingTech(false)}
                    className="px-3 py-1 text-gray-600 border rounded hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={addTechnology}
                    className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700"
                  >
                    Add
                  </button>
                </div>
              </div>
            ) : (
              <div className="max-h-64 overflow-y-auto">
                {learningPath.technologies.length === 0 ? (
                  <p className="text-gray-500 italic">No technologies added yet.</p>
                ) : (
                  learningPath.technologies.map((tech, index) => (
                    <div
                      key={index}
                      className={`border p-3 rounded mb-2 cursor-pointer ${
                        activeTechIndex === index ? "border-indigo-500 bg-indigo-50" : ""
                      }`}
                      onClick={() => setActiveTechIndex(activeTechIndex === index ? null : index)}
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          {getTechIcon(tech.icon)}
                          <h3 className="font-medium">{tech.name}</h3>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeTechnology(index);
                          }}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <p className="text-sm text-gray-600 truncate">{tech.description}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Resources for Active Technology */}
        {activeTechIndex !== null && (
          <div className="mt-6 bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">
                Resources for {learningPath?.technologies[activeTechIndex]?.name}
              </h2>
              {!isAddingResource && (
                <button
                  onClick={() => setIsAddingResource(true)}
                  className="flex items-center gap-1 text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                >
                  ➕ Add Resource
                </button>
              )}
            </div>

            {isAddingResource ? (
              <div className="border p-4 rounded mb-4">
                <h3 className="font-medium mb-2">New Resource</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Type</label>
                    <select
                      name="type"
                      value={currentResource.type}
                      onChange={handleResourceChange}
                      className="w-full p-2 border rounded"
                    >
                      <option value="video">Video</option>
                      <option value="book">Book</option>
                      <option value="mindmap">Mindmap</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Difficulty</label>
                    <select
                      name="difficulty"
                      value={currentResource.difficulty}
                      onChange={handleResourceChange}
                      className="w-full p-2 border rounded"
                    >
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </div>
                </div>

                <div className="mt-3">
                  <label className="block text-sm font-medium mb-1">Title</label>
                  <input
                    type="text"
                    name="title"
                    value={currentResource.title}
                    onChange={handleResourceChange}
                    className="w-full p-2 border rounded"
                    placeholder="Resource title"
                  />
                </div>

                <div className="mt-3">
                  <label className="block text-sm font-medium mb-1">URL</label>
                  <input
                    type="url"
                    name="url"
                    value={currentResource.url}
                    onChange={handleResourceChange}
                    className="w-full p-2 border rounded"
                    placeholder="https://example.com/resource"
                  />
                </div>

                <div className="mt-3">
                  <label className="block text-sm font-medium mb-1">Description</label>
                  <textarea
                    name="description"
                    value={currentResource.description}
                    onChange={handleResourceChange}
                    className="w-full p-2 border rounded"
                    placeholder="Describe this resource..."
                  />
                </div>

                <div className="flex justify-end gap-2 mt-4">
                  <button
                    onClick={() => setIsAddingResource(false)}
                    className="px-3 py-1 text-gray-600 border rounded hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={addResource}
                    className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700"
                  >
                    Add
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {learningPath.technologies[activeTechIndex].resources.map((resource, index) => (
                  <div key={index} className="border p-3 rounded flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {getResourceIcon(resource.type)}
                      <div>
                        <h4 className="font-medium">{resource.title}</h4>
                        <p className="text-sm text-gray-600">{resource.description}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => removeResource(activeTechIndex, index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Save Learning Path Button */}
        <div className="mt-6 flex gap-3">
          <button
            onClick={saveLearningPath}
            disabled={loading}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <Save size={16} /> {loading ? "Saving..." : "Save Learning Path"}
          </button>
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreatePaths;