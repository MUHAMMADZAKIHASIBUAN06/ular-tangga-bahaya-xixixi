
import { SpecialTile } from './types';

export const BOARD_SIZE = 100;
export const GRID_DIMENSION = 10;

export const SPECIAL_TILES: SpecialTile[] = [
  // Tangga (Keuntungan) - Penempatan strategis untuk menyeimbangkan rintangan
  { from: 2, to: 23, type: 'LADDER' },   // Awal yang baik
  { from: 13, to: 44, type: 'LADDER' },  
  { from: 33, to: 49, type: 'LADDER' },
  { from: 50, to: 69, type: 'LADDER' },  
  { from: 62, to: 81, type: 'LADDER' },  
  { from: 72, to: 92, type: 'LADDER' },  
  { from: 82, to: 96, type: 'LADDER' },

  // Ular (Hambatan) - Wajib 1 atau 2 per baris (dimulai dari baris ke-2)
  { from: 17, to: 7, type: 'SNAKE' },    // Baris 2 (11-20)
  { from: 27, to: 5, type: 'SNAKE' },    // Baris 3 (21-30)
  { from: 38, to: 15, type: 'SNAKE' },   // Baris 4 (31-40)
  { from: 48, to: 26, type: 'SNAKE' },   // Baris 5 (41-50)
  { from: 54, to: 34, type: 'SNAKE' },   // Baris 6 (51-60)
  { from: 66, to: 45, type: 'SNAKE' },   // Baris 7 (61-70)
  { from: 76, to: 58, type: 'SNAKE' },   // Baris 8 (71-80)
  
  // Baris 9 (81-90) - Ada 2 Ular
  { from: 84, to: 63, type: 'SNAKE' },   
  { from: 89, to: 53, type: 'SNAKE' },   
  
  // Baris 10 (91-100) - Ada 2 Ular (Area Maut)
  { from: 95, to: 75, type: 'SNAKE' },   
  { from: 98, to: 12, type: 'SNAKE' },   // Jebakan paling berbahaya!
];

export const PLAYER_COLORS = [
  '#ef4444', // Red
  '#3b82f6', // Blue
  '#10b981', // Green
  '#f59e0b', // Amber
];
