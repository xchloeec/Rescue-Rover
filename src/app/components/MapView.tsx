import { useEffect, useRef, useState } from 'react';
import { ZoomIn, ZoomOut, Target } from 'lucide-react';

interface MapPoint {
  x: number;
  y: number;
  type: 'obstacle' | 'path' | 'rover' | 'victim' | 'crack';
}

export function MapView() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [zoom, setZoom] = useState(1);
  const [mapData, setMapData] = useState<MapPoint[]>([]);

  useEffect(() => {
    // Simulate SLAM data updates
    const interval = setInterval(() => {
      const mockData: MapPoint[] = [];

      // Generate mock obstacles
      for (let i = 0; i < 30; i++) {
        mockData.push({
          x: Math.random() * 400,
          y: Math.random() * 400,
          type: 'obstacle'
        });
      }

      // Add rover position
      mockData.push({
        x: 200 + Math.sin(Date.now() / 1000) * 50,
        y: 200 + Math.cos(Date.now() / 1000) * 50,
        type: 'rover'
      });

      // Add detected victims
      mockData.push({ x: 150, y: 280, type: 'victim' });

      // Add detected cracks
      mockData.push({ x: 320, y: 150, type: 'crack' });

      setMapData(mockData);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    ctx.strokeStyle = '#2a2a3e';
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.width; i += 20 * zoom) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvas.height);
      ctx.stroke();
    }
    for (let i = 0; i < canvas.height; i += 20 * zoom) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(canvas.width, i);
      ctx.stroke();
    }

    // Draw map points
    mapData.forEach(point => {
      const x = point.x * zoom;
      const y = point.y * zoom;

      switch (point.type) {
        case 'obstacle':
          ctx.fillStyle = '#4a5568';
          ctx.fillRect(x - 2, y - 2, 4, 4);
          break;
        case 'rover':
          ctx.fillStyle = '#3b82f6';
          ctx.beginPath();
          ctx.arc(x, y, 8 * zoom, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#60a5fa';
          ctx.lineWidth = 2;
          ctx.stroke();
          break;
        case 'victim':
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.arc(x, y, 6 * zoom, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#fca5a5';
          ctx.lineWidth = 3;
          ctx.stroke();
          break;
        case 'crack':
          ctx.fillStyle = '#f59e0b';
          ctx.fillRect(x - 4, y - 4, 8, 8);
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2;
          ctx.strokeRect(x - 4, y - 4, 8, 8);
          break;
      }
    });
  }, [mapData, zoom]);

  return (
    <div className="relative bg-gray-900 rounded-lg overflow-hidden h-full">
      <canvas
        ref={canvasRef}
        width={400}
        height={400}
        className="w-full h-full"
      />

      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <button
          onClick={() => setZoom(z => Math.min(z + 0.2, 3))}
          className="bg-gray-800/90 hover:bg-gray-700 p-2 rounded-lg transition-colors"
        >
          <ZoomIn className="w-5 h-5 text-white" />
        </button>
        <button
          onClick={() => setZoom(z => Math.max(z - 0.2, 0.5))}
          className="bg-gray-800/90 hover:bg-gray-700 p-2 rounded-lg transition-colors"
        >
          <ZoomOut className="w-5 h-5 text-white" />
        </button>
        <button
          onClick={() => setZoom(1)}
          className="bg-gray-800/90 hover:bg-gray-700 p-2 rounded-lg transition-colors"
        >
          <Target className="w-5 h-5 text-white" />
        </button>
      </div>

      <div className="absolute bottom-4 left-4 flex gap-4 text-xs">
        <div className="flex items-center gap-2 bg-gray-800/90 px-3 py-2 rounded-lg">
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          <span className="text-white">Rover</span>
        </div>
        <div className="flex items-center gap-2 bg-gray-800/90 px-3 py-2 rounded-lg">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <span className="text-white">Victim</span>
        </div>
        <div className="flex items-center gap-2 bg-gray-800/90 px-3 py-2 rounded-lg">
          <div className="w-3 h-3 bg-amber-500"></div>
          <span className="text-white">Crack</span>
        </div>
      </div>
    </div>
  );
}
