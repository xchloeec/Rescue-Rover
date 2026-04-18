import { AlertTriangle, User } from 'lucide-react';
import { RoverState } from '../../hooks/useRoverState';

interface Props {
  state: RoverState;
}

export function MobileDetections({ state }: Props) {
  const getTimeSince = (timestamp: number) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return `${seconds}s`;
    return `${Math.floor(seconds / 60)}m`;
  };

  const recentDetections = state.detections.slice(0, 3);

  return (
    <div className="bg-slate-800 rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-white">AI Detections</h3>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-xs text-gray-400">Active</span>
        </div>
      </div>

      {recentDetections.length === 0 ? (
        <div className="text-center py-4 text-gray-500 text-sm">
          No detections
        </div>
      ) : (
        <div className="space-y-2">
          {recentDetections.map(detection => (
            <div
              key={detection.id}
              className={`bg-slate-900 rounded-lg p-3 border-l-4 ${
                detection.type === 'victim' ? 'border-l-red-500' : 'border-l-amber-500'
              }`}
            >
              <div className="flex items-start gap-2">
                {detection.type === 'victim' ? (
                  <User className="w-5 h-5 text-red-500 flex-shrink-0" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white truncate">
                    {detection.type === 'victim' ? 'Human' : 'Crack'}
                  </div>
                  <div className="flex items-center gap-2 mt-1 text-xs">
                    <span className="text-gray-400">{detection.confidence.toFixed(0)}%</span>
                    {detection.severity && (
                      <span className={`px-1.5 py-0.5 rounded ${
                        detection.severity === 'high' ? 'bg-red-600' :
                        detection.severity === 'medium' ? 'bg-amber-600' : 'bg-blue-600'
                      } text-white`}>
                        {detection.severity}
                      </span>
                    )}
                    <span className="text-gray-500">{getTimeSince(detection.timestamp)}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
