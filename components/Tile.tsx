import React, { useMemo } from 'react';
import { TileType } from '../types';
import { THEMES } from '../constants';

interface TileProps {
  tile: TileType;
}

export const Tile: React.FC<TileProps> = ({ tile }) => {
  const theme = useMemo(() => {
    return THEMES[tile.value] || THEMES[2048];
  }, [tile.value]);

  const style: React.CSSProperties = {
    transform: `translate(${tile.x * 100}%, ${tile.y * 100}%)`,
    width: '25%',
    height: '25%',
    position: 'absolute',
    left: 0,
    top: 0,
    zIndex: tile.isMerged ? 20 : 10,
    transition: 'transform 150ms ease-in-out',
  };

  return (
    <div style={style} className="p-1.5 md:p-2 box-border">
      <div 
        className={`
          w-full h-full rounded-xl flex flex-col items-center justify-center select-none relative overflow-hidden
          bg-gradient-to-br ${theme.colors} ${theme.shadow} shadow-xl
          ${tile.isNew ? 'tile-new' : ''}
          ${tile.isMerged ? 'tile-merged' : ''}
        `}
      >
        {/* Decorative background circle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-white opacity-10 rounded-full blur-xl pointer-events-none"></div>

        {/* Main Icon */}
        <div className="text-4xl md:text-5xl lg:text-6xl drop-shadow-lg z-10 transform transition-transform group-hover:scale-110">
          {theme.icon}
        </div>
        
        {/* Label */}
        <div className={`text-[10px] md:text-xs font-extrabold ${theme.textColor} opacity-90 uppercase tracking-widest mt-1 z-10`}>
          {theme.label}
        </div>
        
        {/* Subtle number indicator */}
        <div className={`absolute top-1 right-1.5 text-[9px] md:text-[10px] font-bold ${theme.textColor} opacity-50 z-10`}>
          {tile.value}
        </div>
      </div>
    </div>
  );
};