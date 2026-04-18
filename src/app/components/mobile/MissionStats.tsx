import { MapPin, Navigation2, AlertTriangle, Users } from 'lucide-react';
import { RoverState } from '../../hooks/useRoverState';
import { useEffect, useState } from 'react';

interface Props {
  state: RoverState;
}

export function MissionStats({ state }: Props) {
  const [missionTime, setMissionTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMissionTime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const victimCount = state.detections.filter(d => d.type === 'victim').length;
  const crackCount = state.detections.filter(d => d.type === 'crack').length;

  return (
    <div className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-blue-600/30 rounded-lg p-4">
      <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
        <MapPin className="w-5 h-5 text-blue-400" />
        Mission Status
      </h3>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <div className="text-gray-400 text-xs mb-1">Area Mapped</div>
          <div className="text-white font-semibold">{state.areaMapped.toFixed(1)} m²</div>
        </div>
        <div>
          <div className="text-gray-400 text-xs mb-1">Distance</div>
          <div className="text-white font-semibold">{state.distanceTraveled.toFixed(1)} m</div>
        </div>
        <div>
          <div className="text-gray-400 text-xs mb-1 flex items-center gap-1">
            <Users className="w-3 h-3" />
            Victims
          </div>
          <div className="text-red-400 font-semibold">{victimCount}</div>
        </div>
        <div>
          <div className="text-gray-400 text-xs mb-1 flex items-center gap-1">
            <AlertTriangle className="w-3 h-3" />
            Cracks
          </div>
          <div className="text-amber-400 font-semibold">{crackCount}</div>
        </div>
        <div className="col-span-2">
          <div className="text-gray-400 text-xs mb-1">Mission Time</div>
          <div className="text-white font-semibold text-lg">{formatTime(missionTime)}</div>
        </div>
      </div>
    </div>
  );
}
