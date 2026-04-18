import { useState, useEffect } from 'react';
import { Video, VideoOff } from 'lucide-react';

export function CameraFeed() {
  const [isStreaming, setIsStreaming] = useState(true);
  const [frameCount, setFrameCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrameCount(prev => prev + 1);
    }, 1000 / 12); // 12 FPS

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gray-800 rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Video className="w-5 h-5 text-cyan-500" />
          <h3 className="font-semibold text-white">Camera Feed</h3>
        </div>
        <button
          onClick={() => setIsStreaming(!isStreaming)}
          className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
            isStreaming
              ? 'bg-green-600 text-white'
              : 'bg-gray-700 text-gray-300'
          }`}
        >
          {isStreaming ? 'Live' : 'Paused'}
        </button>
      </div>

      <div className="relative bg-gray-900 rounded-lg overflow-hidden aspect-video">
        {isStreaming ? (
          <div className="w-full h-full flex items-center justify-center relative">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900"></div>
            <div className="relative z-10 text-gray-600 text-sm">
              Pi Camera v1 - {frameCount % 60} frames
            </div>
            <div className="absolute top-3 left-3 bg-red-600 px-2 py-1 rounded text-xs text-white flex items-center gap-1.5">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              REC
            </div>
            <div className="absolute bottom-3 left-3 bg-black/60 px-2 py-1 rounded text-xs text-white">
              1080p • 12 FPS
            </div>
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-900">
            <VideoOff className="w-12 h-12 text-gray-600" />
          </div>
        )}
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
        <div className="bg-gray-900 px-2 py-1.5 rounded">
          <div className="text-gray-500">Resolution</div>
          <div className="text-white font-medium">1080p</div>
        </div>
        <div className="bg-gray-900 px-2 py-1.5 rounded">
          <div className="text-gray-500">Latency</div>
          <div className="text-white font-medium">120ms</div>
        </div>
        <div className="bg-gray-900 px-2 py-1.5 rounded">
          <div className="text-gray-500">Quality</div>
          <div className="text-white font-medium">Good</div>
        </div>
      </div>
    </div>
  );
}
