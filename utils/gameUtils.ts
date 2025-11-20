import { TileType, Direction, Position } from '../types';
import { GRID_SIZE } from '../constants';

// Helper to create a unique ID
const generateId = () => Date.now().toString(36) + Math.random().toString(36).substring(2);

export const getEmptyCells = (tiles: TileType[]): Position[] => {
  const cells: Position[] = [];
  for (let x = 0; x < GRID_SIZE; x++) {
    for (let y = 0; y < GRID_SIZE; y++) {
      if (!tiles.find(t => t.x === x && t.y === y)) {
        cells.push({ x, y });
      }
    }
  }
  return cells;
};

export const addRandomTile = (tiles: TileType[]): TileType[] => {
  const emptyCells = getEmptyCells(tiles);
  if (emptyCells.length === 0) return tiles;

  const randomIndex = Math.floor(Math.random() * emptyCells.length);
  const { x, y } = emptyCells[randomIndex];
  
  const newTile: TileType = {
    id: generateId(),
    x,
    y,
    value: Math.random() < 0.9 ? 2 : 4,
    isNew: true,
    isMerged: false,
  };

  return [...tiles, newTile];
};

export const hasMoves = (tiles: TileType[]): boolean => {
  if (getEmptyCells(tiles).length > 0) return true;

  for (let x = 0; x < GRID_SIZE; x++) {
    for (let y = 0; y < GRID_SIZE; y++) {
      const current = tiles.find(t => t.x === x && t.y === y);
      if (!current) continue;

      // Check right
      const right = tiles.find(t => t.x === x + 1 && t.y === y);
      if (right && right.value === current.value) return true;

      // Check down
      const down = tiles.find(t => t.x === x && t.y === y + 1);
      if (down && down.value === current.value) return true;
    }
  }
  return false;
};

type MoveResult = {
  tiles: TileType[];
  scoreIncrease: number;
  moved: boolean;
};

export const moveTiles = (tiles: TileType[], direction: Direction): MoveResult => {
  let moved = false;
  let scoreIncrease = 0;
  
  // Deep copy tiles and reset flags for this turn
  // Crucial: We must use these cleaned instances for the entire operation
  const newTiles: TileType[] = tiles.map(t => ({ ...t, isNew: false, isMerged: false }));
  
  const idsToRemove = new Set<string>();

  // Process grid line by line based on direction
  for (let i = 0; i < GRID_SIZE; i++) {
    let lineTiles: TileType[] = [];
    
    if (direction === 'UP' || direction === 'DOWN') {
      // Column i
      lineTiles = newTiles.filter(t => t.x === i);
      // UP: Sort y ascending (0..3)
      // DOWN: Sort y descending (3..0) -> wait, if we move DOWN, we process from bottom to top?
      // Logic: We always want to iterate starting from the edge we are moving TOWARDS.
      // UP: Move towards 0. Process 0, then 1, then 2...
      // DOWN: Move towards 3. Process 3, then 2, then 1...
      lineTiles.sort((a, b) => direction === 'UP' ? a.y - b.y : b.y - a.y);
    } else {
      // Row i
      lineTiles = newTiles.filter(t => t.y === i);
      // LEFT: Move towards 0. Process x ascending.
      // RIGHT: Move towards 3. Process x descending.
      lineTiles.sort((a, b) => direction === 'LEFT' ? a.x - b.x : b.x - a.x);
    }

    // Target position is the furthest edge for the first tile
    let targetPosition = (direction === 'UP' || direction === 'LEFT') ? 0 : 3;
    // Delta is the direction we move the target position for the *next* tile
    const delta = (direction === 'UP' || direction === 'LEFT') ? 1 : -1;
    
    // Keep track of the last processed tile in this line to check for merges
    let lastMergeTile: TileType | null = null;

    for (let j = 0; j < lineTiles.length; j++) {
      const tile = lineTiles[j];

      // Check if we can merge with the previous tile processed in this line
      // Note: lastMergeTile is the tile that is currently sitting at (targetPosition - delta)
      if (lastMergeTile && lastMergeTile.value === tile.value && !lastMergeTile.isMerged) {
        // MERGE
        // 1. Move current tile to the same position as lastMergeTile for animation
        if (direction === 'UP' || direction === 'DOWN') tile.y = lastMergeTile.y;
        else tile.x = lastMergeTile.x;
        
        // 2. Upgrade the target tile
        lastMergeTile.value *= 2;
        lastMergeTile.isMerged = true;
        scoreIncrease += lastMergeTile.value;

        // 3. Mark current tile for removal
        idsToRemove.add(tile.id);
        moved = true;
        
        // 4. Reset lastMergeTile. This slot is now "full" with a merged tile, 
        // so no other tile can merge into it in this turn.
        lastMergeTile = null;
        
        // Note: targetPosition does NOT increment because we filled the existing slot
      } else {
        // SLIDE
        let newX = tile.x;
        let newY = tile.y;
        
        if (direction === 'UP' || direction === 'DOWN') newY = targetPosition;
        else newX = targetPosition;

        if (tile.x !== newX || tile.y !== newY) {
          tile.x = newX;
          tile.y = newY;
          moved = true;
        }

        // This tile is now the candidate for the NEXT tile to potentially merge into
        lastMergeTile = tile;
        
        // Advance the target position for the next tile
        targetPosition += delta;
      }
    }
  }

  // Filter out the consumed tiles
  const finalTiles = newTiles.filter(t => !idsToRemove.has(t.id));
  
  return {
    tiles: finalTiles,
    scoreIncrease,
    moved
  };
};