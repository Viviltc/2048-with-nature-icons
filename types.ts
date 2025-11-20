export type Position = {
  x: number;
  y: number;
};

export type TileType = {
  id: string;
  value: number;
  x: number;
  y: number;
  isNew?: boolean;
  isMerged?: boolean;
};

export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export interface GameState {
  tiles: TileType[];
  score: number;
  bestScore: number;
  won: boolean;
  over: boolean;
}
