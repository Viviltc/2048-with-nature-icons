import React from 'react';
import { TileType } from '../types';
import { Tile } from './Tile';
import { GRID_SIZE } from '../constants';

interface BoardProps {
  tiles: TileType[];
  gameStatus: 'playing' | 'won' | 'over';
}

export const Board: React.FC<BoardProps> = ({ tiles, gameStatus }) => {
  // Create background grid cells
  const gridCells = Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
    <div key={i} className="bg-slate-800/50 rounded-xl w-full h-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] border border-slate-700/30" />
  ));

  return (
    <div className="relative w-full max-w-[500px] aspect-square bg-slate-900/80 rounded-2xl p-3 backdrop-blur-md shadow-2xl border border-slate-700">
      {/* Background Grid */}
      <div className="grid grid-cols-4 grid-rows-4 gap-2 md:gap-3 w-full h-full">
        {gridCells}
      </div>

      {/* Foreground Tiles Layer */}
      <div className="absolute inset-0 p-3 w-full h-full pointer-events-none">
        <div className="relative w-full h-full">
            {tiles.map((tile) => (
              <Tile key={tile.id} tile={tile} />
            ))}
        </div>
      </div>

      {/* Overlays */}
      {gameStatus === 'over' && (
        <div className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-slate-950/80 rounded-2xl backdrop-blur-sm animate-fade-in">
          <h2 className="text-5xl font-bold text-white mb-3 drop-shadow-lg">Game Over</h2>
          <p className="text-slate-300 text-lg">The cosmos has stabilized.</p>
        </div>
      )}
      
      {gameStatus === 'won' && (
        <div className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-amber-950/80 rounded-2xl backdrop-blur-sm animate-fade-in">
          <h2 className="text-5xl font-bold text-amber-300 mb-3 drop-shadow-lg">Universe Created!</h2>
          <p className="text-amber-100 text-lg">You reached the Galaxy tile.</p>
        </div>
      )}
    </div>
  );
};