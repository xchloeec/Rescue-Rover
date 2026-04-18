import { Battery, Thermometer, Cpu, Wifi, Navigation, Activity } from 'lucide-react';
import { RoverState } from '../../hooks/useRoverState';

interface Props {
  state: RoverState;
}

export function MobileTelemetry({ state }: Props) {
  const getBatteryColor = (level: number) => {
    if (level > 50) return 'text-green-500';
    if (level > 20) return 'text-amber-500';
    return 'text-red-500';
  };

  const getTempColor = (temp: number) => {
    if (temp < 70) return 'text-green-500';
    if (temp < 80) return 'text-amber-500';
    return 'text-red-500';
  };

  return (
    <div className="grid grid-cols-3 gap-2">
      <div className="bg-slate-800 rounded-lg p-3">
        <Battery className={`w-5 h-5 ${getBatteryColor(state.battery)} mb-1`} />
        <div className="text-lg font-bold text-white">{state.battery.toFixed(0)}%</div>
        <div className="w-full bg-slate-700 h-1 rounded-full mt-2 overflow-hidden">
          <div
            className={`h-full transition-all ${
              state.battery > 50 ? 'bg-green-500' : state.battery > 20 ? 'bg-amber-500' : 'bg-red-500'
            }`}
            style={{ width: `${state.battery}%` }}
          />
        </div>
      </div>

      <div className="bg-slate-800 rounded-lg p-3">
        <Thermometer className={`w-5 h-5 ${getTempColor(state.cpuTemp)} mb-1`} />
        <div className="text-lg font-bold text-white">{state.cpuTemp.toFixed(0)}°C</div>
        <div className="text-xs text-gray-500 mt-1">{state.cpuTemp < 80 ? 'Normal' : 'Warning'}</div>
      </div>

      <div className="bg-slate-800 rounded-lg p-3">
        <Cpu className="w-5 h-5 text-blue-500 mb-1" />
        <div className="text-lg font-bold text-white">{state.cpuUsage.toFixed(0)}%</div>
        <div className="w-full bg-slate-700 h-1 rounded-full mt-2 overflow-hidden">
          <div
            className="h-full bg-blue-500 transition-all"
            style={{ width: `${state.cpuUsage}%` }}
          />
        </div>
      </div>

      <div className="bg-slate-800 rounded-lg p-3">
        <Wifi className="w-5 h-5 text-green-500 mb-1" />
        <div className="text-lg font-bold text-white">{state.signalStrength.toFixed(0)}%</div>
        <div className="text-xs text-gray-500 mt-1">2.4GHz</div>
      </div>

      <div className="bg-slate-800 rounded-lg p-3">
        <Navigation className="w-5 h-5 text-purple-500 mb-1" />
        <div className="text-sm text-white">{state.position.heading.toFixed(0)}°</div>
        <div className="text-xs text-gray-500 mt-1">Heading</div>
      </div>

      <div className="bg-slate-800 rounded-lg p-3">
        <Activity className="w-5 h-5 text-cyan-500 mb-1" />
        <div className="text-lg font-bold text-white">{state.fps.toFixed(1)}</div>
        <div className="text-xs text-gray-500 mt-1">AI FPS</div>
      </div>
    </div>
  );
}
