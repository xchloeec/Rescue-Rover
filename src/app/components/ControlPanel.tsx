import { useState } from 'react';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Square, Play, Pause } from 'lucide-react';

export function ControlPanel() {
  const [isAutonomous, setIsAutonomous] = useState(false);
  const [speed, setSpeed] = useState(50);

  const handleDirection = (direction: string) => {
    console.log(`Moving ${direction} at speed ${speed}`);
  };

  return (
    <div className="bg-gray-800 rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-white">Control Panel</h3>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400">Mode:</span>
          <button
            onClick={() => setIsAutonomous(!isAutonomous)}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
              isAutonomous
                ? 'bg-purple-600 text-white'
                : 'bg-gray-700 text-gray-300'
            }`}
          >
            {isAutonomous ? 'Autonomous' : 'Manual'}
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-2">
          <div></div>
          <button
            onClick={() => handleDirection('forward')}
            disabled={isAutonomous}
            className="bg-gray-900 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed p-4 rounded-lg transition-colors active:bg-blue-600"
          >
            <ArrowUp className="w-6 h-6 text-white mx-auto" />
          </button>
          <div></div>

          <button
            onClick={() => handleDirection('left')}
            disabled={isAutonomous}
            className="bg-gray-900 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed p-4 rounded-lg transition-colors active:bg-blue-600"
          >
            <ArrowLeft className="w-6 h-6 text-white mx-auto" />
          </button>
          <button
            onClick={() => handleDirection('stop')}
            disabled={isAutonomous}
            className="bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed p-4 rounded-lg transition-colors"
          >
            <Square className="w-6 h-6 text-white mx-auto" />
          </button>
          <button
            onClick={() => handleDirection('right')}
            disabled={isAutonomous}
            className="bg-gray-900 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed p-4 rounded-lg transition-colors active:bg-blue-600"
          >
            <ArrowRight className="w-6 h-6 text-white mx-auto" />
          </button>

          <div></div>
          <button
            onClick={() => handleDirection('backward')}
            disabled={isAutonomous}
            className="bg-gray-900 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed p-4 rounded-lg transition-colors active:bg-blue-600"
          >
            <ArrowDown className="w-6 h-6 text-white mx-auto" />
          </button>
          <div></div>
        </div>

        <div className="pt-4 border-t border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Speed</span>
            <span className="text-sm text-white font-medium">{speed}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            disabled={isAutonomous}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${speed}%, #374151 ${speed}%, #374151 100%)`
            }}
          />
        </div>

        {isAutonomous && (
          <div className="bg-purple-900/30 border border-purple-600/50 rounded-lg p-3 mt-4">
            <div className="flex items-center gap-2 text-purple-400 text-sm">
              <Play className="w-4 h-4" />
              <span>Autonomous navigation active</span>
            </div>
            <div className="text-xs text-purple-300 mt-1">
              Using frontier-based exploration algorithm
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
