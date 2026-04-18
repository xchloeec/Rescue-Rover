import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Camera, Eye, Maximize2, Settings } from 'lucide-react';
import { EnhancedRoverState } from '../../hooks/useEnhancedRoverState';

interface Props {
  state: EnhancedRoverState;
  onConfidenceChange: (threshold: number) => void;
  onNavigateToDetection?: (detectionId: string) => void;
}

interface DetectionBox {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  confidence: number;
  color: string;
}

export function AIVisionDashboard({ state, onConfidenceChange, onNavigateToDetection }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [confidenceThreshold, setConfidenceThreshold] = useState(80);
  const [showBoundingBoxes, setShowBoundingBoxes] = useState(true);
  const [selectedDetection, setSelectedDetection] = useState<string | null>(null);
  const [detectionBoxes, setDetectionBoxes] = useState<DetectionBox[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext('2d');
    if (!context) {
      return;
    }

    const gradient = context.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#0f1d2e');
    gradient.addColorStop(0.3, '#1e3a5f');
    gradient.addColorStop(0.6, '#2a4a6a');
    gradient.addColorStop(1, '#1a2a3e');
    context.fillStyle = gradient;
    context.fillRect(0, 0, canvas.width, canvas.height);

    for (let index = 0; index < 150; index += 1) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const depth = Math.random();
      context.fillStyle = `rgba(100, 150, 200, ${depth * 0.15})`;
      context.fillRect(x, y, 3, 3);
    }

    const boxes: DetectionBox[] = [];
    const recentDetections = state.detections.filter((detection) => detection.confidence >= confidenceThreshold).slice(0, 3);

    recentDetections.forEach((detection, index) => {
      const box: DetectionBox = {
        x: 50 + index * 100,
        y: 80 + Math.sin(Date.now() / 1000 + index) * 20,
        width: 80,
        height: 100,
        label: detection.type === 'victim' ? 'HUMAN' : 'CRACK',
        confidence: detection.confidence,
        color: detection.type === 'victim' ? '#ef4444' : '#f59e0b',
      };

      if (showBoundingBoxes) {
        context.strokeStyle = box.color;
        context.lineWidth = 3;
        context.strokeRect(box.x, box.y, box.width, box.height);

        const labelText = `${box.label} ${box.confidence.toFixed(0)}%`;
        context.font = 'bold 12px monospace';
        const textWidth = context.measureText(labelText).width;

        context.fillStyle = box.color;
        context.fillRect(box.x, box.y - 20, textWidth + 10, 20);
        context.fillStyle = '#ffffff';
        context.fillText(labelText, box.x + 5, box.y - 6);

        context.fillStyle = 'rgba(0, 0, 0, 0.5)';
        context.fillRect(box.x, box.y + box.height + 2, box.width, 4);
        context.fillStyle = box.color;
        context.fillRect(box.x, box.y + box.height + 2, box.width * (box.confidence / 100), 4);
      }

      boxes.push(box);
    });

    setDetectionBoxes(boxes);

    context.fillStyle = 'rgba(0, 0, 0, 0.8)';
    context.fillRect(10, 10, 220, 75);
    context.fillStyle = '#60a5fa';
    context.font = 'bold 11px sans-serif';
    context.fillText('Orbbec Depth Camera', 20, 25);
    context.fillStyle = '#ffffff';
    context.font = '11px monospace';
    context.fillText('Depth + RGB: 640 x 480', 20, 42);
    context.fillText(`FPS: ${state.ai.fps.toFixed(1)}`, 20, 57);
    context.fillText(`Inference: ${state.ai.inferenceTime.toFixed(0)} ms`, 20, 72);

    context.fillStyle = '#ef4444';
    context.beginPath();
    context.arc(canvas.width - 30, 20, 6, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#ffffff';
    context.font = 'bold 12px sans-serif';
    context.fillText('REC', canvas.width - 60, 25);
  }, [confidenceThreshold, showBoundingBoxes, state.ai.fps, state.ai.inferenceTime, state.detections]);

  const handleConfidenceChange = (value: number) => {
    setConfidenceThreshold(value);
    onConfidenceChange(value);
  };

  return (
    <div className="space-y-4 p-4">
      <div className="rounded-lg bg-slate-800 p-4">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Camera className="h-5 w-5 text-cyan-500" />
            <h3 className="font-semibold text-white">Live Camera Feed</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowBoundingBoxes(!showBoundingBoxes)}
              className={`rounded px-3 py-1 text-xs font-medium transition-colors ${
                showBoundingBoxes ? 'bg-blue-600 text-white' : 'bg-slate-700 text-gray-300'
              }`}
            >
              <Eye className="mr-1 inline h-3 w-3" />
              Boxes
            </button>
            <button className="rounded bg-slate-700 p-1.5 transition-colors hover:bg-slate-600">
              <Maximize2 className="h-4 w-4 text-gray-300" />
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-lg bg-black">
          <canvas ref={canvasRef} width={400} height={300} className="h-full w-full" />
          <div className="absolute left-3 top-3 flex items-center gap-2 rounded bg-black/70 px-3 py-1.5">
            <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs font-medium text-white">LIVE</span>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-slate-800 p-4">
        <div className="mb-4 flex items-center gap-2">
          <Settings className="h-5 w-5 text-purple-400" />
          <h3 className="font-semibold text-white">AI Model Controls</h3>
        </div>

        <div className="space-y-4">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm text-gray-300">Detection Confidence Threshold</label>
              <span className="text-sm font-bold text-white">{confidenceThreshold}%</span>
            </div>
            <input
              type="range"
              min="50"
              max="99"
              value={confidenceThreshold}
              onChange={(event) => handleConfidenceChange(Number(event.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-700"
              style={{
                background: `linear-gradient(to right, #8b5cf6 0%, #8b5cf6 ${((confidenceThreshold - 50) / 49) * 100}%, #334155 ${((confidenceThreshold - 50) / 49) * 100}%, #334155 100%)`,
              }}
            />
            <div className="mt-1 flex justify-between text-xs text-gray-500">
              <span>Sensitive (50%)</span>
              <span>Balanced (75%)</span>
              <span>Precise (99%)</span>
            </div>
            <div className="mt-2 rounded bg-slate-900 p-2 text-xs text-gray-400">
              <AlertTriangle className="mr-1 inline h-3 w-3 text-amber-400" />
              Lower threshold increases coverage but also increases false positives.
            </div>
          </div>

          <div className="space-y-2 rounded bg-slate-900 p-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Camera:</span>
              <span className="font-mono text-white">Orbbec Astra</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Depth Range:</span>
              <span className="font-mono text-white">0.4-8.0 m</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Model:</span>
              <span className="font-mono text-white">YOLOv8-tiny INT8</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Classes:</span>
              <span className="text-white">Human + Crack</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Input Size:</span>
              <span className="font-mono text-white">640 x 480</span>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-slate-800 p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-semibold text-white">Detection Gallery</h3>
          <span className="text-xs text-gray-400">
            {state.detections.length} total | {detectionBoxes.length} in frame
          </span>
        </div>

        {state.detections.length === 0 ? (
          <div className="py-12 text-center text-gray-500">
            <div className="text-sm">No detections yet</div>
            <div className="mt-1 text-xs text-gray-600">Start exploring to discover victims and structural issues</div>
          </div>
        ) : (
          <div className="grid max-h-64 grid-cols-2 gap-3 overflow-y-auto">
            {state.detections.slice(0, 6).map((detection) => (
              <div
                key={detection.id}
                onClick={() => setSelectedDetection(detection.id)}
                onDoubleClick={() => onNavigateToDetection?.(detection.id)}
                className={`relative cursor-pointer overflow-hidden rounded-lg bg-slate-900 transition-all ${
                  selectedDetection === detection.id ? 'ring-2 ring-blue-500' : 'hover:ring-1 hover:ring-slate-600'
                }`}
              >
                <div
                  className={`relative flex aspect-video items-center justify-center ${
                    detection.type === 'victim'
                      ? 'bg-gradient-to-br from-red-900/30 to-slate-900'
                      : 'bg-gradient-to-br from-amber-900/30 to-slate-900'
                  }`}
                >
                  <div className="text-sm font-semibold uppercase tracking-wide text-white/70">
                    {detection.type === 'victim' ? 'Human' : 'Crack'}
                  </div>
                  <div className="absolute left-1 top-1 rounded bg-black/70 px-1.5 py-0.5 text-xs font-mono text-cyan-400">
                    ({detection.position.x.toFixed(0)}, {detection.position.y.toFixed(0)})
                  </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 bg-black/80 p-2">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-medium text-white">
                          {detection.description || (detection.type === 'victim' ? 'Human' : 'Crack')}
                        </div>
                        <div className="text-xs text-gray-400">
                          {detection.confidence.toFixed(0)}% | {Math.floor((Date.now() - detection.timestamp) / 1000)}s ago
                        </div>
                      </div>
                      {detection.severity && (
                        <span
                          className={`flex-shrink-0 rounded px-2 py-0.5 text-xs text-white ${
                            detection.severity === 'critical'
                              ? 'bg-red-600'
                              : detection.severity === 'high'
                                ? 'bg-orange-600'
                                : detection.severity === 'medium'
                                  ? 'bg-yellow-600'
                                  : 'bg-blue-600'
                          }`}
                        >
                          {detection.severity.charAt(0).toUpperCase() + detection.severity.slice(1, 3)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {selectedDetection === detection.id && (
                  <div className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-xs text-white">
                    OK
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {state.detections.length > 0 && (
          <div className="mt-3 rounded border border-blue-600/50 bg-blue-900/30 p-2 text-xs text-blue-300">
            Double-click a detection to jump to its position on the SLAM map.
          </div>
        )}
      </div>

      <div className="rounded-lg bg-slate-800 p-4">
        <h3 className="mb-3 font-semibold text-white">AI Performance</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded bg-slate-900 p-3">
            <div className="mb-1 text-xs text-gray-400">Avg Inference Time</div>
            <div className="text-2xl font-bold text-white">
              {state.ai.inferenceTime.toFixed(0)}<span className="text-sm text-gray-400"> ms</span>
            </div>
          </div>
          <div className="rounded bg-slate-900 p-3">
            <div className="mb-1 text-xs text-gray-400">Detection FPS</div>
            <div className={`text-2xl font-bold ${state.ai.fps >= 12 && state.ai.fps <= 15 ? 'text-green-400' : 'text-amber-400'}`}>
              {state.ai.fps.toFixed(1)}
            </div>
          </div>
          <div className="rounded bg-slate-900 p-3">
            <div className="mb-1 text-xs text-gray-400">Total Detections</div>
            <div className="text-2xl font-bold text-white">{state.ai.detectionCount}</div>
          </div>
          <div className="rounded bg-slate-900 p-3">
            <div className="mb-1 text-xs text-gray-400">Accuracy Est.</div>
            <div className="text-2xl font-bold text-purple-400">
              87<span className="text-sm text-gray-400">%</span>
            </div>
          </div>
        </div>

        <div className="mt-3 rounded bg-slate-900 p-2 text-xs text-gray-500">
          <div className="mb-1 font-semibold text-gray-400">Research Target [RQ2]</div>
          <div>FPS: 12-15 {state.ai.fps >= 12 && state.ai.fps <= 15 ? 'OK' : 'Watch'}</div>
          <div>Unified Detection: Crack + Human OK</div>
          <div>Thermal: {state.cpuTemp.toFixed(0)} C / 80 C {state.cpuTemp < 80 ? 'OK' : 'High'}</div>
        </div>
      </div>
    </div>
  );
}
