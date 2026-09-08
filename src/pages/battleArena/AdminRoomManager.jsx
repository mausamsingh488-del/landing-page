import { useState, useEffect } from "react";
import axiosClient from "../../utils/axiosClient";
import { useNavigate } from 'react-router';

import Header from '../../components/learningGround/Header';
import Footer from '../../components/learningGround/Footer';

import { 
  PlusCircle, Trash2, Edit3, XCircle, Save, 
  RefreshCw, Upload, Layout, Image as ImageIcon, Tag, Eye, EyeOff, Filter
} from "lucide-react";


export default function AdminRoomManager() {
  // --- STATE ---
  const [rooms, setRooms] = useState([]);
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all"); // 'all', 'active', 'inactive'

  const [formData, setFormData] = useState({
    name: "",
    prize: 100,
    entryFee: 50,
    levelRequired: 1,
    bg: "#0ea5e9",
    type: "battle",
    isCustomImage: false,
    isActive: true,
    problems: [],
    bgImage: "",
  nameImage: "",
  emblemIcon: ""
  });

        const navigate = useNavigate();
  

  // --- FETCH DATA ---
const fetchData = async () => {
  setLoading(true);
  try {
    // We pass typeFilter directly ("all", "battle", etc.) now that the backend handles it smoothly!
    const [roomRes, probRes] = await Promise.all([
      axiosClient.get(`/rooms/getallroom?all=true&type=${typeFilter}`),
      axiosClient.get(`/problem/getallproblem`)
    ]);

    // Handle Rooms
    setRooms(roomRes.data.data || []);

    // Handle Problems
    const probData = probRes.data;
    if (Array.isArray(probData)) {
      setProblems(probData);
    } else if (probData && Array.isArray(probData.data)) {
      setProblems(probData.data);
    } else {
      setProblems([]); 
    }

  } catch (err) {
    console.error("Fetch error:", err);
    setRooms([]); 
    setProblems([]); 
  } finally {
    setLoading(false);
  }
};

 useEffect(() => { 
    fetchData(); 
  }, [typeFilter]);

  // --- HANDLERS ---
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const data = new FormData();
    data.append("image", file);

    try {
      const res = await axiosClient.post(`/upload/image`, data);
      setFormData({ ...formData, bg: res.data.url, isCustomImage: true });
    } catch (err) {
      alert("Image upload failed");
    }
  };

  const handleEditClick = (room) => {
    setEditingId(room._id);
    setFormData({
      name: room.name,
      prize: room.prize,
      entryFee: room.entryFee,
      levelRequired: room.levelRequired,
      bg: room.bg,
      type: room.type || "battle",
      isCustomImage: room.isCustomImage || false,
      isActive: room.isActive !== undefined ? room.isActive : true,
      problems: room.problems || [],
      bgImage: room.bgImage || "",
    nameImage: room.nameImage || "",
    emblemIcon: room.emblemIcon || ""
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData({ name: "", prize: 100, entryFee: 50, levelRequired: 1, bg: "#0ea5e9", type: "battle", isCustomImage: false, isActive: true, problems: [] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      prize: Number(formData.prize),
      entryFee: Number(formData.entryFee),
      levelRequired: Number(formData.levelRequired)
    };

    try {
      if (editingId) {
        await axiosClient.put(`/rooms/update/${editingId}`, payload);
      } else {
        await axiosClient.post(`/rooms/create`, payload);
      }
      fetchData();
      cancelEdit();
      alert("Success!");
    } catch (err) {
      alert("Action failed: " + err.response?.data?.message);
    }
  };

  const deleteRoom = async (id) => {
    if (!window.confirm("Delete this room permanently?")) return;
    try {
      await axiosClient.delete(`/rooms/delete/${id}`);
      fetchData();
    } catch (err) { alert("Delete failed"); }
  };

  // --- 2. NEW: COMPUTE FILTERED ROOMS LIST ---
 const filteredRooms = rooms.filter(room => {
  let matchStatus = true;
  if (statusFilter === "active") matchStatus = room.isActive === true;
  if (statusFilter === "inactive") matchStatus = room.isActive === false;

  return matchStatus;
});


  // --- RENDER ---
  return (
  <div className="min-h-screen flex flex-col">

    {/* HEADER */}
    <Header />

    {/* MAIN */}
    <div className="flex-1 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-6">

      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
        {editingId ? "Edit Room" : "Arena Room Manager"}
      </h1>

      <div style={styles.layout}>

        {/* FORM */}
        <form onSubmit={handleSubmit} style={styles.form}>

  <div style={styles.inputGroup}>
    <label>Room Name</label>
    <input 
      style={styles.input}
      value={formData.name} 
      onChange={e => setFormData({...formData, name: e.target.value})} 
      placeholder="e.g. AAMCHI MUMBAI KERNEL"
      required
    />
  </div>

  <div style={styles.inputGroup}>
  <label>Name Image Path (from public folder)</label>
  <input 
    style={styles.input}
    value={formData.nameImage} 
    onChange={e => setFormData({...formData, nameImage: e.target.value})} 
    placeholder="/nameLogos/room1-nameLogo.png"
  />
</div>

<div style={styles.inputGroup}>
  <label>Emblem Icon Path (from public folder)</label>
  <input 
    style={styles.input}
    value={formData.emblemIcon} 
    onChange={e => setFormData({...formData, emblemIcon: e.target.value})} 
    placeholder="/emblems/room1-syntaxEmblem.webp"
  />
</div>

  {/* 4. NEW: Dropdown Input Group for Selecting Type */}
          <div style={styles.inputGroup}>
            <label>Room Category (Type)</label>
            <select
              style={styles.input}
              value={formData.type}
              onChange={e => setFormData({...formData, type: e.target.value})}
              required
            >
              <option value="battle">Battle</option>
              <option value="tournament">Tournament</option>
              <option value="Avatar">Avatar</option>
              <option value="puzzle">Puzzle</option>
              <option value="friend">Friend</option>
              <option value="webDevelopment">Web Development</option>
              <option value="event">Event</option>
            </select>
          </div>

          {/* 4. NEW: Dynamic Room Status Toggler */}
          <div style={styles.checkboxGroup}>
            <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
              <input 
                type="checkbox"
                checked={formData.isActive}
                onChange={e => setFormData({...formData, isActive: e.target.checked})}
                style={styles.checkbox}
              />
              <span>Room is Active (Visible to players)</span>
            </label>
          </div>

  <div style={styles.row}>
    <div style={styles.inputGroup}>
      <label>Prize (Coins)</label>
      <input 
        style={styles.input}
        type="number"
        value={formData.prize}
        onChange={e => setFormData({...formData, prize: e.target.value})}
      />
    </div>

    <div style={styles.inputGroup}>
      <label>Entry Fee</label>
      <input 
        style={styles.input}
        type="number"
        value={formData.entryFee}
        onChange={e => setFormData({...formData, entryFee: e.target.value})}
      />
    </div>
  </div>

  <div style={styles.row}>
    <div style={styles.inputGroup}>
      <label>Level Req.</label>
      <input 
        style={styles.input}
        type="number"
        value={formData.levelRequired}
        onChange={e => setFormData({...formData, levelRequired: e.target.value})}
      />
    </div>

    <div style={styles.inputGroup}>
      <label>Background Type</label>
      <div style={{display: 'flex', gap: '10px'}}>
        <input
          type="color"
          value={formData.isCustomImage ? "#cccccc" : formData.bg}
          disabled={formData.isCustomImage}
          onChange={e => setFormData({...formData, bg: e.target.value, isCustomImage: false})}
          style={{height: 40, flex: 1}}
        />
      </div>
    </div>
  </div>

  <div style={styles.inputGroup}>
  <label>Background Image Path (from public folder)</label>
  <input 
    style={styles.input}
    value={formData.bgImage} 
    onChange={e => setFormData({...formData, bgImage: e.target.value})} 
    placeholder="/backgrounds/room1-bg.png"
  />
</div>

  <div style={styles.inputGroup}>
    <label>Assign Problems</label>

    <select 
      multiple 
      value={formData.problems}
      onChange={e => setFormData({
        ...formData, 
        problems: Array.from(e.target.selectedOptions, o => o.value)
      })}
      style={styles.multiSelect}
    >
      {Array.isArray(problems) && problems.length > 0 ? (
        problems.map(p => (
          <option key={p._id} value={p._id}>
            {p.title}
          </option>
        ))
      ) : (
        <option disabled>No problems found...</option>
      )}
    </select>
  </div>

  <div style={styles.buttonGroup}>
    <button type="submit" style={editingId ? styles.updateBtn : styles.submitBtn}>
      {editingId ? <><Save size={18}/> Update</> : <><PlusCircle size={18}/> Create</>}
    </button>

    {editingId && (
      <button type="button" onClick={cancelEdit} style={styles.cancelBtn}>
        Cancel
      </button>
    )}
  </div>

</form>

       {/* PREVIEW */}
<div style={styles.previewSection}>
  <h3>Card Preview</h3>
  <div style={{ 
    ...styles.previewCard, 
    // Logic: If bgImage exists, use it; otherwise use the hex color (formData.bg)
    backgroundColor: formData.bgImage ? "transparent" : (formData.bg || "#333"),
    backgroundImage: formData.bgImage ? `url(${formData.bgImage})` : "none",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    opacity: formData.isActive ? 1 : 0.6,
    position: "relative"
  }}>
      
     {/* Category Badge (Top-Left) */}
     <div style={{
       position: "absolute", top: "12px", left: "12px",
       background: "rgba(0, 0, 0, 0.6)", padding: "3px 10px",
       borderRadius: "6px", fontSize: "11px", fontWeight: "bold",
       textTransform: "uppercase"
     }}>
       {formData.type}
     </div>

     {/* Active/Inactive Status (Top-Right) */}
     <div style={{
       position: "absolute", top: "12px", right: "12px",
       backgroundColor: formData.isActive ? "#22c55e" : "#ef4444",
       color: "#fff", padding: "3px 8px", borderRadius: "6px",
       fontSize: "10px", fontWeight: "bold"
     }}>
       {formData.isActive ? "ACTIVE" : "INACTIVE"}
     </div>

     {/* Content Area */}
     <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
       
       {/* Emblem Icon (If available) */}
       {formData.emblemIcon && (
         <img src={formData.emblemIcon} alt="Emblem" style={{ width: 50, height: 50, objectFit: 'contain' }} />
       )}

       {/* Name Image (If available), else text name */}
       {formData.nameImage ? (
         <img src={formData.nameImage} alt="Logo" style={{ maxHeight: '50px', objectFit: 'contain' }} />
       ) : (
         <h2 style={{ textShadow: '0 2px 4px rgba(0,0,0,0.5)', margin: 0 }}>
           {formData.name || "Room Name"}
         </h2>
       )}
       
       <p style={{ margin: 0 }}>Prize: 💰 {formData.prize}</p>
       <p style={{ margin: 0 }}>Entry: 🪙 {formData.entryFee}</p>
       
       <div style={styles.previewLevel}>
         Level {formData.levelRequired}
       </div>
     </div>
  </div>
</div>

      </div>

{/* --- 3. NEW: INTERACTIVE FILTER CONTROL BAR --- */}
      <div className="mt-12 p-4 rounded-xl border border-white/10 bg-slate-900/60 backdrop-blur-md flex flex-wrap gap-6 items-center justify-between">
  <div className="flex items-center gap-2 font-semibold text-purple-300">
    <Filter size={18} />
    <span>Filter Database List:</span>
    <span className="text-xs bg-white/10 px-2 py-0.5 rounded text-white font-normal">
      Showing {filteredRooms.length} of {rooms.length} Rooms
    </span>
  </div>

  <div className="flex flex-wrap gap-4 items-center">
    <div className="flex flex-col gap-1">
      <span className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">Type</span>
      <select
        value={typeFilter}
        onChange={e => setTypeFilter(e.target.value)}
        className="bg-slate-800 text-white text-sm border border-white/20 rounded-md p-2 outline-none focus:border-purple-500 transition cursor-pointer"
      >
        <option value="all">All Categories</option>
        <option value="battle">Battle</option>
        <option value="tournament">Tournament</option>
        <option value="Avatar">Avatar</option>
        <option value="puzzle">Puzzle</option>
        <option value="friend">Friend</option>
        <option value="webDevelopment">Web Development</option>
        <option value="event">Event</option>
      </select>
    </div>

    <div className="flex flex-col gap-1">
      <span className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">Visibility Status</span>
      <select
        value={statusFilter}
        onChange={e => setStatusFilter(e.target.value)}
        className="bg-slate-800 text-white text-sm border border-white/20 rounded-md p-2 outline-none focus:border-purple-500 transition cursor-pointer"
      >
        <option value="all">All Statuses</option>
        <option value="active">Active (Live)</option>
        <option value="inactive">Inactive (Hidden)</option>
      </select>
    </div>
  </div>
</div>
      

      {/* 🔥 NEW: CARD VIEW (LIKE ACTION MANAGER) */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
       {filteredRooms.length > 0 ? (
  filteredRooms.map(room => (
    <div
      key={room._id}
      className={`rounded-xl overflow-hidden border flex flex-col shadow-xl hover:scale-[1.02] transition ${
        room.isActive !== false 
          ? 'border-white/20 bg-white/10 backdrop-blur-lg' 
          : 'border-red-900/40 bg-red-950/20 opacity-60 backdrop-blur-sm'
      }`}
    >
      {/* TOP CARD (BG / IMAGE) */}
      <div
        className="h-28 flex flex-col items-center justify-center text-xl font-black uppercase text-center relative pt-4"
        style={{
          backgroundColor: room.bgImage ? "transparent" : (room.bg || "#333"),
          backgroundImage: room.bgImage ? `url(${room.bgImage})` : "none",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        {/* Emblem Icon (If available) */}
        {room.emblemIcon && (
          <img src={room.emblemIcon} alt="Emblem" className="w-8 h-8 object-contain mb-1" />
        )}

        {/* Name Image (If available) else Text Name */}
        {room.nameImage ? (
          <img src={room.nameImage} alt={room.name} className="h-10 object-contain drop-shadow-md" />
        ) : (
          <span className="drop-shadow-lg px-2">{room.name}</span>
        )}

        {/* Category Badge */}
        <div className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase bg-purple-600 border border-purple-400">
          {room.type || 'battle'}
        </div>

        {/* Status Badge */}
        {room.isActive !== false ? (
          <div className="absolute top-2 right-2 px-2 py-0.5 rounded text-[10px] font-bold bg-green-500 flex items-center gap-1">
            <Eye size={10}/> LIVE
          </div>
        ) : (
          <div className="absolute top-2 right-2 px-2 py-0.5 rounded text-[10px] font-bold bg-red-600 flex items-center gap-1">
            <EyeOff size={10}/> HIDDEN
          </div>
        )}
      </div>

      {/* DETAILS */}
      <div className="p-4 text-sm text-gray-200 flex flex-col gap-1">
        <p><strong>Prize:</strong> 💰 {room.prize}</p>
        <p><strong>Entry:</strong> 🪙 {room.entryFee}</p>
        <p><strong>Level:</strong> {room.levelRequired}</p>

        <div className="mt-4 flex justify-end gap-3">
          <button onClick={() => handleEditClick(room)} className="p-2 bg-blue-600 rounded hover:bg-blue-500">
            <Edit3 size={16}/>
          </button>
          <button onClick={() => deleteRoom(room._id)} className="p-2 bg-red-600 rounded hover:bg-red-500">
            <Trash2 size={16}/>
          </button>
        </div>
      </div>
    </div>
  ))
) : (
  <div className="col-span-full py-12 text-center text-gray-400 bg-white/5 rounded-xl border border-dashed border-white/10">
    No rooms found matching the selected filter settings.
  </div>
)}
      </div>

    </div>

    {/* FOOTER */}
    <Footer />

  </div>
);
}

const styles = {
  adminWrapper: { padding: "40px", color: "#fff", background: "#111", minHeight: "100vh", fontFamily: "sans-serif" },
  title: { display: "flex", gap: 12, alignItems: "center", marginBottom: 30, color: "#22c55e" },
  layout: { display: "flex", gap: "50px", flexWrap: "wrap", marginBottom: 50 },
  form: { flex: 1, minWidth: "400px", display: "flex", flexDirection: "column", gap: "15px", background: "#1a1a1a", padding: "25px", borderRadius: "12px" },
  row: { display: "flex", gap: "15px" },
  inputGroup: { display: "flex", flexDirection: "column", gap: "8px", flex: 1 },
  multiSelect: { height: "100px", background: "#222", color: "#fff", border: "1px solid #444", borderRadius: "8px", padding: "10px" },
  uploadLabel: { background: "#333", display: "flex", alignItems: "center", padding: "0 15px", borderRadius: "8px", cursor: "pointer" },
  buttonGroup: { display: "flex", gap: "10px", marginTop: "10px" },
  submitBtn: { flex: 1, padding: "12px", background: "#22c55e", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold", display: "flex", justifyContent: "center", gap: 8 },
  updateBtn: { flex: 1, padding: "12px", background: "#2563eb", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold", display: "flex", justifyContent: "center", gap: 8 },
  cancelBtn: { padding: "12px", background: "#444", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer" },
  previewSection: { flex: 1, display: "flex", flexDirection: "column", alignItems: "center" },
  previewCard: { width: 340, height: 220, borderRadius: 16, padding: "20px", textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "center", position: "relative", boxShadow: "0 20px 40px rgba(0,0,0,0.5)" },
  previewLevel: { marginTop: 15, background: "rgba(0,0,0,0.5)", padding: "4px 12px", borderRadius: "20px", fontSize: "14px", alignSelf: "center" },
  listSection: { background: "#1a1a1a", padding: "25px", borderRadius: "12px" },
  listHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" },
  refreshBtn: { background: "none", border: "none", color: "#666", cursor: "pointer" },
  table: { width: "100%", borderCollapse: "collapse" },
  tr: { borderBottom: "1px solid #333" },
  editBtn: { background: "none", border: "none", color: "#fbbf24", cursor: "pointer", marginRight: "15px" },
  deleteBtn: { background: "none", border: "none", color: "#ef4444", cursor: "pointer" },
  input: {
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #444",
  background: "#222",
  color: "#fff",
  outline: "none"
},
};