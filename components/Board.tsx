
import React, { useMemo } from 'react';
import { Player } from '../types';
import { SPECIAL_TILES } from '../constants';

interface BoardProps {
  players: Player[];
}

const Board: React.FC<BoardProps> = ({ players }) => {
  const grid = useMemo(() => {
    const cells = [];
    for (let r = 9; r >= 0; r--) {
      const row = [];
      for (let c = 0; c < 10; c++) {
        const isReversed = r % 2 !== 0;
        const base = r * 10;
        const val = isReversed ? (base + (10 - c)) : (base + c + 1);
        row.push(val);
      }
      cells.push(row);
    }
    return cells;
  }, []);

  const getCoordinates = (val: number) => {
    const row = Math.floor((val - 1) / 10);
    const col = (val - 1) % 10;
    const isReversed = row % 2 !== 0;
    const x = isReversed ? (9 - col) : col;
    const y = 9 - row;
    return { x, y };
  };

  const getTileColor = (val: number) => {
    // Warna-warna cerah seperti permen
    const colors = [
      'bg-amber-100', 'bg-rose-100', 'bg-sky-100', 'bg-emerald-100', 'bg-violet-100',
      'bg-orange-100', 'bg-pink-100', 'bg-cyan-100', 'bg-lime-100', 'bg-purple-100'
    ];
    return colors[val % colors.length];
  };

  return (
    <div className="relative aspect-square w-full bg-white rounded-xl overflow-hidden shadow-inner border-2 border-rose-200">
      <div className="grid grid-cols-10 grid-rows-10 h-full w-full">
        {grid.map((row) => 
          row.map((val) => (
            <div 
              key={val} 
              className={`relative border-[0.5px] border-white/50 flex flex-col items-center justify-center transition-all ${getTileColor(val)}`}
            >
              <span className={`text-[8px] sm:text-[10px] font-black absolute top-0.5 left-0.5 pointer-events-none opacity-40 ${
                val === 100 ? 'text-rose-600 scale-125' : 'text-gray-600'
              }`}>
                {val}
              </span>
              
              {val === 1 && (
                <div className="absolute bottom-0.5 right-0.5 px-0.5 bg-blue-500 text-white text-[6px] rounded-sm font-black uppercase shadow-sm">Start</div>
              )}
              {val === 100 && (
                <div className="absolute bottom-0.5 right-0.5 px-0.5 bg-rose-600 text-white text-[6px] rounded-sm font-black uppercase shadow-md animate-pulse">Finish</div>
              )}
            </div>
          ))
        )}
      </div>

      <svg className="absolute inset-0 pointer-events-none w-full h-full overflow-visible z-10" viewBox="0 0 100 100" preserveAspectRatio="none">
        {SPECIAL_TILES.map((tile, i) => {
          const start = getCoordinates(tile.from);
          const end = getCoordinates(tile.to);
          const x1 = start.x * 10 + 5;
          const y1 = start.y * 10 + 5;
          const x2 = end.x * 10 + 5;
          const y2 = end.y * 10 + 5;

          if (tile.type === 'LADDER') {
            return (
              <g key={`ladder-${i}`}>
                {/* Jalur tangga lebih cerah dan tegas */}
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="1.5,1.5" opacity="0.8" />
                <path d={`M${x1-2} ${y1} L${x2-2} ${y2} M${x1+2} ${y1} L${x2+2} ${y2}`} stroke="#2563eb" strokeWidth="1" opacity="0.9" />
                {/* Anak tangga */}
                {Array.from({ length: 4 }).map((_, j) => {
                  const tx = x1 + (x2 - x1) * ((j + 1) / 5);
                  const ty = y1 + (y2 - y1) * ((j + 1) / 5);
                  return <line key={j} x1={tx-2} y1={ty} x2={tx+2} y2={ty} stroke="#2563eb" strokeWidth="0.8" opacity="0.9" />;
                })}
              </g>
            );
          } else {
            return (
              <g key={`snake-${i}`}>
                {/* Ular dengan kurva lebih berliku (menantang) dan warna merah membara */}
                <path 
                  d={`M ${x1} ${y1} Q ${(x1+x2)/2 + 8} ${(y1+y2)/2 - 8} ${x2} ${y2}`} 
                  fill="none" 
                  stroke="#e11d48" 
                  strokeWidth="2.5" 
                  strokeLinecap="round"
                  opacity="0.85"
                />
                <circle cx={x1} cy={y1} r="2" fill="#e11d48" className="animate-pulse" />
                {/* Mata ular kecil */}
                <circle cx={x1-0.5} cy={y1} r="0.4" fill="white" />
              </g>
            );
          }
        })}
      </svg>

      {players.map((p) => {
        if (p.position === 0) return null;
        const { x, y } = getCoordinates(p.position);
        const playersOnTile = players.filter(other => other.position === p.position && other.id < p.id).length;
        const offset = playersOnTile * 2.5;

        return (
          <div 
            key={p.id}
            className="absolute z-20 transition-all duration-500 ease-in-out flex items-center justify-center"
            style={{ 
              left: `${x * 10 + offset}%`, 
              top: `${y * 10 + offset}%`,
              width: '10%',
              height: '10%'
            }}
          >
            <div 
              className="w-8 h-8 rounded-full border-2 border-white shadow-2xl float-animation flex items-center justify-center text-white text-xs"
              style={{ backgroundColor: p.color }}
            >
              <i className={`fas fa-${p.type === 'male' ? 'user-tie' : 'user-nurse'}`}></i>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Board;
