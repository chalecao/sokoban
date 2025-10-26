import React from 'react';
import { List } from 'lucide-react';

interface LevelSelectorProps {
  currentLevel: number;
  totalLevels: number;
  onSelectLevel: (level: number) => void;
}

const LevelSelector: React.FC<LevelSelectorProps> = ({ 
  currentLevel, 
  totalLevels, 
  onSelectLevel 
}) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <div className="flex items-center mb-3">
        <List size={20} className="mr-2" />
        <h2 className="text-lg font-semibold">选择关卡</h2>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {Array.from({ length: totalLevels }, (_, i) => (
          <button
            key={i}
            onClick={() => onSelectLevel(i)}
            className={`py-2 px-3 rounded transition-colors duration-200 ${
              i === currentLevel
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default LevelSelector;