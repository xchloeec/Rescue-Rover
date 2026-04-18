import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Circle } from 'lucide-react';
import { RoverState } from '../../hooks/useRoverState';

interface Props {
  state: RoverState;
  onMove: (direction: 'forward' | 'backward' | 'left' | 'right' | 'stop') => void;
  onSpeedChange: (speed: number) => void;
  onToggleMode: () => void;
}

export function MobileControls({ state, onMove, onSpeedChange, onToggleMode }: Props) {
  return (
    <div className="bg-slate-800 rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-gray-400">Control Mode</span>
        <button
          onClick={onToggleMode}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            state.isAutonomous
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/50'
              : 'bg-blue-600 text-white shadow-lg shadow-blue-600/50'
          }`}
        >
          {state.isAutonomous ? 'Autonomous' : 'Manual'}
        </button>
      </div>

      {!state.isAutonomous ? (
        <>
          <div className="grid grid-cols-3 gap-2 mb-4">
            <div></div>
            <button
              onTouchStart={() => onMove('forward')}
              onTouchEnd={() => onMove('stop')}
              onMouseDown={() => onMove('forward')}
              onMouseUp={() => onMove('stop')}
              className="bg-slate-900 active:bg-blue-600 p-4 rounded-lg transition-colors touch-none"
            >
              <ArrowUp className="w-6 h-6 text-white mx-auto" />
            </button>
            <div></div>

            <button
              onTouchStart={() => onMove('left')}
              onTouchEnd={() => onMove('stop')}
              onMouseDown={() => onMove('left')}
              onMouseUp={() => onMove('stop')}
              className="bg-slate-900 active:bg-blue-600 p-4 rounded-lg transition-colors touch-none"
            >
              <ArrowLeft className="w-6 h-6 text-white mx-auto" />
            </button>
            <button
              onTouchStart={() => onMove('stop')}
              className="bg-red-600 active:bg-red-700 p-4 rounded-lg transition-colors"
            >
              <Circle className="w-6 h-6 text-white mx-auto fill-current" />
            </button>
            <button
              onTouchStart={() => onMove('right')}
              onTouchEnd={() => onMove('stop')}
              onMouseDown={() => onMove('right')}
              onMouseUp={() => onMove('stop')}
              className="bg-slate-900 active:bg-blue-600 p-4 rounded-lg transition-colors touch-none"
            >
              <ArrowRight className="w-6 h-6 text-white mx-auto" />
            </button>

            <div></div>
            <button
              onTouchStart={() => onMove('backward')}
              onTouchEnd={() => onMove('stop')}
              onMouseDown={() => onMove('backward')}
              onMouseUp={() => onMove('stop')}
              className="bg-slate-900 active:bg-blue-600 p-4 rounded-lg transition-colors touch-none"
            >
              <ArrowDown className="w-6 h-6 text-white mx-auto" />
            </button>
            <div></div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">Speed</span>
              <span className="text-white font-medium">{state.speed}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={state.speed}
              onChange={(e) => onSpeedChange(Number(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${state.speed}%, #334155 ${state.speed}%, #334155 100%)`
              }}
            />
          </div>
        </>
      ) : (
        <div className="bg-purple-900/30 border border-purple-600/50 rounded-lg p-4">
          <div className="text-sm text-purple-300 mb-2">
            Frontier-based exploration active
          </div>
          <div className="text-xs text-purple-400">
            Navigating to waypoint {state.currentWaypoint + 1} of {state.waypoints.length}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {state.waypoints.map((wp, idx) => (
              <div
                key={idx}
                className={`h-2 rounded-full ${
                  wp.reached
                    ? 'bg-green-500'
                    : idx === state.currentWaypoint
                    ? 'bg-purple-500 animate-pulse'
                    : 'bg-slate-700'
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
