import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Board } from './components/Board';
import { TileType, Direction, GameState } from './types';
import { addRandomTile, moveTiles, hasMoves } from './utils/gameUtils';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    tiles: [],
    score: 0,
    bestScore: 0,
    won: false,
    over: false,
  });
  
  // Initialize Game
  const initGame = useCallback(() => {
    let initialTiles: TileType[] = [];
    initialTiles = addRandomTile(initialTiles);
    initialTiles = addRandomTile(initialTiles);
    
    const savedBest = localStorage.getItem('elemental-2048-best');
    
    setGameState({
      tiles: initialTiles,
      score: 0,
      bestScore: savedBest ? parseInt(savedBest) : 0,
      won: false,
      over: false,
    });
  }, []);

  useEffect(() => {
    initGame();
  }, [initGame]);

  useEffect(() => {
    if (gameState.score > gameState.bestScore) {
      localStorage.setItem('elemental-2048-best', gameState.score.toString());
      setGameState(prev => ({ ...prev, bestScore: prev.score }));
    }
  }, [gameState.score, gameState.bestScore]);

  const handleMove = useCallback((direction: Direction) => {
    if (gameState.over) return;
    // If won, user can keep playing, so we don't return.

    const { tiles, scoreIncrease, moved } = moveTiles(gameState.tiles, direction);

    if (moved) {
      const newScore = gameState.score + scoreIncrease;
      
      // Determine if won
      const has2048 = tiles.some(t => t.value === 2048);
      const won = !gameState.won && has2048;

      setGameState(prev => ({
        ...prev,
        tiles,
        score: newScore,
        won: prev.won || won,
      }));
      
      // Add new tile with a slight delay for visual smoothness
      setTimeout(() => {
         setGameState(current => {
            const tilesWithNew = addRandomTile(current.tiles);
            const isOver = !hasMoves(tilesWithNew);
            return {
                ...current,
                tiles: tilesWithNew,
                over: isOver
            };
         });
      }, 120);
    }
  }, [gameState]);

  // Keyboard listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState.over) return;
      
      // Prevent scrolling with arrows
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }
      
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          handleMove('UP');
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          handleMove('DOWN');
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          handleMove('LEFT');
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          handleMove('RIGHT');
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleMove, gameState.over]);

  // Touch handling
  const touchStartRef = useRef<{ x: number, y: number } | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY
    };
  };

  // Prevent default on move to stop scrolling
  const handleTouchMove = (e: React.TouchEvent) => {
     if (touchStartRef.current) {
         e.preventDefault(); // Crucial for stopping scroll
     }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    
    const absDx = Math.abs(dx);
    const absDy = Math.abs(dy);

    if (Math.max(absDx, absDy) > 30) {
      if (absDx > absDy) {
        handleMove(dx > 0 ? 'RIGHT' : 'LEFT');
      } else {
        handleMove(dy > 0 ? 'DOWN' : 'UP');
      }
    }
    
    touchStartRef.current = null;
  };

  return (
    <div 
      className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 overflow-hidden overscroll-none"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <header className="w-full max-w-[500px] mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-500 drop-shadow-sm">
            2048
          </h1>
          <p className="text-slate-400 text-sm font-semibold tracking-wide">Elemental Edition</p>
        </div>
        
        <div className="flex gap-2">
          <div className="bg-slate-800/80 backdrop-blur border border-slate-700 rounded-lg p-2 px-4 text-center min-w-[80px] shadow-lg">
             <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Score</div>
             <div className="text-xl font-bold text-white">{gameState.score}</div>
          </div>
          <div className="bg-slate-800/80 backdrop-blur border border-slate-700 rounded-lg p-2 px-4 text-center min-w-[80px] shadow-lg">
             <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Best</div>
             <div className="text-xl font-bold text-white">{gameState.bestScore}</div>
          </div>
        </div>
      </header>

      <div className="mb-6 w-full max-w-[500px] flex justify-end">
         <button 
            onClick={initGame}
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-2 px-6 rounded-full shadow-lg shadow-emerald-900/20 transition-all active:scale-95 flex items-center gap-2 border border-emerald-500/30"
         >
            <span>New Game</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
         </button>
      </div>

      <main className="w-full flex justify-center">
        <Board tiles={gameState.tiles} gameStatus={gameState.over ? 'over' : gameState.won ? 'won' : 'playing'} />
      </main>

      <footer className="mt-10 text-slate-500 text-xs text-center max-w-[400px] leading-relaxed">
        <p>Merge the elements to evolve them. Reach the <strong className="text-purple-400">Galaxy</strong> tile!</p>
        <p className="mt-2 opacity-75">Use arrow keys or swipe to move.</p>
      </footer>
    </div>
  );
};

export default App;