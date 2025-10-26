import { useState, useEffect, useCallback } from 'react';
import { GameState, Position, Direction } from '../types/game';
import levels from '../data/levels';

const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>({
    currentLevel: 0,
    playerPosition: { row: 0, col: 0 },
    boxes: [],
    targets: [],
    walls: [],
    moves: 0,
    isComplete: false
  });
  
  const initLevel = useCallback((levelIndex: number) => {
    if (levelIndex < 0 || levelIndex >= levels.length) {
      return;
    }
    
    const level = levels[levelIndex];
    const boxes: Position[] = [];
    const targets: Position[] = [];
    const walls: Position[] = [];
    
    for (let row = 0; row < level.layout.length; row++) {
      for (let col = 0; col < level.layout[row].length; col++) {
        const cell = level.layout[row][col];
        
        if (cell === '#') {
          walls.push({ row, col });
        } else if (cell === '$') {
          boxes.push({ row, col });
        } else if (cell === '*') {
          targets.push({ row, col });
        } else if (cell === '+') {
          boxes.push({ row, col });
          targets.push({ row, col });
        }
      }
    }
    
    setGameState({
      currentLevel: levelIndex,
      playerPosition: level.playerStart,
      boxes,
      targets,
      walls,
      moves: 0,
      isComplete: false
    });
  }, []);
  
  const isSamePosition = (pos1: Position, pos2: Position) => {
    return pos1.row === pos2.row && pos1.col === pos2.col;
  };
  
  const getBoxAtPosition = (position: Position) => {
    return gameState.boxes.find(box => isSamePosition(box, position));
  };
  
  const isWallAtPosition = (position: Position) => {
    return gameState.walls.some(wall => isSamePosition(wall, position));
  };
  
  const movePlayer = useCallback((direction: Direction) => {
    const { playerPosition, boxes, walls } = gameState;
    
    // Calculate new position based on direction
    let newRow = playerPosition.row;
    let newCol = playerPosition.col;
    
    switch (direction) {
      case 'up':
        newRow--;
        break;
      case 'down':
        newRow++;
        break;
      case 'left':
        newCol--;
        break;
      case 'right':
        newCol++;
        break;
    }
    
    const newPosition = { row: newRow, col: newCol };
    
    // Check if the new position is a wall
    if (isWallAtPosition(newPosition)) {
      return;
    }
    
    // Check if there's a box at the new position
    const boxAtNewPosition = getBoxAtPosition(newPosition);
    
    if (boxAtNewPosition) {
      // Calculate the position the box would move to
      let newBoxRow = boxAtNewPosition.row;
      let newBoxCol = boxAtNewPosition.col;
      
      switch (direction) {
        case 'up':
          newBoxRow--;
          break;
        case 'down':
          newBoxRow++;
          break;
        case 'left':
          newBoxCol--;
          break;
        case 'right':
          newBoxCol++;
          break;
      }
      
      const newBoxPosition = { row: newBoxRow, col: newBoxCol };
      
      // Check if the new box position is valid (not a wall or another box)
      if (isWallAtPosition(newBoxPosition) || getBoxAtPosition(newBoxPosition)) {
        return;
      }
      
      // Move the box
      const updatedBoxes = boxes.map(box => 
        isSamePosition(box, boxAtNewPosition) ? newBoxPosition : box
      );
      
      setGameState(prev => {
        const newState = {
          ...prev,
          playerPosition: newPosition,
          boxes: updatedBoxes,
          moves: prev.moves + 1
        };
        
        // Check if the level is complete
        const isComplete = newState.targets.every(target => 
          newState.boxes.some(box => isSamePosition(box, target))
        );
        
        return { ...newState, isComplete };
      });
    } else {
      // Just move the player
      setGameState(prev => ({
        ...prev,
        playerPosition: newPosition,
        moves: prev.moves + 1
      }));
    }
  }, [gameState]);
  
  const resetLevel = useCallback(() => {
    initLevel(gameState.currentLevel);
  }, [gameState.currentLevel, initLevel]);
  
  const goToNextLevel = useCallback(() => {
    const nextLevel = gameState.currentLevel + 1;
    if (nextLevel < levels.length) {
      initLevel(nextLevel);
    }
  }, [gameState.currentLevel, initLevel]);
  
  const goToLevel = useCallback((levelIndex: number) => {
    initLevel(levelIndex);
  }, [initLevel]);
  
  // Initialize the first level when the component mounts
  useEffect(() => {
    initLevel(0);
  }, [initLevel]);
  
  return {
    gameState,
    movePlayer,
    resetLevel,
    goToNextLevel,
    goToLevel,
    totalLevels: levels.length
  };
};

export default useGameState;