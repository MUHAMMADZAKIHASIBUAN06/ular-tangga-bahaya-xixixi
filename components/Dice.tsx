
import React from 'react';

interface DiceProps {
  value: number;
  isRolling: boolean;
  onRoll: () => void;
  disabled: boolean;
}

const Dice: React.FC<DiceProps> = ({ value, isRolling, onRoll, disabled }) => {
  const getDiceIcon = (num: number) => {
    switch(num) {
      case 1: return <i className="fas fa-dice-one"></i>;
      case 2: return <i className="fas fa-dice-two"></i>;
      case 3: return <i className="fas fa-dice-three"></i>;
      case 4: return <i className="fas fa-dice-four"></i>;
      case 5: return <i className="fas fa-dice-five"></i>;
      case 6: return <i className="fas fa-dice-six"></i>;
      default: return <i className="fas fa-dice"></i>;
    }
  };

  return (
    <div className={`relative ${isRolling ? 'animate-bounce' : ''}`}>
      <div 
        className={`w-16 h-16 rounded-xl flex items-center justify-center text-4xl shadow-md transition-all ${
          isRolling ? 'bg-green-500 text-white rotate-12 scale-105' : 'bg-white text-green-600 border border-green-100'
        }`}
      >
        {isRolling ? (
          <i className="fas fa-sync-alt animate-spin text-2xl"></i>
        ) : (
          getDiceIcon(value || 1)
        )}
      </div>
      
      {!isRolling && value > 0 && (
        <div className="absolute -top-2 -right-2 bg-green-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-white shadow-sm">
          {value}
        </div>
      )}
    </div>
  );
};

export default Dice;
