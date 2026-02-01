import React, { useState, useEffect } from 'react';
import { Plus, X, Briefcase, Award, FolderGit2, Image as ImageIcon, Trash2, LayoutDashboard } from 'lucide-react';
import { Reveal } from './Reveal';

type ItemType = 'project' | 'certificate' | 'work';

interface PortfolioItem {
  id: string;
  type: ItemType;
  title: string;
  description: string;
  image: string;
  date: string;
}

const PortfolioManager: React.FC = () => {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeType, setActiveType] = useState<ItemType>('project');
  const [activeTab, setActiveTab] = useState<ItemType>('project');
  const [formData, setFormData] = useState({ title: '', description: '', image: '' });

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('shail_portfolio_items');
    if (saved) {
      setItems(JSON.parse(saved));
    }
  }, []);

  // Save to local storage whenever items change
  const saveItems = (newItems: PortfolioItem[]) => {
    setItems(newItems);
    localStorage.setItem('shail_portfolio_items', JSON.stringify(newItems));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 800000) { // ~800KB limit
        alert("Image is too large for local storage demo. Please choose an image under 800KB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.description) return;

    const newItem: PortfolioItem = {
      id: Date.now().toString(),
      type: activeType,
      title: formData.title,
      description: formData.description,
      image: formData.image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
      date: new Date().toLocaleDateString()
    };

    saveItems([newItem, ...items]);
    setFormData({ title: '', description: '', image: '' });
    setIsModalOpen(false);
    setActiveTab(activeType); // Switch view to the type we just added
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this item?')) {
      saveItems(items.filter(item => item.id !== id));
    }
  };

  const openModal = (type: ItemType) => {
    setActiveType(type);
    setIsModalOpen(true);
    setFormData({ title: '', description: '', image: '' });
  };

  const getIcon = (type: ItemType) => {
    switch (type) {
      case 'project': return <FolderGit2 size={20} />;
      case 'certificate': return <Award size={20} />;
      case 'work': return <Briefcase size={20} />;
    }
  };

  const filteredItems = items.filter(item => item.type === activeTab);

  return (
    <section id="dashboard" className="py-24 relative bg-brand-dark overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-primary/5 to-brand-dark pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-brand-primary/20 text-brand-primary">
                  <LayoutDashboard size={28} />
                </div>
                <h2 className="text-3xl lg:text-5xl font-display font-bold">My <span className="text-gradient">Achievements</span></h2>
              </div>
              <p className="text-slate-400 max-w-xl text-lg">
                Interactive Dashboard: Manage and showcase your latest works, projects, and certifications dynamically.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <button onClick={() => openModal('project')} className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 hover:bg-brand-primary/20 border border-white/10 hover:border-brand-primary/50 transition-all font-medium text-white group">
                <Plus size={18} className="text-brand-accent group-hover:text-white transition-colors" />
                Add Project
              </button>
              <button onClick={() => openModal('certificate')} className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 hover:bg-brand-secondary/20 border border-white/10 hover:border-brand-secondary/50 transition-all font-medium text-white group">
                <Plus size={18} className="text-brand-secondary group-hover:text-white transition-colors" />
                Add Certificate
              </button>
              <button onClick={() => openModal('work')} className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 hover:bg-blue-500/20 border border-white/10 hover:border-blue-500/50 transition-all font-medium text-white group">
                <Plus size={18} className="text-blue-400 group-hover:text-white transition-colors" />
                Add Work
              </button>
            </div>
          </div>
        </Reveal>

        {/* Tabs */}
        <div className="flex gap-8 border-b border-white/10 mb-10">
          {(['project', 'certificate', 'work'] as ItemType[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-lg font-medium capitalize transition-all relative ${
                activeTab === tab ? 'text-white' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {tab}s
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-brand-primary to-brand-secondary" />
              )}
            </button>
          ))}
        </div>

        {/* Grid Display */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed border-white/5 rounded-3xl bg-white/[0.02]">
            <p className="text-slate-500 text-lg">No {activeTab}s added yet. Click an "Add" button above to get started.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <Reveal key={item.id} className="h-full">
                <div className="group relative h-full glass-card rounded-2xl overflow-hidden hover:border-brand-primary/30 transition-all duration-300">
                  {/* Image Area */}
                  <div className="relative h-48 overflow-hidden bg-brand-dark/50">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 to-transparent" />
                    
                    {/* Type Badge */}
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full glass-nav text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
                       {getIcon(item.type)}
                       {item.type}
                    </div>

                    {/* Delete Button */}
                    <button 
                      onClick={() => handleDelete(item.id)}
                      className="absolute top-4 right-4 p-2 rounded-full bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-bold text-white group-hover:text-brand-accent transition-colors">{item.title}</h3>
                    </div>
                    <p className="text-slate-400 text-sm line-clamp-3 mb-4">{item.description}</p>
                    <div className="text-xs text-slate-500 font-mono mt-auto pt-4 border-t border-white/5">
                      Added: {item.date}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          
          <div className="relative w-full max-w-lg bg-[#0f172a] border border-white/10 rounded-2xl shadow-2xl p-8 animate-in fade-in zoom-in duration-300">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            <h3 className="text-2xl font-bold text-white mb-2 capitalize">Add New {activeType}</h3>
            <p className="text-slate-400 text-sm mb-6">Fill in the details below to add to your portfolio.</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Title / Role</label>
                <input 
                  type="text" 
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-primary transition-colors"
                  placeholder={`e.g. ${activeType === 'work' ? 'Senior Developer' : 'Project Name'}`}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
                <textarea 
                  required
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-primary transition-colors resize-none"
                  placeholder="Describe the key achievements or details..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Cover Image</label>
                <div className="relative group">
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div className={`w-full h-32 border-2 border-dashed rounded-xl flex flex-col items-center justify-center transition-all ${
                    formData.image ? 'border-brand-primary/50 bg-brand-primary/5' : 'border-white/10 hover:border-brand-primary/30 hover:bg-white/5'
                  }`}>
                    {formData.image ? (
                      <img src={formData.image} alt="Preview" className="h-full object-contain p-2" />
                    ) : (
                      <>
                        <ImageIcon className="text-slate-400 mb-2" />
                        <span className="text-slate-400 text-sm">Click to upload image</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <button type="submit" className="w-full py-4 bg-gradient-to-r from-brand-primary to-brand-secondary rounded-xl text-white font-bold hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] transition-shadow">
                Save {activeType}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default PortfolioManager;