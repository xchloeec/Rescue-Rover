import { useEffect, useState } from 'react';
import { AlertTriangle, User, Camera } from 'lucide-react';

interface Detection {
  id: string;
  type: 'crack' | 'victim';
  confidence: number;
  location: { x: number; y: number };
  timestamp: number;
  severity?: 'low' | 'medium' | 'high';
}

export function AIDetectionPanel() {
  const [detections, setDetections] = useState<Detection[]>([]);
  const [isScanning, setIsScanning] = useState(true);

  useEffect(() => {
    // Simulate AI detection updates
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const newDetection: Detection = {
          id: Date.now().toString(),
          type: Math.random() > 0.5 ? 'crack' : 'victim',
          confidence: 75 + Math.random() * 20,
          location: {
            x: Math.random() * 400,
            y: Math.random() * 400
          },
          timestamp: Date.now(),
          severity: Math.random() > 0.7 ? 'high' : Math.random() > 0.4 ? 'medium' : 'low'
        };

        setDetections(prev => [newDetection, ...prev].slice(0, 5));
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getTimeSince = (timestamp: number) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    return `${Math.floor(seconds / 60)}m ago`;
  };

  const getSeverityColor = (severity?: string) => {
    switch (severity) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-amber-500';
      default: return 'bg-blue-500';
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Camera className="w-5 h-5 text-cyan-500" />
          <h3 className="font-semibold text-white">AI Detection</h3>
        </div>
        <div className="flex items-center gap-2">
          {isScanning && (
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-gray-400">Scanning</span>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-3 max-h-64 overflow-y-auto">
        {detections.length === 0 ? (
          <div className="text-center py-8 text-gray-500 text-sm">
            No detections yet
          </div>
        ) : (
          detections.map(detection => (
            <div
              key={detection.id}
              className="bg-gray-900 rounded-lg p-3 border-l-4 border-l-transparent hover:border-l-blue-500 transition-colors"
              style={{
                borderLeftColor: detection.type === 'victim' ? '#ef4444' : '#f59e0b'
              }}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  {detection.type === 'victim' ? (
                    <User className="w-5 h-5 text-red-500 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-amber-500 mt-0.5" />
                  )}
                  <div>
                    <div className="font-medium text-white">
                      {detection.type === 'victim' ? 'Human Detected' : 'Structural Crack'}
                    </div>
                    <div className="text-xs text-gray-400 mt-1">
                      Location: ({detection.location.x.toFixed(1)}, {detection.location.y.toFixed(1)})
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="text-xs text-gray-500">
                        Confidence: {detection.confidence.toFixed(1)}%
                      </div>
                      {detection.severity && (
                        <span className={`px-2 py-0.5 rounded text-xs text-white ${getSeverityColor(detection.severity)}`}>
                          {detection.severity}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <span className="text-xs text-gray-500">
                  {getTimeSince(detection.timestamp)}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
