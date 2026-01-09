
import React, { useState } from 'react';

interface AdminPanelProps {
  challenges: Record<number, { text: string; image?: string }>;
  onUpdate: (id: number, text: string, image?: string) => void;
  onClose: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ challenges, onUpdate, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredIndices = Array.from({ length: 100 }, (_, i) => i + 1).filter(idx => 
    idx.toString().includes(searchTerm) || challenges[idx].text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleImageUpload = (id: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdate(id, challenges[id].text, reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-white overflow-hidden animate-in slide-in-from-bottom duration-300">
      <div className="px-4 py-4 border-b flex justify-between items-center bg-rose-50">
        <div>
          <h2 className="text-xl font-black text-rose-800">Edit Tantangan</h2>
          <p className="text-[10px] text-rose-600 uppercase font-black tracking-widest">Atur Isi & Foto Kotak</p>
        </div>
        <button onClick={onClose} className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-md text-rose-800 active:scale-90 transition-all">
          <i className="fas fa-times text-lg"></i>
        </button>
      </div>

      <div className="p-4 border-b bg-white">
        <div className="relative">
          <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-rose-300"></i>
          <input 
            type="text" 
            placeholder="Cari kotak (1-100)..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-rose-50/50 border border-rose-100 rounded-2xl focus:ring-2 focus:ring-rose-400 focus:outline-none transition-all text-sm font-bold"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
        {filteredIndices.length > 0 ? (
          filteredIndices.map(idx => (
            <div key={idx} className="bg-white border-2 border-rose-50 p-4 rounded-3xl shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="bg-rose-500 text-white w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black shadow-sm">
                    {idx}
                  </span>
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Detail Kotak</label>
                </div>
                <label className="cursor-pointer bg-rose-100 text-rose-600 px-3 py-1 rounded-full text-[10px] font-black hover:bg-rose-200 transition-colors">
                  <input type="file" className="hidden" onChange={(e) => handleImageUpload(idx, e)} />
                  {challenges[idx].image ? 'GANTI FOTO' : 'TAMBAH FOTO'}
                </label>
              </div>

              {challenges[idx].image && (
                <div className="w-full aspect-video rounded-xl overflow-hidden border border-rose-100">
                  <img src={challenges[idx].image} className="w-full h-full object-cover" />
                </div>
              )}

              <textarea 
                value={challenges[idx].text}
                onChange={(e) => onUpdate(idx, e.target.value)}
                rows={2}
                placeholder="Tulis tantangan..."
                className="w-full p-3 bg-rose-50/30 rounded-xl border-none focus:ring-2 focus:ring-rose-100 transition-all resize-none text-sm font-bold text-gray-700"
              />
            </div>
          ))
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-rose-200 py-20">
            <i className="fas fa-search fa-4x mb-4 opacity-20"></i>
            <p className="font-bold">Tidak ditemukan</p>
          </div>
        )}
      </div>

      <div className="p-4 border-t bg-white shadow-2xl">
        <button 
          onClick={onClose}
          className="w-full py-4 bg-rose-600 text-white rounded-2xl font-black text-base shadow-xl active:scale-95 transition-all"
        >
          SIMPAN SEMUA
        </button>
      </div>
    </div>
  );
};

export default AdminPanel;
