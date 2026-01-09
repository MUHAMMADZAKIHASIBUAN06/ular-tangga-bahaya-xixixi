
import React, { useState, useCallback } from 'react';
import { Player, Challenge, GameStatus } from './types';
import { BOARD_SIZE, SPECIAL_TILES } from './constants';
import Board from './components/Board';
import Dice from './components/Dice';
import ChallengeModal from './components/ChallengeModal';
import AdminPanel from './components/AdminPanel';
import SetupScreen from './components/SetupScreen';

const App: React.FC = () => {
  const [players, setPlayers] = useState<Player[]>([
    { id: 1, name: 'Suami', color: '#3b82f6', position: 0, score: 0, type: 'male' },
    { id: 2, name: 'Istri', color: '#ec4899', position: 0, score: 0, type: 'female' },
  ]);
  const [status, setStatus] = useState<GameStatus>('SETUP');
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [lastDiceRoll, setLastDiceRoll] = useState(0);
  const [isRolling, setIsRolling] = useState(false);
  const [challenges, setChallenges] = useState<Record<number, { text: string; image?: string }>>(() => {
    const initial: Record<number, { text: string; image?: string }> = {};
    for (let i = 1; i <= 100; i++) {
      initial[i] = { text: `Tantangan Kotak ${i}: Berikan pujian tulus kepada pasanganmu!` };
    }
    return initial;
  });
  const [activeChallenge, setActiveChallenge] = useState<Challenge | null>(null);
  const [winner, setWinner] = useState<Player | null>(null);

  const currentPlayer = players[currentPlayerIndex];

  const movePlayer = useCallback(async (playerId: number, steps: number) => {
    setPlayers(prev => prev.map(p => {
      if (p.id !== playerId) return p;
      let newPos = p.position + steps;
      if (newPos > BOARD_SIZE) newPos = BOARD_SIZE;
      return { ...p, position: newPos };
    }));

    await new Promise(r => setTimeout(r, 600));

    setPlayers(prev => prev.map(p => {
      if (p.id !== playerId) return p;
      const special = SPECIAL_TILES.find(s => s.from === p.position);
      if (special) {
        return { ...p, position: special.to };
      }
      return p;
    }));

    setPlayers(prev => {
      const p = prev.find(player => player.id === playerId);
      if (!p) return prev;

      if (p.position === BOARD_SIZE) {
        setWinner(p);
        setStatus('FINISHED');
      } else if (p.position > 0) {
        const challData = challenges[p.position];
        setActiveChallenge({ id: p.position, ...challData });
        setStatus('CHALLENGE_MODAL');
      }
      return prev;
    });
  }, [challenges]);

  const handleRollDice = () => {
    if (isRolling || status !== 'PLAYING') return;
    setIsRolling(true);
    const roll = Math.floor(Math.random() * 6) + 1;
    setLastDiceRoll(roll);
    setTimeout(async () => {
      setIsRolling(false);
      await movePlayer(currentPlayer.id, roll);
    }, 1000);
  };

  const handleNextTurn = () => {
    setStatus('PLAYING');
    setActiveChallenge(null);
    setCurrentPlayerIndex((prev) => (prev + 1) % players.length);
  };

  const handleUpdateChallenge = (id: number, text: string, image?: string) => {
    setChallenges(prev => ({ ...prev, [id]: { ...prev[id], text, image: image || prev[id].image } }));
  };

  const startNewGame = (p1Name: string, p2Name: string) => {
    setPlayers([
      { ...players[0], name: p1Name || 'Suami', position: 0 },
      { ...players[1], name: p2Name || 'Istri', position: 0 }
    ]);
    setCurrentPlayerIndex(0);
    setStatus('PLAYING');
    setWinner(null);
  };

  if (status === 'SETUP') {
    return (
      <SetupScreen 
        players={players} 
        onStart={startNewGame} 
        onEditChallenges={() => setStatus('EDIT_CHALLENGES')}
      />
    );
  }

  if (status === 'EDIT_CHALLENGES') {
    return (
      <AdminPanel 
        challenges={challenges} 
        onUpdate={handleUpdateChallenge} 
        onClose={() => setStatus('SETUP')} 
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-rose-50 overflow-x-hidden select-none pb-10">
      <header className="w-full bg-white shadow-sm px-4 py-3 flex justify-between items-center mb-4 sticky top-0 z-30 border-b-2 border-rose-100">
        <div className="flex items-center gap-2">
          <div className="bg-rose-500 p-1.5 rounded-lg text-white">
            <i className="fas fa-heart text-lg"></i>
          </div>
          <h1 className="text-xl font-bold text-rose-800 leading-none">Pasutri Tangga</h1>
        </div>
        <button 
          onClick={() => setStatus('SETUP')}
          className="w-10 h-10 bg-rose-100 text-rose-700 rounded-full flex items-center justify-center transition-colors"
        >
          <i className="fas fa-bars"></i>
        </button>
      </header>

      <main className="w-full max-w-lg px-2 flex flex-col gap-4">
        <div className="bg-white p-2 rounded-2xl shadow-lg border-2 border-rose-200">
          <Board players={players} />
        </div>

        <div className="flex flex-col gap-3">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-rose-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div 
                className="w-12 h-12 rounded-full border-4 border-white shadow-md flex items-center justify-center text-white text-xl transition-all"
                style={{ backgroundColor: currentPlayer.color, transform: isRolling ? 'scale(1.1) rotate(10deg)' : 'scale(1)' }}
              >
                <i className={`fas fa-${currentPlayer.type === 'male' ? 'mars' : 'venus'}`}></i>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none mb-1">Giliran</p>
                <p className="text-lg font-bold text-gray-800 leading-tight">{currentPlayer.name}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none mb-1">Kotak</p>
              <p className="text-xl font-black text-rose-600 leading-tight">{currentPlayer.position}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-rose-50">
            <div className="flex-shrink-0">
              <Dice value={lastDiceRoll} isRolling={isRolling} onRoll={handleRollDice} disabled={status !== 'PLAYING'} />
            </div>
            <button 
              onClick={handleRollDice}
              disabled={isRolling || status !== 'PLAYING'}
              className={`flex-1 py-4 rounded-xl text-lg font-black text-white transition-all active:scale-95 shadow-lg ${
                isRolling || status !== 'PLAYING' 
                  ? 'bg-gray-300 shadow-none' 
                  : 'bg-gradient-to-r from-rose-500 to-pink-500 shadow-rose-200'
              }`}
            >
              {isRolling ? 'SEDANG KOCOK...' : 'KOCOK DADU'}
            </button>
          </div>
        </div>
      </main>

      {activeChallenge && status === 'CHALLENGE_MODAL' && (
        <ChallengeModal 
          challenge={activeChallenge} 
          playerName={currentPlayer.name}
          playerColor={currentPlayer.color}
          onUpdateImage={(img) => handleUpdateChallenge(activeChallenge.id, activeChallenge.text, img)}
          onClose={handleNextTurn} 
        />
      )}

      {winner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl p-8 max-w-xs w-full text-center shadow-2xl border-b-8 border-rose-500">
            <div className="mb-4 inline-block p-5 bg-rose-100 rounded-full text-rose-600 animate-bounce">
              <i className="fas fa-ring text-5xl"></i>
            </div>
            <h2 className="text-3xl font-black text-gray-800 mb-1">CIE MENANG!</h2>
            <p className="text-lg mb-6 leading-tight">
              Selamat <span className="font-bold" style={{ color: winner.color }}>{winner.name}</span>! Berhak mendapatkan hadiah spesial dari pasangan!
            </p>
            <button 
              onClick={() => setStatus('SETUP')}
              className="w-full py-4 bg-rose-600 text-white rounded-2xl font-bold text-lg shadow-lg active:scale-95"
            >
              Main Lagi ❤️
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
