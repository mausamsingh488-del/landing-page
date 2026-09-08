import React, { useState, useEffect } from 'react';
import axiosClient from '../../utils/axiosClient';
import { Trash2, Edit2, Plus, Save, X, Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router';

import Header from '../../components/learningGround/Header';
import Footer from '../../components/learningGround/Footer';

export default function AdminAchievementManager() {  
  
  const [achievements, setAchievements] = useState([]);
  const [isEditing, setIsEditing] = useState(null);

  const [formData, setFormData] = useState({
    key: '',
    title: '',
    description: '',
    icon: '🎱',
    category: 'games',
    order: 0,
    isActive: true,
    milestones: [{ target: 1, reward: 50 }]
  });

  const navigate = useNavigate();

  useEffect(() => { fetchAchievements(); }, []);

  const fetchAchievements = async () => {
    const res = await axiosClient.get('/achievement/admin/getachievement');
    setAchievements(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isEditing) {
      await axiosClient.put(`/achievement/admin/updateachievement/${isEditing}`, formData);
    } else {
      await axiosClient.post('/achievement/admin/createachievement', formData);
    }

    resetForm();
    fetchAchievements();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this achievement?")) {
      await axiosClient.delete(`/achievement/admin/deleteachievement/${id}`);
      fetchAchievements();
    }
  };

  const resetForm = () => {
    setIsEditing(null);
    setFormData({
      key: '', title: '', description: '', icon: '🎱',
      category: 'games', order: 0, isActive: true,
      milestones: [{ target: 1, reward: 50 }]
    });
  };

  /* -------- MILESTONE HANDLERS -------- */
  const addMilestone = () => {
    setFormData(prev => ({
      ...prev,
      milestones: [...prev.milestones, { target: 10, reward: 100 }]
    }));
  };

  const updateMilestone = (index, field, value) => {
    const updated = [...formData.milestones];
    updated[index][field] = Number(value);
    setFormData({ ...formData, milestones: updated });
  };

  const removeMilestone = (index) => {
    const updated = formData.milestones.filter((_, i) => i !== index);
    setFormData({ ...formData, milestones: updated });
  };

  return (
  <div className="min-h-screen flex flex-col">

    {/* HEADER */}
    <Header />

    {/* MAIN */}
    <div className="flex-1 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-6">

      <div className="max-w-7xl mx-auto">

        {/* TOP BAR */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Arena Achievement Manager</h1>

          
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white/10 backdrop-blur-lg p-6 rounded-xl mb-10 border border-white/20 shadow-xl"
        >
          <h2 className="text-xl mb-4 flex items-center gap-2">
            {isEditing ? <Edit2 size={20}/> : <Plus size={20}/>}
            {isEditing ? 'Edit Achievement' : 'Create Achievement'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              className="bg-white/10 p-2 rounded border border-white/20"
              placeholder="Key (gamesWon)"
              value={formData.key}
              onChange={(e)=>setFormData({...formData,key:e.target.value})}
              required
            />

            <input
              className="bg-white/10 p-2 rounded border border-white/20"
              placeholder="Title"
              value={formData.title}
              onChange={(e)=>setFormData({...formData,title:e.target.value})}
              required
            />

            <input
              className="bg-white/10 p-2 rounded border border-white/20"
              placeholder="Icon"
              value={formData.icon}
              onChange={(e)=>setFormData({...formData,icon:e.target.value})}
            />

            <input
              className="bg-white/10 p-2 rounded border border-white/20 col-span-2"
              placeholder="Description"
              value={formData.description}
              onChange={(e)=>setFormData({...formData,description:e.target.value})}
            />

            <select
              className="bg-white/10 p-2 rounded border border-white/20"
              value={formData.category}
              onChange={(e)=>setFormData({...formData,category:e.target.value})}
            >
              <option value="games">Games</option>
              <option value="streak">Streak</option>
              <option value="tournament">Tournament</option>
              <option value="special">Special</option>
            </select>

            <input
              type="number"
              className="bg-white/10 p-2 rounded border border-white/20"
              placeholder="Order"
              value={formData.order}
              onChange={(e)=>setFormData({...formData,order:e.target.value})}
            />

            {/* ACTIVE */}
            <div className="flex items-center gap-2 bg-white/10 p-2 rounded border border-white/20">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(e)=>setFormData({...formData,isActive:e.target.checked})}
                className="w-5 h-5 accent-green-400 cursor-pointer"
              />
              <label className="text-sm">Active</label>
            </div>
          </div>

          {/* MILESTONES */}
          <div className="mt-6">
            <h3 className="font-bold mb-2">Milestones</h3>

            {formData.milestones.map((m,index)=> (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="number"
                  className="bg-white/10 p-2 rounded border border-white/20"
                  value={m.target}
                  onChange={(e)=>updateMilestone(index,'target',e.target.value)}
                  placeholder="Target"
                />

                <input
                  type="number"
                  className="bg-white/10 p-2 rounded border border-white/20"
                  value={m.reward}
                  onChange={(e)=>updateMilestone(index,'reward',e.target.value)}
                  placeholder="Reward"
                />

                <button
                  type="button"
                  onClick={()=>removeMilestone(index)}
                  className="bg-gradient-to-r from-red-500 to-pink-500 px-3 rounded"
                >
                  <Trash2 size={16}/>
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={addMilestone}
              className="bg-blue-600 px-3 py-1 rounded mt-2 hover:bg-blue-500"
            >
              + Add Milestone
            </button>
          </div>

          {/* ACTION */}
          <div className="mt-6 flex gap-2">
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition"
            >
              <Save size={18}/> {isEditing ? 'Update' : 'Create'}
            </button>

            {isEditing && (
              <button
                onClick={resetForm}
                className="bg-white/10 border border-white/20 p-2 rounded hover:bg-white/20"
              >
                <X size={18}/>
              </button>
            )}
          </div>
        </form>

        {/* LIST */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map(a => (
            <div
              key={a._id}
              className={`bg-white/10 backdrop-blur-lg rounded-xl overflow-hidden border ${
                a.isActive ? 'border-white/20' : 'border-red-500/40 opacity-70'
              } flex flex-col`}
            >
              <div className="h-24 flex items-center justify-center text-xl font-black uppercase text-center p-2 relative bg-white/10">
                {a.icon} {a.title}

                <div
                  className={`absolute top-2 right-2 px-2 py-0.5 rounded text-[10px] font-bold ${
                    a.isActive ? 'bg-green-500' : 'bg-red-500'
                  }`}
                >
                  {a.isActive ? 'LIVE' : 'HIDDEN'}
                </div>
              </div>

              <div className="p-4 flex flex-col gap-1 text-sm text-gray-300">
                <p><strong>Key:</strong> {a.key}</p>
                <p><strong>Category:</strong> {a.category}</p>
                <p><strong>Order:</strong> {a.order}</p>

                <div className="mt-2 text-xs">
                  {a.milestones.map(m => (
                    <div key={m.target}>{m.target} → {m.reward} coins</div>
                  ))}
                </div>

                <div className="mt-4 flex justify-end gap-3">
                  <button
                    onClick={()=>{setIsEditing(a._id); setFormData(a);}}
                    className="p-2 bg-blue-600 rounded hover:bg-blue-500"
                  >
                    <Edit2 size={16}/>
                  </button>

                  <button
                    onClick={()=>handleDelete(a._id)}
                    className="p-2 bg-red-600 rounded hover:bg-red-500"
                  >
                    <Trash2 size={16}/>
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