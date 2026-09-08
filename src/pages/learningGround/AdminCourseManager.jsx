// AdminCourseManager.jsx
import React, { useState, useEffect } from 'react';
import { Trash2, Edit2, Plus, Save, X } from 'lucide-react';
import axiosClient from '../../utils/axiosClient';
import { useNavigate } from 'react-router';


import Header from '../../components/learningGround/Header';
import Footer from '../../components/learningGround/Footer';

export default function AdminCourseManager() {

    const navigate = useNavigate();
  
  const [courses, setCourses] = useState([]);
  const [isEditing, setIsEditing] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    chapters: '',
    items: '',
    price: '',
    topics: [''],
    projects: [''],
    color: '',
    featured: false,
    isActive: true,
  });

  /* ---------------- FETCH COURSES ---------------- */
  const fetchCourses = async () => {
    try {
      const res = await axiosClient.get('/course/admin/getcourse');
      setCourses(res.data || []);
    } catch (err) {
      console.error('Failed to fetch courses:', err);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const resetForm = () => {
    setIsEditing(null);
    setFormData({
      title: '',
      category: '',
      chapters: '',
      items: '',
      price: '',
      topics: [''],
      projects: [''],
      color: '',
      featured: false,
      isActive: true,
    });
  };

  /* ---------------- CREATE / UPDATE ---------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();
    const dataToSend = {
      ...formData,
      chapters: Number(formData.chapters),
      items: Number(formData.items),
      price: Number(formData.price),
      topics: formData.topics.filter((t) => t.trim() !== ''),
      projects: formData.projects.filter((p) => p.trim() !== ''),
    };

    try {
      if (isEditing) {
        await axiosClient.put(`/course/admin/updatecourse/${isEditing}`, dataToSend);
      } else {
        await axiosClient.post('/course/admin/createcourse', dataToSend);
      }
      resetForm();
      fetchCourses();
    } catch (err) {
      console.error('Failed to submit course:', err);
    }
  };

  /* ---------------- DELETE ---------------- */
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this course?')) return;
    try {
      await axiosClient.delete(`/course/admin/deletecourse/${id}`);
      fetchCourses();
    } catch (err) {
      console.error('Failed to delete course:', err);
    }
  };

  /* ---------------- ARRAY FIELDS ---------------- */
  const handleArrayChange = (field, index, value) => {
    setFormData((prev) => {
      const arr = [...prev[field]];
      arr[index] = value;
      return { ...prev, [field]: arr };
    });
  };

  const addArrayItem = (field) => {
    setFormData((prev) => ({ ...prev, [field]: [...prev[field], ''] }));
  };

  const removeArrayItem = (field, index) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  return (
  <div className="min-h-screen flex flex-col">

    {/* HEADER */}
    <Header />

    {/* MAIN */}
    <div className="flex-1 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-6">

      <div className="max-w-7xl mx-auto">

<div className="flex justify-between items-center mb-8">
  <h1 className="text-3xl font-bold">Admin Course Manager</h1>

  <button
    onClick={() => navigate(-1)}
    className="btn btn-sm bg-white/10 text-white border border-white/20 hover:bg-white/20"
  >
    Back
  </button>
</div>
        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white/10 backdrop-blur-lg p-6 rounded-xl mb-10 border border-white/20 shadow-xl"
        >
          <h2 className="text-xl mb-4 flex items-center gap-2">
            {isEditing ? <Edit2 size={20} /> : <Plus size={20} />}
            {isEditing ? 'Edit Course' : 'Create Course'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              placeholder="Title"
              value={formData.title}
              onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
              className="bg-white/10 p-2 rounded border border-white/20"
              required
            />

            <input
              placeholder="Category"
              value={formData.category}
              onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
              className="bg-white/10 p-2 rounded border border-white/20"
              required
            />

            <input
              type="number"
              placeholder="Chapters"
              value={formData.chapters}
              onChange={(e) => setFormData((prev) => ({ ...prev, chapters: e.target.value }))}
              className="bg-white/10 p-2 rounded border border-white/20"
              required
            />

            <input
              type="number"
              placeholder="Items"
              value={formData.items}
              onChange={(e) => setFormData((prev) => ({ ...prev, items: e.target.value }))}
              className="bg-white/10 p-2 rounded border border-white/20"
              required
            />

            <input
              type="number"
              placeholder="Price"
              value={formData.price}
              onChange={(e) => setFormData((prev) => ({ ...prev, price: e.target.value }))}
              className="bg-white/10 p-2 rounded border border-white/20"
              required
            />

            <input
              type="text"
              placeholder="Color (e.g., #FF0000)"
              value={formData.color}
              onChange={(e) => setFormData((prev) => ({ ...prev, color: e.target.value }))}
              className="bg-white/10 p-2 rounded border border-white/20"
            />

            <div className="flex items-center gap-2 bg-white/10 p-2 rounded border border-white/20">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData((prev) => ({ ...prev, featured: e.target.checked }))}
                className="w-5 h-5 accent-yellow-400 cursor-pointer"
              />
              <label>Featured</label>
            </div>

            <div className="flex items-center gap-2 bg-white/10 p-2 rounded border border-white/20">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(e) => setFormData((prev) => ({ ...prev, isActive: e.target.checked }))}
                className="w-5 h-5 accent-green-400 cursor-pointer"
              />
              <label>Active</label>
            </div>
          </div>

          {/* Topics */}
          <div className="mt-4">
            <label className="block mb-1 font-bold">Topics</label>
            {formData.topics.map((topic, idx) => (
              <div key={idx} className="flex gap-2 mb-1">
                <input
                  placeholder={`Topic ${idx + 1}`}
                  value={topic}
                  onChange={(e) => handleArrayChange('topics', idx, e.target.value)}
                  className="flex-1 bg-white/10 p-2 rounded border border-white/20"
                />
                <button
                  type="button"
                  onClick={() => removeArrayItem('topics', idx)}
                  className="bg-gradient-to-r from-red-500 to-pink-500 p-2 rounded"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => addArrayItem('topics')}
              className="bg-green-600 px-3 py-1 rounded mt-1 hover:bg-green-500"
            >
              + Add Topic
            </button>
          </div>

          {/* Projects */}
          <div className="mt-4">
            <label className="block mb-1 font-bold">Projects</label>
            {formData.projects.map((proj, idx) => (
              <div key={idx} className="flex gap-2 mb-1">
                <input
                  placeholder={`Project ${idx + 1}`}
                  value={proj}
                  onChange={(e) => handleArrayChange('projects', idx, e.target.value)}
                  className="flex-1 bg-white/10 p-2 rounded border border-white/20"
                />
                <button
                  type="button"
                  onClick={() => removeArrayItem('projects', idx)}
                  className="bg-gradient-to-r from-red-500 to-pink-500 p-2 rounded"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => addArrayItem('projects')}
              className="bg-green-600 px-3 py-1 rounded mt-1 hover:bg-green-500"
            >
              + Add Project
            </button>
          </div>

          {/* Submit */}
          <div className="mt-6 flex gap-2">
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition"
            >
              <Save size={18} /> {isEditing ? 'Update' : 'Create'}
            </button>

            {isEditing && (
              <button
                type="button"
                onClick={resetForm}
                className="bg-white/10 border border-white/20 p-2 rounded hover:bg-white/20"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </form>

        {/* Course List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((c) => (
            <div
              key={c._id}
              className="bg-white/10 backdrop-blur-lg rounded-xl overflow-hidden border border-white/20 flex flex-col"
            >
              <div className="h-24 flex items-center justify-center text-xl font-black text-center p-2 relative bg-white/10">
                {c.title}
                {c.featured && (
                  <div className="absolute top-2 right-2 px-2 py-0.5 rounded text-[10px] font-bold bg-yellow-400 text-black">
                    Featured
                  </div>
                )}
              </div>

              <div className="p-4 flex flex-col gap-1 text-sm text-gray-300">
                <p><strong>Category:</strong> {c.category}</p>
                <p><strong>Price:</strong> {c.price}</p>
                <p><strong>Chapters:</strong> {c.chapters} | <strong>Items:</strong> {c.items}</p>
                <p><strong>Topics:</strong> {c.topics?.join(', ')}</p>
                <p><strong>Projects:</strong> {c.projects?.join(', ')}</p>
                <p><strong>Color:</strong> {c.color}</p>
                <p><strong>Status:</strong> {c.isActive ? 'Active' : 'Inactive'}</p>

                <div className="mt-4 flex justify-end gap-3">
                  <button
                    onClick={() => {
                      setIsEditing(c._id);
                      setFormData({
                        ...c,
                        chapters: c.chapters || '',
                        items: c.items || '',
                        price: c.price || '',
                        topics: c.topics.length ? c.topics : [''],
                        projects: c.projects.length ? c.projects : [''],
                      });
                    }}
                    className="p-2 bg-blue-600 rounded hover:bg-blue-500"
                  >
                    <Edit2 size={16} />
                  </button>

                  <button
                    onClick={() => handleDelete(c._id)}
                    className="p-2 bg-red-600 rounded hover:bg-red-500"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>

    {/* FOOTER */}
    <Footer />

  </div>
);
}

const Modal = ({
  data,
  reviews,
  close,
  showReviewForm,
  setShowReviewForm,
  userRating,
  setUserRating,
  reviewText,
  setReviewText,
  hoverRating,
  setHoverRating,
  dispatch,
}) => {
  if (data.type === "details") {
    return (
      <div className="modal">
        <h2>{data.title}</h2>
        <button onClick={close}>Close</button>
      </div>
    );
  }

  return (
    <div className="modal bg-white p-6">
      <h2>{data.title} Reviews</h2>

      <button onClick={() => setShowReviewForm(true)}>
        Add Review
      </button>

      {/* LIST */}
      {reviews.map((r, i) => (
        <div key={i}>
          <p>{r.comment}</p>
        </div>
      ))}

      {/* FORM */}
      {showReviewForm && (
        <>
          <div>
            {[1,2,3,4,5].map((s) => (
              <span
                key={s}
                onClick={() => setUserRating(s)}
              >
                ★
              </span>
            ))}
          </div>

          <textarea
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
          />

          <button
            onClick={() => {
              dispatch(addCourseReview({
                courseId: data._id,
                rating: userRating,
                comment: reviewText
              }));
            }}
          >
            Submit
          </button>
        </>
      )}

      <button onClick={close}>Close</button>
    </div>
  );
};


const courses = [
  {
    id: 1,
    title: "DSA Crash Course",
    category: "DSA",
    chapters: 13,
    items: 149,
    featured: true,
    price: "₹4999",
    topics: ["Graph", "DP", "Trees"],
    projects: ["LCP System"],
    color: "bg-gradient-to-br from-indigo-500 to-purple-600",
    rating: 4.5,
reviews: 1287,
  },
  {
    id: 11,
    title: "DSA Crash Course",
    category: "DSA",
    chapters: 13,
    items: 149,
    featured: true,
    price: "₹4999",
    topics: ["Graph", "DP", "Trees"],
    projects: ["LCP System"],
    color: "bg-gradient-to-br from-indigo-500 to-purple-600",
  },
  {
    id: 12,
    title: "DSA Crash Course",
    category: "DSA",
    chapters: 13,
    items: 149,
    featured: true,
    price: "₹4999",
    topics: ["Graph", "DP", "Trees"],
    projects: ["LCP System"],
    color: "bg-gradient-to-br from-indigo-500 to-purple-600",
  },
  {
    id: 6,
    title: "DSA Crash Course",
    category: "DSA",
    chapters: 13,
    items: 149,
    featured: true,
    price: "₹4999",
    topics: ["Graph", "DP", "Trees"],
    projects: ["LCP System"],
    color: "bg-gradient-to-br from-indigo-500 to-purple-600",
  },
  {
    id: 7,
    title: "DSA Crash Course",
    category: "DSA",
    chapters: 13,
    items: 149,
    featured: true,
    price: "₹4999",
    topics: ["Graph", "DP", "Trees"],
    projects: ["LCP System"],
    color: "bg-gradient-to-br from-indigo-500 to-purple-600",
  },
  {
    id: 8,
    title: "DSA Crash Course",
    category: "DSA",
    chapters: 13,
    items: 149,
    featured: true,
    price: "₹4999",
    topics: ["Graph", "DP", "Trees"],
    projects: ["LCP System"],
    color: "bg-gradient-to-br from-indigo-500 to-purple-600",
    rating: 4.5,
reviews: 1287,
  },
  {
    id: 9,
    title: "DSA Crash Course",
    category: "DSA",
    chapters: 13,
    items: 149,
    featured: true,
    price: "₹4999",
    topics: ["Graph", "DP", "Trees"],
    projects: ["LCP System"],
    color: "bg-gradient-to-br from-indigo-500 to-purple-600",
  },
  {
    id: 2,
    title: "Supreme 2.0",
    category: "DSA",
    chapters: 10,
    items: 120,
    featured: true,
    price: "₹3500",
    topics: ["Arrays", "Stacks"],
    projects: ["Chat App"],
    color: "bg-gradient-to-br from-purple-500 to-pink-500",
    rating: 3.5,
reviews: 127,
  },
  {
    id: 3,
    title: "Sigma Web Dev",
    category: "Web Dev",
    chapters: 8,
    items: 90,
    price: "₹4200",
    topics: ["React", "Node"],
    projects: ["E-commerce"],
    color: "bg-gradient-to-br from-orange-400 to-rose-500",
  },
  {
    id: 4,
    title: "System Design",
    category: "System Design",
    chapters: 16,
    items: 81,
    price: "₹5500",
    topics: ["Scaling", "Caching"],
    projects: ["URL Shortener"],
    color: "bg-gradient-to-br from-emerald-600 to-teal-800",
  },
];