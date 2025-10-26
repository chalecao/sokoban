import React, { useEffect } from 'react';
import { GameState, Position, Direction } from '../types/game';
import { Box, CheckCircle, X, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';

interface GameBoardProps {
  gameState: GameState;
  onMove: (direction: Direction) => void;
  onReset: () => void;
  onNextLevel: () => void;
}

const GameBoard: React.FC<GameBoardProps> = ({
  gameState,
  onMove,
  onReset,
  onNextLevel
}) => {
  const {
    playerPosition,
    boxes,
    targets,
    walls,
    moves,
    isComplete,
    currentLevel
  } = gameState;

  const isSamePosition = (pos1: Position, pos2: Position) => {
    return pos1.row === pos2.row && pos1.col === pos2.col;
  };

  const isBoxOnTarget = (box: Position) => {
    return targets.some(target => isSamePosition(target, box));
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowUp':
        onMove('up');
        e.preventDefault();
        break;
      case 'ArrowDown':
        onMove('down');
        e.preventDefault();
        break;
      case 'ArrowLeft':
        onMove('left');
        e.preventDefault();
        break;
      case 'ArrowRight':
        onMove('right');
        e.preventDefault();
        break;
      case 'r':
        onReset();
        e.preventDefault();
        break;
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  // Get the dimensions of the level from the walls
  const maxRow = Math.max(...walls.map(wall => wall.row));
  const maxCol = Math.max(...walls.map(wall => wall.col));

  // Create the game board grid
  const rows = Array.from({ length: maxRow + 1 }, (_, row) => (
    <div key={row} className="flex">
      {Array.from({ length: maxCol + 1 }, (_, col) => {
        const position = { row, col };

        const isWall = walls.some(wall => isSamePosition(wall, position));
        const isPlayer = isSamePosition(playerPosition, position);
        const box = boxes.find(box => isSamePosition(box, position));
        const isTarget = targets.some(target => isSamePosition(target, position));

        let cellClass = "w-12 h-12 flex items-center justify-center transition-all duration-200";

        if (isWall) {
          cellClass += " bg-gray-700";
        } else {
          cellClass += " bg-gray-200";
        }

        if (isTarget) {
          cellClass += " bg-green-200";
        }

        return (
          <div key={col} className={cellClass}>
            {isWall ? (
              <div className="w-full h-full bg-gray-700 border border-gray-600"></div>
            ) : isPlayer ? (
              <div className="w-8 h-8 rounded-full bg-blue-500 shadow-md flex items-center justify-center text-white transform transition-transform duration-150">
                <span>🧍</span>
              </div>
            ) : box ? (
              <div className={`w-10 h-10 ${isBoxOnTarget(box) ? 'bg-green-500' : 'bg-amber-600'} rounded-sm shadow-md flex items-center justify-center text-white transform transition-transform duration-150`}>
                <Box size={20} />
              </div>
            ) : isTarget ? (
              <div className="w-6 h-6 rounded-full border-2 border-green-500"></div>
            ) : null}
          </div>
        );
      })}
    </div>
  ));

  return (
    <div className="flex flex-col items-center">
      <div className='flex mb-4 items-end justify-between w-full'>
        <div className="text-xl font-bold mr-8">Level {currentLevel + 1}</div>
        <div className="text-sm">Moves: {moves}</div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-lg mb-4">
        {rows}
      </div>

      {isComplete ? (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4 flex items-center">
          <CheckCircle className="mr-2" size={20} />
          <span>Level Complete!</span>
          <button
            onClick={onNextLevel}
            className="ml-4 bg-green-500 hover:bg-green-600 text-white py-1 px-3 rounded transition-colors duration-200"
          >
            Next Level
          </button>
        </div>
      ) : null}

      <div className="flex items-end mb-4 mt-8">
        <button
          onClick={onReset}
          className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded flex items-center transition-colors duration-200 mr-16"
        >
          <X size={16} className="mr-1" /> 重新开始
        </button>

        <div className="flex flex-col items-center ">
          <button
            onClick={() => onMove('up')}
            className="bg-gray-200 hover:bg-gray-300 w-12 h-12 rounded-md flex items-center justify-center mb-2 "
          >
            <ArrowUp size={24} />
          </button>
          <div className="flex space-x-2">
            <button
              onClick={() => onMove('left')}
              className="bg-gray-200 hover:bg-gray-300 w-12 h-12 rounded-md flex items-center justify-center "
            >
              <ArrowLeft size={24} />
            </button>
            <button
              onClick={() => onMove('down')}
              className="bg-gray-200 hover:bg-gray-300 w-12 h-12 rounded-md flex items-center justify-center"
            >
              <ArrowDown size={24} />
            </button>
            <button
              onClick={() => onMove('right')}
              className="bg-gray-200 hover:bg-gray-300 w-12 h-12 rounded-md flex items-center justify-center"
            >
              <ArrowRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameBoard;