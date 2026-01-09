
import React, { useState } from 'react';
import { Player } from '../types';

interface SetupScreenProps {
  players: Player[];
  onStart: (p1Name: string, p2Name: string) => void;
  onEditChallenges: () => void;
}

const SetupScreen: React.FC<SetupScreenProps> = ({ players, onStart, onEditChallenges }) => {
  const [p1Name, setP1Name] = useState(players[0].name);
  const [p2Name, setP2Name] = useState(players[1].name);

  return (
    <div className="min-h-screen bg-rose-50 flex flex-col items-center justify-center p-6 animate-in fade-in duration-500">
      <div className="w-full max-w-sm space-y-8">
        <div className="text-center">
          <div className="bg-white w-20 h-20 rounded-3xl shadow-xl flex items-center justify-center mx-auto mb-4 border-2 border-rose-200">
            <i className="fas fa-heart text-4xl text-rose-500 animate-pulse"></i>
          </div>
          <h1 className="text-3xl font-black text-rose-800">Pasutri Tangga</h1>
          <p className="text-rose-600/60 font-medium">Ular Tangga Khusus Pasangan</p>
        </div>

        <div className="space-y-4">
          <div className="bg-white p-6 rounded-3xl shadow-lg border-2 border-rose-100 space-y-5">
            <div>
              <label className="text-[10px] font-black text-rose-400 uppercase tracking-widest block mb-1 ml-1">Nama Suami</label>
              <div className="relative">
                <i className="fas fa-mars absolute left-4 top-1/2 -translate-y-1/2 text-blue-400"></i>
                <input 
                  type="text" 
                  value={p1Name} 
                  onChange={(e) => setP1Name(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-rose-50/50 rounded-2xl border-none focus:ring-2 focus:ring-rose-400 text-gray-800 font-bold"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-black text-rose-400 uppercase tracking-widest block mb-1 ml-1">Nama Istri</label>
              <div className="relative">
                <i className="fas fa-venus absolute left-4 top-1/2 -translate-y-1/2 text-pink-400"></i>
                <input 
                  type="text" 
                  value={p2Name} 
                  onChange={(e) => setP2Name(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-rose-50/50 rounded-2xl border-none focus:ring-2 focus:ring-rose-400 text-gray-800 font-bold"
                />
              </div>
            </div>
          </div>

          <button 
            onClick={() => onStart(p1Name, p2Name)}
            className="w-full py-4 bg-rose-500 text-white rounded-2xl font-black text-xl shadow-xl shadow-rose-200 active:scale-95 transition-all"
          >
            MULAI BERMAIN
          </button>

          <button 
            onClick={onEditChallenges}
            className="w-full py-3 bg-white text-rose-500 border-2 border-rose-100 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            <i className="fas fa-edit"></i> Edit Semua Tantangan
          </button>
        </div>

        <p className="text-center text-[10px] text-rose-300 font-bold uppercase tracking-widest">
          Selesaikan tantangan di setiap kotak!
        </p>
      </div>
    </div>
  );
};

export default SetupScreen;
