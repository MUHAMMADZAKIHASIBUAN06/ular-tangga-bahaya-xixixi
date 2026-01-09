
import React from 'react';
import { Challenge } from '../types';

interface ChallengeModalProps {
  challenge: Challenge;
  playerName: string;
  playerColor: string;
  onUpdateImage: (base64: string) => void;
  onClose: () => void;
}

const ChallengeModal: React.FC<ChallengeModalProps> = ({ challenge, playerName, playerColor, onUpdateImage, onClose }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdateImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="bg-white rounded-[2rem] overflow-hidden shadow-2xl max-w-sm w-full transform animate-in slide-in-from-bottom-8">
        <div className="p-1 h-2" style={{ backgroundColor: playerColor }}></div>
        
        <div className="p-6 text-center space-y-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-black text-gray-800 leading-none">TANTANGAN!</h2>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-tighter">
              <span className="font-black" style={{ color: playerColor }}>{playerName}</span> • KOTAK {challenge.id}
            </p>
          </div>

          {/* Photo Display / Upload Area */}
          <div className="relative group mx-auto w-full aspect-video rounded-2xl bg-rose-50 border-2 border-dashed border-rose-200 overflow-hidden flex flex-col items-center justify-center transition-all hover:border-rose-400">
            {challenge.image ? (
              <img src={challenge.image} alt="Tantangan" className="w-full h-full object-cover" />
            ) : (
              <div className="flex flex-col items-center justify-center text-rose-300 space-y-2">
                <i className="fas fa-camera text-4xl"></i>
                <p className="text-[10px] font-bold uppercase">Tambah Foto</p>
              </div>
            )}
            
            <label className="absolute inset-0 cursor-pointer flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 text-white text-xs font-bold">
              <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
              {challenge.image ? 'GANTI FOTO' : 'UPLOAD FOTO'}
            </label>
          </div>
          
          <div className="bg-rose-50/50 p-5 rounded-2xl border border-rose-100 shadow-inner">
            <p className="text-base font-bold text-gray-700 leading-snug">
              "{challenge.text}"
            </p>
          </div>
          
          <button 
            onClick={onClose}
            className="w-full py-4 bg-rose-500 text-white rounded-2xl font-black text-lg shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            Selesai <i className="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChallengeModal;
