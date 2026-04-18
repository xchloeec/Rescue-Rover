import { useEffect, useRef } from 'react';
import { Gauge } from 'lucide-react';
import { EnhancedRoverState } from '../../hooks/useEnhancedRoverState';
import { Joystick } from '../controls/Joystick';

interface Props {
  state: EnhancedRoverState;
  onJoystickUpdate: (x: number, y: number, active: boolean) => void;
  onSpeedChange: (speed: number) => void;
  onToggleMode: () => void;
  highlightedDetectionId?: string | null;
}

export function NavigationDashboard({
  state,
  onJoystickUpdate,
  onSpeedChange,
  onToggleMode,
  highlightedDetectionId,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext('2d');
    if (!context) {
      return;
    }

    const draw = () => {
      context.fillStyle = '#0f172a';
      context.fillRect(0, 0, canvas.width, canvas.height);

      context.strokeStyle = '#1e293b';
      context.lineWidth = 1;
      for (let offset = 0; offset < canvas.width; offset += 20) {
        context.beginPath();
        context.moveTo(offset, 0);
        context.lineTo(offset, canvas.height);
        context.stroke();
      }
      for (let offset = 0; offset < canvas.height; offset += 20) {
        context.beginPath();
        context.moveTo(0, offset);
        context.lineTo(canvas.width, offset);
        context.stroke();
      }

      const homeX = state.homePosition.x;
      const homeY = state.homePosition.y;
      const homeGradient = context.createRadialGradient(homeX, homeY, 0, homeX, homeY, 25);
      homeGradient.addColorStop(0, '#22c55e40');
      homeGradient.addColorStop(1, '#22c55e00');
      context.fillStyle = homeGradient;
      context.beginPath();
      context.arc(homeX, homeY, 25, 0, Math.PI * 2);
      context.fill();

      context.fillStyle = '#22c55e';
      context.strokeStyle = '#86efac';
      context.lineWidth = 2;
      context.beginPath();
      context.arc(homeX, homeY, 8, 0, Math.PI * 2);
      context.fill();
      context.stroke();

      context.font = 'bold 10px sans-serif';
      context.textAlign = 'center';
      context.fillStyle = '#22c55e';
      context.fillText('HOME', homeX, homeY + 22);

      if (state.roverPath.length > 1) {
        context.strokeStyle = '#3b82f640';
        context.lineWidth = 2;
        context.setLineDash([3, 3]);
        context.beginPath();
        state.roverPath.forEach((point, index) => {
          if (index === 0) {
            context.moveTo(point.x, point.y);
          } else {
            context.lineTo(point.x, point.y);
          }
        });
        context.stroke();
        context.setLineDash([]);
      }

      state.safeZones.forEach((zone) => {
        context.fillStyle =
          zone.safety === 'safe' ? '#22c55e20' : zone.safety === 'caution' ? '#f59e0b20' : '#ef444420';
        context.strokeStyle =
          zone.safety === 'safe' ? '#22c55e' : zone.safety === 'caution' ? '#f59e0b' : '#ef4444';
        context.lineWidth = 2;
        context.beginPath();
        context.arc(zone.x, zone.y, zone.radius, 0, Math.PI * 2);
        context.fill();
        context.stroke();

        context.fillStyle = '#ffffff';
        context.font = '10px sans-serif';
        context.textAlign = 'center';
        context.fillText(zone.safety.toUpperCase(), zone.x, zone.y);
      });

      state.obstacles.forEach((obstacle) => {
        context.fillStyle = '#475569';
        context.fillRect(obstacle.x - 2, obstacle.y - 2, 4, 4);
      });

      state.waypoints.forEach((waypoint, index) => {
        if (waypoint.reached) {
          context.fillStyle = '#22c55e40';
          context.strokeStyle = '#22c55e';
        } else if (index === state.currentWaypoint) {
          context.fillStyle = '#3b82f640';
          context.strokeStyle = '#3b82f6';
        } else {
          context.fillStyle = '#64748b40';
          context.strokeStyle = '#64748b';
        }

        context.beginPath();
        context.arc(waypoint.x, waypoint.y, 8, 0, Math.PI * 2);
        context.fill();
        context.lineWidth = 2;
        context.stroke();

        context.fillStyle = '#ffffff';
        context.font = '10px sans-serif';
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText((index + 1).toString(), waypoint.x, waypoint.y);
      });

      if (state.isAutonomous) {
        const currentWaypoint = state.waypoints[state.currentWaypoint];
        if (currentWaypoint && !currentWaypoint.reached) {
          context.strokeStyle = '#3b82f680';
          context.lineWidth = 2;
          context.setLineDash([5, 5]);
          context.beginPath();
          context.moveTo(state.position.x, state.position.y);
          context.lineTo(currentWaypoint.x, currentWaypoint.y);
          context.stroke();
          context.setLineDash([]);
        }
      }

      state.detections.forEach((detection) => {
        const { x, y } = detection.position;
        const isHighlighted = highlightedDetectionId === detection.id;

        if (isHighlighted) {
          const pulseSize = 20 + Math.sin(Date.now() / 200) * 8;
          context.strokeStyle = detection.type === 'victim' ? '#ef4444' : '#f59e0b';
          context.lineWidth = 3;
          context.beginPath();
          context.arc(x, y, pulseSize, 0, Math.PI * 2);
          context.stroke();
        }

        if (detection.type === 'victim') {
          if (detection.severity === 'critical') {
            context.fillStyle = '#ef444440';
            context.beginPath();
            context.arc(x, y, 12 + Math.sin(Date.now() / 300) * 2, 0, Math.PI * 2);
            context.fill();
          }

          context.fillStyle = isHighlighted ? '#fca5a5' : '#ef4444';
          context.strokeStyle = '#fca5a5';
          context.beginPath();
          context.arc(x, y, isHighlighted ? 8 : 6, 0, Math.PI * 2);
          context.fill();
          context.lineWidth = isHighlighted ? 3 : 2;
          context.stroke();

          if (detection.victimNumber) {
            context.fillStyle = '#000000';
            context.fillRect(x - 12, y - 20, 24, 14);
            context.fillStyle = '#ffffff';
            context.font = 'bold 10px sans-serif';
            context.fillText(`V${detection.victimNumber}`, x, y - 10);
          }
        } else {
          context.fillStyle = detection.severity === 'critical' ? '#dc2626' : '#f59e0b';
          context.strokeStyle = detection.severity === 'critical' ? '#fca5a5' : '#fbbf24';
          const size = isHighlighted ? 10 : 8;
          context.fillRect(x - size / 2, y - size / 2, size, size);
          context.lineWidth = isHighlighted ? 3 : 2;
          context.strokeRect(x - size / 2, y - size / 2, size, size);
        }
      });

      const { x, y, heading } = state.position;
      context.strokeStyle = state.isAutonomous ? '#8b5cf620' : '#3b82f620';
      context.lineWidth = 1;
      context.beginPath();
      context.arc(x, y, 30, 0, Math.PI * 2);
      context.stroke();

      context.fillStyle = state.emergencyStop ? '#ef4444' : state.isAutonomous ? '#8b5cf6' : '#3b82f6';
      context.beginPath();
      context.arc(x, y, 10, 0, Math.PI * 2);
      context.fill();

      context.strokeStyle = state.emergencyStop ? '#fca5a5' : state.isAutonomous ? '#a78bfa' : '#60a5fa';
      context.lineWidth = 3;
      context.stroke();

      context.strokeStyle = '#ffffff';
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(x, y);
      context.lineTo(x + Math.cos((heading * Math.PI) / 180) * 15, y + Math.sin((heading * Math.PI) / 180) * 15);
      context.stroke();
    };

    const animate = () => {
      draw();
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [highlightedDetectionId, state]);

  return (
    <div className="space-y-4 p-4">
      <div className="overflow-hidden rounded-lg bg-slate-900">
        <canvas ref={canvasRef} width={400} height={400} className="h-full w-full" />

        <div className="space-y-2 bg-slate-800 p-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex gap-3">
              <div className="flex items-center gap-1">
                <div className="h-3 w-3 rounded-full bg-blue-500" />
                <span className="text-gray-400">Rover</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="h-3 w-3 rounded-full bg-red-500" />
                <span className="text-gray-400">Victim ({state.detections.filter((detection) => detection.type === 'victim').length})</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="h-3 w-3 bg-amber-500" />
                <span className="text-gray-400">Crack ({state.detections.filter((detection) => detection.type === 'crack').length})</span>
              </div>
            </div>
            <div className="text-gray-400">SLAM RMSE: {state.slam.rmse.toFixed(3)} m</div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-700 pt-2 text-xs">
            <div className="flex items-center gap-2">
              <div className="flex items-center">
                <div className="h-px w-10 bg-white" />
                <div className="ml-1 text-xs text-gray-400">5 m</div>
              </div>
              <div className="text-gray-500">|</div>
              <span className="text-gray-400">Map: 20 m x 20 m</span>
            </div>
            <div className="text-gray-400">
              Pos: ({state.position.x.toFixed(0)}, {state.position.y.toFixed(0)}) | {((state.position.heading + 360) % 360).toFixed(0)} deg
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-lg bg-slate-800 p-3">
        <span className="text-sm text-gray-400">Control Mode</span>
        <button
          onClick={onToggleMode}
          disabled={state.emergencyStop}
          className={`rounded-lg px-4 py-2 font-medium text-white transition-all disabled:opacity-50 ${
            state.isAutonomous
              ? 'bg-purple-600 shadow-lg shadow-purple-600/50'
              : 'bg-blue-600 shadow-lg shadow-blue-600/50'
          }`}
        >
          {state.isAutonomous ? 'Autonomous' : 'Manual'}
        </button>
      </div>

      {!state.isAutonomous ? (
        <>
          <div className="flex flex-col items-center rounded-lg bg-slate-800 p-4">
            <h3 className="mb-4 text-sm font-semibold text-gray-300">Joystick Control</h3>
            <Joystick onUpdate={onJoystickUpdate} disabled={state.emergencyStop} />
          </div>

          <div className="rounded-lg bg-slate-800 p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Gauge className="h-4 w-4 text-blue-400" />
                <span className="text-sm text-gray-300">Speed Limit</span>
              </div>
              <span className="text-lg font-bold text-white">{state.speed}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={state.speed}
              onChange={(event) => onSpeedChange(Number(event.target.value))}
              disabled={state.emergencyStop}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-700 disabled:opacity-50"
              style={{
                background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${state.speed}%, #334155 ${state.speed}%, #334155 100%)`,
              }}
            />
            <div className="mt-1 flex justify-between text-xs text-gray-500">
              <span>Stop</span>
              <span>Medium</span>
              <span>Full</span>
            </div>
          </div>
        </>
      ) : (
        <div className="rounded-lg border border-purple-600/50 bg-purple-900/30 p-4">
          <div className="mb-3 text-sm text-purple-300">Frontier-based autonomous exploration is active.</div>
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-purple-400">Current Waypoint:</span>
              <span className="font-medium text-white">
                {state.currentWaypoint + 1} / {state.waypoints.length}
              </span>
            </div>
            <div className="grid grid-cols-6 gap-1">
              {state.waypoints.map((waypoint, index) => (
                <div
                  key={`${waypoint.x}-${waypoint.y}-${index}`}
                  className={`h-2 rounded-full ${
                    waypoint.reached ? 'bg-green-500' : index === state.currentWaypoint ? 'animate-pulse bg-purple-500' : 'bg-slate-700'
                  }`}
                  title={`Waypoint ${index + 1}: ${waypoint.type}`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-slate-800 p-3">
          <div className="mb-1 text-xs text-gray-400">Linear Velocity</div>
          <div className="text-xl font-bold text-white">{state.velocity.linear.toFixed(2)} m/s</div>
        </div>
        <div className="rounded-lg bg-slate-800 p-3">
          <div className="mb-1 text-xs text-gray-400">Angular Velocity</div>
          <div className="text-xl font-bold text-white">{state.velocity.angular.toFixed(2)} deg/s</div>
        </div>
      </div>
    </div>
  );
}
