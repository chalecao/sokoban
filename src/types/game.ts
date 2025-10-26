export type CellType = 'wall' | 'floor' | 'box' | 'target' | 'player' | 'boxOnTarget';

export type Position = {
  row: number;
  col: number;
};

export type GameLevel = {
  id: number;
  width: number;
  height: number;
  layout: string[][];
  playerStart: Position;
};

export type GameState = {
  currentLevel: number;
  playerPosition: Position;
  boxes: Position[];
  targets: Position[];
  walls: Position[];
  moves: number;
  isComplete: boolean;
};

export type Direction = 'up' | 'down' | 'left' | 'right';