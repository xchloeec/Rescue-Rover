import { useEffect, useState } from 'react';
import { Activity, Battery, Cpu, Thermometer, Wifi, Navigation } from 'lucide-react';

interface TelemetryData {
  battery: number;
  cpuTemp: number;
  cpuUsage: number;
  signalStrength: number;
  position: { x: number; y: number; heading: number };
  fps: number;
}

export function TelemetryPanel() {
  const [telemetry, setTelemetry] = useState<TelemetryData>({
    battery: 85,
    cpuTemp: 65,
    cpuUsage: 45,
    signalStrength: 78,
    position: { x: 0, y: 0, heading: 0 },
    fps: 12
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry(prev => ({
        battery: Math.max(0, prev.battery - Math.random() * 0.1),
        cpuTemp: 60 + Math.random() * 15,
        cpuUsage: 40 + Math.random() * 30,
        signalStrength: 70 + Math.random() * 20,
        position: {
          x: prev.position.x + (Math.random() - 0.5) * 2,
          y: prev.position.y + (Math.random() - 0.5) * 2,
          heading: (prev.position.heading + Math.random() * 10) % 360
        },
        fps: 10 + Math.random() * 5
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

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
    <div className="grid grid-cols-2 gap-3">
      <div className="bg-gray-800 rounded-lg p-3">
        <div className="flex items-center gap-2 mb-2">
          <Battery className={`w-4 h-4 ${getBatteryColor(telemetry.battery)}`} />
          <span className="text-xs text-gray-400">Battery</span>
        </div>
        <div className="text-xl font-bold text-white">{telemetry.battery.toFixed(1)}%</div>
        <div className="w-full bg-gray-700 h-1.5 rounded-full mt-2 overflow-hidden">
          <div
            className={`h-full transition-all ${telemetry.battery > 50 ? 'bg-green-500' : telemetry.battery > 20 ? 'bg-amber-500' : 'bg-red-500'}`}
            style={{ width: `${telemetry.battery}%` }}
          />
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-3">
        <div className="flex items-center gap-2 mb-2">
          <Thermometer className={`w-4 h-4 ${getTempColor(telemetry.cpuTemp)}`} />
          <span className="text-xs text-gray-400">CPU Temp</span>
        </div>
        <div className="text-xl font-bold text-white">{telemetry.cpuTemp.toFixed(1)}°C</div>
        <div className="text-xs text-gray-500 mt-1">Limit: 80°C</div>
      </div>

      <div className="bg-gray-800 rounded-lg p-3">
        <div className="flex items-center gap-2 mb-2">
          <Cpu className="w-4 h-4 text-blue-500" />
          <span className="text-xs text-gray-400">CPU Usage</span>
        </div>
        <div className="text-xl font-bold text-white">{telemetry.cpuUsage.toFixed(1)}%</div>
        <div className="w-full bg-gray-700 h-1.5 rounded-full mt-2 overflow-hidden">
          <div
            className="h-full bg-blue-500 transition-all"
            style={{ width: `${telemetry.cpuUsage}%` }}
          />
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-3">
        <div className="flex items-center gap-2 mb-2">
          <Wifi className="w-4 h-4 text-green-500" />
          <span className="text-xs text-gray-400">Signal</span>
        </div>
        <div className="text-xl font-bold text-white">{telemetry.signalStrength.toFixed(0)}%</div>
        <div className="text-xs text-gray-500 mt-1">2.4GHz Link</div>
      </div>

      <div className="bg-gray-800 rounded-lg p-3">
        <div className="flex items-center gap-2 mb-2">
          <Navigation className="w-4 h-4 text-purple-500" />
          <span className="text-xs text-gray-400">Position</span>
        </div>
        <div className="text-sm text-white">
          X: {telemetry.position.x.toFixed(2)}m
        </div>
        <div className="text-sm text-white">
          Y: {telemetry.position.y.toFixed(2)}m
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-3">
        <div className="flex items-center gap-2 mb-2">
          <Activity className="w-4 h-4 text-cyan-500" />
          <span className="text-xs text-gray-400">AI FPS</span>
        </div>
        <div className="text-xl font-bold text-white">{telemetry.fps.toFixed(1)}</div>
        <div className="text-xs text-gray-500 mt-1">Target: 12-15 FPS</div>
      </div>
    </div>
  );
}
