import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import { useAppDispatch, RootStore } from "@/store/store";
import RootLayout from "@/component/layout/Layout";
import Button from "@/extra/Button";
import { routerChange } from "@/utils/Common";
import { 
  addAICharacter, 
  updateAICharacter, 
  deleteAICharacter,
  getAICharacters 
} from "@/store/aiCharacterSlice";
import { openConfirmationDialog } from "@/store/confirmationDialogSlice";
import ConfirmationDialog from "@/component/common/ConfirmationDialog";
import { Upload, Edit3, Trash2, Search, User, Sparkles, Plus, Info, Activity } from "lucide-react";
import axios from "axios";

const BASE_URL = "https://leylachat.com";

const AICharacters = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { characters, loading } = useSelector((state: RootStore) => state.aiCharacter);
  const { isOpen: isConfirmationDialogOpen } = useSelector((state: RootStore) => state.confirmationDialog);

  const [isEditing, setIsEditing] = useState(false);
  const [currentCharacterId, setCurrentCharacterId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [availableTags, setAvailableTags] = useState<any[]>([]);
  
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    imageFile: null as File | null,
    imagePreview: "",
    selectedTags: [] as string[],
  });

  useEffect(() => {
    dispatch(getAICharacters());
    fetchTags();
    routerChange("/AICharacters", "aiCharacterData", router);
  }, []);

  const fetchTags = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/api/admin/ai/tags`);
      setAvailableTags(res.data?.data || res.data || []);
    } catch (err) { console.error("Tag Fetch Error:", err); }
  };

  const handleTagToggle = (tagName: string) => {
    setFormData(prev => ({
      ...prev,
      selectedTags: prev.selectedTags.includes(tagName)
        ? prev.selectedTags.filter(t => t !== tagName)
        : [...prev.selectedTags, tagName]
    }));
  };

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(p => ({ ...p, imageFile: file, imagePreview: URL.createObjectURL(file) }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", formData.name);
    data.append("description", formData.description);
    
    // BACKEND FIX: Sending as JSON string
    data.append("tags", JSON.stringify(formData.selectedTags));
    
    if (formData.imageFile) data.append("image", formData.imageFile);

    if (isEditing && currentCharacterId) {
      await dispatch(updateAICharacter({ id: currentCharacterId, data }));
    } else {
      await dispatch(addAICharacter(data));
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({ name: "", description: "", imageFile: null, imagePreview: "", selectedTags: [] });
    setIsEditing(false);
    setCurrentCharacterId(null);
  };

  const startEdit = (char: any) => {
    setIsEditing(true);
    setCurrentCharacterId(char._id);
    
    // Fix: Construct the correct image URL for preview
    let imagePreview = "";
    if (char.image) {
      // Extract just the filename from the path
      const filename = char.image.split('/').pop();
      imagePreview = `${BASE_URL}/api/storage/${filename}`;
    }
    
    setFormData({
      name: char.name,
      description: char.description,
      imageFile: null,
      imagePreview: imagePreview,
      selectedTags: char.tags || [],
    });
  };

  // Helper function to get the correct image URL
  const getImageUrl = (imagePath: string) => {
    if (!imagePath) return "";
    // Extract just the filename from the path
    const filename = imagePath.split('/').pop();
    return `${BASE_URL}/api/storage/${filename}`;
  };

  return (
    <div className="main-content-body p-4">
      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-end mb-4 px-2">
        <div>
          <h2 className="fw-bold text-main-dark mb-1">AI Character Lab</h2>
          <p className="text-muted small">Design, deploy, and manage your autonomous agents</p>
        </div>
        <div className="search-pill-container">
           <Search size={18} className="text-muted" />
           <input type="text" placeholder="Search agents..." onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
      </div>

      <div className="row g-4">
        {/* LEFT FORM */}
        <div className="col-xl-4 col-lg-5">
          <div className="glass-panel p-4">
            <div className="d-flex align-items-center gap-2 mb-4">
              <div className="icon-square bg-main"><Plus size={18} color="white"/></div>
              <h5 className="fw-bold m-0">{isEditing ? "Edit Agent" : "Create New Agent"}</h5>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="image-uploader-wrapper mb-4">
                <div className="avatar-main-frame">
                   {formData.imagePreview ? (
                     <img src={formData.imagePreview} className="avatar-img shadow-sm" alt="Preview" />
                   ) : (
                     <div className="avatar-placeholder"><User size={48} className="text-light-gray" /></div>
                   )}
                   <label htmlFor="char-upload" className="upload-btn-floating"><Upload size={14} /></label>
                   <input type="file" id="char-upload" className="d-none" onChange={handleImage} accept="image/*" />
                </div>
              </div>

              <div className="form-group mb-3">
                <label className="field-label">AGENT NAME</label>
                <input type="text" className="modern-input" placeholder="e.g. Cyber Assistant" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
              </div>

              <div className="form-group mb-3">
                <label className="field-label">CORE DESCRIPTION</label>
                <textarea className="modern-input" rows={4} placeholder="What is this character's background?" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required />
              </div>

              <div className="form-group mb-4">
                <label className="field-label">ASSIGN TAGS</label>
                <div className="tag-grid-editor">
                  {availableTags.map(tag => (
                    <button key={tag._id} type="button" onClick={() => handleTagToggle(tag.name)} 
                      className={`pill-tag-editor ${formData.selectedTags.includes(tag.name) ? 'active' : ''}`}>
                      {tag.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="d-flex gap-2">
                <Button type="submit" className="bg-main text-white w-100 py-3 rounded-12 fw-bold" text={isEditing ? "Save Changes" : "Deploy Character"} disabled={loading} />
                {isEditing && <button type="button" className="btn btn-outline-light text-dark w-50" onClick={resetForm}>Cancel</button>}
              </div>
            </form>
          </div>
        </div>

        {/* RIGHT LIST */}
        <div className="col-xl-8 col-lg-7">
          <div className="list-status-bar mb-3 px-2 d-flex justify-content-between">
             <div className="d-flex align-items-center gap-2">
                <Activity size={16} className="text-success" />
                <span className="small fw-bold text-muted uppercase">Deployed Intelligence ({characters?.length || 0})</span>
             </div>
          </div>

          <div className="row g-3">
            {Array.isArray(characters) && characters.length > 0 ? (
              characters
                .filter((c: any) => c?.name?.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((char: any) => (
                  <div key={char._id} className="col-md-6 col-xxl-4">
                    <div className="character-luxury-card">
                       <div className="card-media">
                          {/* Fix: Use the correct image URL */}
                          <img 
                            src={getImageUrl(char.image)} 
                            alt={char.name}
                            onError={(e) => {
                              // Fallback if image fails to load
                              e.currentTarget.src = "https://via.placeholder.com/300x200?text=No+Image";
                            }}
                          />
                          <div className="media-overlay">
                             <button className="action-circle-btn edit" onClick={() => startEdit(char)}><Edit3 size={16} /></button>
                             <button className="action-circle-btn delete" onClick={() => dispatch(openConfirmationDialog({
                               type: "deleteConfirmation", title: "Confirm Removal", message: "Are you sure you want to delete this AI character?", onConfirm: () => dispatch(deleteAICharacter(char._id))
                             }))}><Trash2 size={16} /></button>
                          </div>
                       </div>
                       <div className="card-info p-3">
                          <h6 className="fw-bold text-dark mb-1">{char.name}</h6>
                          <p className="text-muted small mb-3 line-clamp-2">{char.description}</p>
                          <div className="card-tag-row">
                             {char.tags?.map((t: string) => <span key={t} className="luxury-tag">{t}</span>)}
                          </div>
                       </div>
                    </div>
                  </div>
                ))
            ) : (
              <div className="col-12 text-center py-5 glass-panel">
                <Info size={40} className="text-muted opacity-50 mb-3" />
                <h5 className="text-muted">No Characters Found</h5>
                <p className="text-muted small">Start by creating your first AI agent using the form on the left.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {isConfirmationDialogOpen && <ConfirmationDialog />}

      <style jsx>{`
        .text-main-dark { color: #1a1a2e; }
        .glass-panel { background: white; border-radius: 24px; border: 1px solid #f0f2f5; box-shadow: 0 4px 20px rgba(0,0,0,0.02); }
        .icon-square { width: 36px; height: 36px; border-radius: 10px; display: flex; align-items: center; justify-content: center; }
        
        /* Form Styling */
        .search-pill-container { background: #f4f7fa; border-radius: 50px; padding: 10px 20px; display: flex; align-items: center; gap: 10px; width: 300px; border: 1px solid #eef0f5; }
        .search-pill-container input { border: none; background: transparent; outline: none; font-size: 14px; width: 100%; }
        
        .avatar-main-frame { width: 120px; height: 120px; border-radius: 30px; background: #f8fafc; border: 2px dashed #e2e8f0; position: relative; padding: 6px; margin: 0 auto; }
        .avatar-img { width: 100%; height: 100%; border-radius: 24px; object-fit: cover; }
        .avatar-placeholder { height: 100%; display: flex; align-items: center; justify-content: center; }
        .upload-btn-floating { position: absolute; bottom: -5px; right: -5px; background: #5a57e3; color: white; width: 34px; height: 34px; border-radius: 12px; display: flex; align-items: center; justify-content: center; cursor: pointer; border: 3px solid white; box-shadow: 0 5px 15px rgba(90,87,227,0.3); }

        .field-label { font-size: 10px; font-weight: 800; color: #94a3b8; letter-spacing: 1px; margin-bottom: 8px; display: block; }
        .modern-input { width: 100%; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 12px; font-size: 14px; transition: 0.2s; outline: none; }
        .modern-input:focus { border-color: #5a57e3; background: white; box-shadow: 0 0 0 4px rgba(90,87,227,0.05); }

        .tag-grid-editor { display: flex; flex-wrap: wrap; gap: 8px; background: #f8fafc; padding: 12px; border-radius: 12px; border: 1px solid #e2e8f0; }
        .pill-tag-editor { border: 1px solid #cbd5e1; background: white; padding: 6px 14px; border-radius: 10px; font-size: 12px; font-weight: 500; transition: 0.2s; color: #64748b; }
        .pill-tag-editor.active { background: #5a57e3; color: white; border-color: #5a57e3; transform: scale(1.05); }

        /* Character Card Styling */
        .character-luxury-card { background: white; border-radius: 24px; border: 1px solid #f1f5f9; overflow: hidden; transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
        .character-luxury-card:hover { transform: translateY(-8px); box-shadow: 0 20px 40px rgba(0,0,0,0.05) !important; }
        .card-media { height: 180px; position: relative; overflow: hidden; }
        .card-media img { width: 100%; height: 100%; object-fit: cover; transition: 0.5s; }
        .character-luxury-card:hover .card-media img { transform: scale(1.1); }
        .media-overlay { position: absolute; inset: 0; background: rgba(0,0,0,0.2); display: flex; align-items: center; justify-content: center; gap: 12px; opacity: 0; transition: 0.3s; backdrop-filter: blur(2px); }
        .card-media:hover .media-overlay { opacity: 1; }
        
        .action-circle-btn { border: none; width: 40px; height: 40px; border-radius: 12px; display: flex; align-items: center; justify-content: center; transition: 0.2s; }
        .action-circle-btn.edit { background: white; color: #5a57e3; }
        .action-circle-btn.delete { background: #EC4899; color: white; }
        .action-circle-btn:hover { transform: scale(1.1) rotate(5deg); }

        .luxury-tag { background: #f1f5ff; color: #5a57e3; padding: 4px 10px; border-radius: 8px; font-size: 10px; font-weight: 700; text-transform: uppercase; }
        .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; height: 38px; }
      `}</style>
    </div>
  );
};

AICharacters.getLayout = (page: any) => <RootLayout>{page}</RootLayout>;
export default AICharacters;