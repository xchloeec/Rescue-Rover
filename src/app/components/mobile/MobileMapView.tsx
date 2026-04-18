import { useEffect, useRef } from 'react';
import { RoverState } from '../../hooks/useRoverState';

interface Props {
  state: RoverState;
}

export function MobileMapView({ state }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.width; i += 20) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvas.height);
      ctx.stroke();
    }
    for (let i = 0; i < canvas.height; i += 20) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(canvas.width, i);
      ctx.stroke();
    }

    // Draw obstacles
    state.obstacles.forEach(obs => {
      ctx.fillStyle = '#475569';
      ctx.fillRect(obs.x - 2, obs.y - 2, 4, 4);
    });

    // Draw waypoints (autonomous mode)
    if (state.isAutonomous) {
      state.waypoints.forEach((waypoint, idx) => {
        if (waypoint.reached) {
          ctx.fillStyle = '#22c55e40';
          ctx.strokeStyle = '#22c55e';
        } else if (idx === state.currentWaypoint) {
          ctx.fillStyle = '#3b82f640';
          ctx.strokeStyle = '#3b82f6';
        } else {
          ctx.fillStyle = '#64748b40';
          ctx.strokeStyle = '#64748b';
        }
        ctx.beginPath();
        ctx.arc(waypoint.x, waypoint.y, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.stroke();

        // Draw waypoint number
        ctx.fillStyle = '#fff';
        ctx.font = '10px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText((idx + 1).toString(), waypoint.x, waypoint.y);
      });

      // Draw path to current waypoint
      const currentWaypoint = state.waypoints[state.currentWaypoint];
      if (currentWaypoint && !currentWaypoint.reached) {
        ctx.strokeStyle = '#3b82f680';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(state.position.x, state.position.y);
        ctx.lineTo(currentWaypoint.x, currentWaypoint.y);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    // Draw detections
    state.detections.forEach(detection => {
      if (detection.type === 'victim') {
        ctx.fillStyle = '#ef4444';
        ctx.strokeStyle = '#fca5a5';
        ctx.beginPath();
        ctx.arc(detection.position.x, detection.position.y, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.stroke();
      } else {
        ctx.fillStyle = '#f59e0b';
        ctx.strokeStyle = '#fbbf24';
        ctx.fillRect(detection.position.x - 4, detection.position.y - 4, 8, 8);
        ctx.lineWidth = 2;
        ctx.strokeRect(detection.position.x - 4, detection.position.y - 4, 8, 8);
      }
    });

    // Draw rover with heading indicator
    const { x, y, heading } = state.position;

    // Rover body
    ctx.fillStyle = state.isAutonomous ? '#8b5cf6' : '#3b82f6';
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI * 2);
    ctx.fill();

    // Rover outline
    ctx.strokeStyle = state.isAutonomous ? '#a78bfa' : '#60a5fa';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Heading indicator
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(
      x + Math.cos(heading * Math.PI / 180) * 15,
      y + Math.sin(heading * Math.PI / 180) * 15
    );
    ctx.stroke();

    // Draw coverage area (faint circle around rover)
    ctx.strokeStyle = state.isAutonomous ? '#8b5cf620' : '#3b82f620';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.stroke();

  }, [state]);

  return (
    <div className="relative bg-slate-900 rounded-lg overflow-hidden">
      <canvas
        ref={canvasRef}
        width={400}
        height={400}
        className="w-full h-full"
      />
      <div className="absolute top-2 left-2 bg-black/70 px-2 py-1 rounded text-xs text-white">
        {state.isAutonomous ? `Autonomous • Waypoint ${state.currentWaypoint + 1}/${state.waypoints.length}` : 'Manual Control'}
      </div>
      <div className="absolute top-2 right-2 bg-black/70 px-2 py-1 rounded text-xs text-white">
        {state.position.x.toFixed(1)}, {state.position.y.toFixed(1)} • {state.position.heading.toFixed(0)}°
      </div>
    </div>
  );
}
