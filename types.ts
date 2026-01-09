
export interface Player {
  id: number;
  name: string;
  color: string;
  position: number;
  score: number;
  type: 'male' | 'female';
}

export interface Challenge {
  id: number;
  text: string;
  image?: string; // Base64 string or URL
}

export interface SpecialTile {
  from: number;
  to: number;
  type: 'SNAKE' | 'LADDER';
}

export type GameStatus = 'SETUP' | 'PLAYING' | 'CHALLENGE_MODAL' | 'FINISHED' | 'EDIT_CHALLENGES';
