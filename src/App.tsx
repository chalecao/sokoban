import React, { useState } from 'react';
import GameBoard from './components/GameBoard';
import LevelSelector from './components/LevelSelector';
import GameInstructions from './components/GameInstructions';
import useGameState from './hooks/useGameState';
import { Package } from 'lucide-react';

function App() {
  const [showInstructions, setShowInstructions] = useState(true);
  const {
    gameState,
    movePlayer,
    resetLevel,
    goToNextLevel,
    goToLevel,
    totalLevels
  } = useGameState();

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4 w-full absolute overflow-hidden">
      <header className="w-full max-w-4xl flex items-center justify-center mb-6">
        <div className="flex items-center bg-white px-4 py-3 rounded-lg shadow-md">
          <Package size={28} className="text-amber-600 mr-2" />
          <h1 className="text-2xl font-bold text-gray-800">推箱子</h1>
          <span className="text-sm text-gray-500 ml-2">益智挑战赛</span>
        </div>
      </header>

      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <GameBoard
            gameState={gameState}
            onMove={movePlayer}
            onReset={resetLevel}
            onNextLevel={goToNextLevel}
          />
        </div>

        <div className="flex flex-col space-y-4">
          <LevelSelector
            currentLevel={gameState.currentLevel}
            totalLevels={totalLevels}
            onSelectLevel={goToLevel}
          />
          <button
            onClick={() => setShowInstructions(!showInstructions)}
            className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded transition-colors duration-200 w-full"
          >
            {showInstructions ? '隐藏说明' : '显示说明'}
          </button>
          {showInstructions && <GameInstructions />}
        </div>
      </div>

      <footer className="mt-8 text-sm text-gray-500">
        <p>Copyright &copy; 2025 玩趣屋. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;