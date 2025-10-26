import React from 'react';
import { Info, Keyboard, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';

const GameInstructions: React.FC = () => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md mb-4">
      <div className="flex items-center mb-2">
        <Info size={20} className="mr-2 text-blue-500" />
        <h2 className="text-lg font-semibold">游戏说明</h2>
      </div>
      
      <p className="mb-3 text-gray-700">
        推动箱子，直到所有箱子都位于目标位置上。
      </p>
      
      <div className="mb-3">
        <div className="flex items-center mb-2">
          <Keyboard size={18} className="mr-2 text-gray-600" />
          <span className="font-medium">操作：</span>
        </div>
        
        <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
          <div className="flex items-center">
            <ArrowUp size={16} className="mr-1" /> <span>向上移动</span>  
          </div>
          <div className="flex items-center">
            <ArrowDown size={16} className="mr-1" /> <span>向下移动</span>
          </div>
          <div className="flex items-center">
            <ArrowLeft size={16} className="mr-1" /> <span>向左移动</span>
          </div>
          <div className="flex items-center">
            <ArrowRight size={16} className="mr-1" /> <span>向右移动</span> 
          </div>
          <div className="flex items-center">
            <span className="font-mono bg-gray-200 px-1 rounded text-xs mr-1">R</span> 
            <span>重置关卡</span> 
          </div>
        </div>
      </div>
      
      <div className="text-xs text-gray-500">
        <p>
          <span className="w-3 h-3 inline-block bg-amber-600 rounded-sm mr-1"></span> 箱子
          <span className="ml-3 w-3 h-3 inline-block border border-green-500 rounded-full mr-1"></span> 目标
          <span className="ml-3 w-3 h-3 inline-block bg-green-500 rounded-sm mr-1"></span> 箱子归位
        </p>
      </div>
    </div>
  );
};

export default GameInstructions;