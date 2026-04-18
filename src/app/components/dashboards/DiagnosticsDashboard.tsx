import { Cpu, Eye, HardDrive, Map, Radio, Thermometer, Wifi, Zap } from 'lucide-react';
import { EnhancedRoverState } from '../../hooks/useEnhancedRoverState';

interface Props {
  state: EnhancedRoverState;
}

export function DiagnosticsDashboard({ state }: Props) {
  const getStatusColor = (value: number, thresholds: { good: number; warning: number }) => {
    if (value <= thresholds.good) {
      return 'text-green-500';
    }
    if (value <= thresholds.warning) {
      return 'text-amber-500';
    }
    return 'text-red-500';
  };

  return (
    <div className="space-y-4 p-4">
      <div className="rounded-lg border border-blue-600/30 bg-gradient-to-br from-blue-900/20 to-purple-900/20 p-4">
        <h3 className="mb-3 font-semibold text-white">System Health Overview</h3>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <div className="mb-1 text-gray-400">Overall Status</div>
            <div className={`font-bold ${state.isThrottling || state.lowBatteryWarning ? 'text-amber-400' : 'text-green-400'}`}>
              {state.isThrottling || state.lowBatteryWarning ? 'Warning' : 'Nominal'}
            </div>
          </div>
          <div>
            <div className="mb-1 text-gray-400">Uptime</div>
            <div className="font-bold text-white">{Math.floor((Date.now() - state.missionStartTime) / 60000)} m</div>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-slate-800 p-4">
        <div className="mb-4 flex items-center gap-2">
          <Cpu className="h-5 w-5 text-blue-400" />
          <h3 className="font-semibold text-white">Computing Resources</h3>
        </div>

        <div className="space-y-4">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Thermometer className={`h-4 w-4 ${getStatusColor(state.cpuTemp, { good: 70, warning: 80 })}`} />
                <span className="text-sm text-gray-300">CPU Temperature</span>
              </div>
              <span className={`font-bold ${getStatusColor(state.cpuTemp, { good: 70, warning: 80 })}`}>
                {state.cpuTemp.toFixed(1)} C
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-700">
              <div
                className={`h-full transition-all ${
                  state.cpuTemp < 70 ? 'bg-green-500' : state.cpuTemp < 80 ? 'bg-amber-500' : 'bg-red-500'
                }`}
                style={{ width: `${Math.min((state.cpuTemp / 90) * 100, 100)}%` }}
              />
            </div>
            <div className="mt-1 flex justify-between text-xs text-gray-500">
              <span>Safe: below 70 C</span>
              <span>Limit: 80 C</span>
            </div>
            {state.isThrottling && (
              <div className="mt-2 rounded border border-red-600/50 bg-red-900/30 px-2 py-1 text-xs text-red-400">
                Thermal throttling active. Performance is being reduced.
              </div>
            )}
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm text-gray-300">CPU Usage</span>
              <span className="font-bold text-white">{state.cpuUsage.toFixed(1)}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-700">
              <div className="h-full bg-blue-500 transition-all" style={{ width: `${state.cpuUsage}%` }} />
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <HardDrive className="h-4 w-4 text-purple-400" />
                <span className="text-sm text-gray-300">Memory Usage</span>
              </div>
              <span className="font-bold text-white">{state.memoryUsage.toFixed(1)}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-700">
              <div className="h-full bg-purple-500 transition-all" style={{ width: `${state.memoryUsage}%` }} />
            </div>
            <div className="mt-1 text-xs text-gray-500">RAM: {((state.memoryUsage / 100) * 8).toFixed(1)} / 8.0 GB</div>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-slate-800 p-4">
        <div className="mb-4 flex items-center gap-2">
          <Zap className="h-5 w-5 text-amber-400" />
          <h3 className="font-semibold text-white">Power System</h3>
        </div>

        <div className="mb-3 grid grid-cols-2 gap-3">
          <div className="rounded bg-slate-900 p-3">
            <div className="mb-1 text-xs text-gray-400">Voltage</div>
            <div className="text-lg font-bold text-white">{state.power.voltage.toFixed(2)} V</div>
          </div>
          <div className="rounded bg-slate-900 p-3">
            <div className="mb-1 text-xs text-gray-400">Current</div>
            <div className="text-lg font-bold text-white">{state.power.current.toFixed(2)} A</div>
          </div>
          <div className="rounded bg-slate-900 p-3">
            <div className="mb-1 text-xs text-gray-400">Power</div>
            <div className="text-lg font-bold text-white">{state.power.power.toFixed(1)} W</div>
          </div>
          <div className="rounded bg-slate-900 p-3">
            <div className="mb-1 text-xs text-gray-400">Est. Runtime</div>
            <div className="text-lg font-bold text-white">{state.power.estimatedRuntime} min</div>
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm text-gray-300">Battery Level</span>
            <span className={`font-bold ${getStatusColor(100 - state.power.batteryPercent, { good: 50, warning: 80 })}`}>
              {state.power.batteryPercent.toFixed(1)}%
            </span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-slate-700">
            <div
              className={`h-full transition-all ${
                state.power.batteryPercent > 50
                  ? 'bg-green-500'
                  : state.power.batteryPercent > 20
                    ? 'bg-amber-500'
                    : 'animate-pulse bg-red-500'
              }`}
              style={{ width: `${state.power.batteryPercent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-slate-800 p-4">
        <div className="mb-4 flex items-center gap-2">
          <Wifi className="h-5 w-5 text-green-400" />
          <h3 className="font-semibold text-white">Network Diagnostics</h3>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Latency</span>
            <span className={`font-bold ${getStatusColor(state.network.latency, { good: 100, warning: 200 })}`}>
              {state.network.latency.toFixed(0)} ms
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Packet Loss</span>
            <span className={`font-bold ${getStatusColor(state.network.packetLoss, { good: 2, warning: 5 })}`}>
              {state.network.packetLoss.toFixed(2)}%
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Bandwidth</span>
            <span className="font-bold text-white">{(state.network.bandwidth / 1000).toFixed(1)} Mbps</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Signal Strength</span>
            <span className={`font-bold ${getStatusColor(Math.abs(state.network.rssi), { good: 50, warning: 70 })}`}>
              {state.network.rssi.toFixed(0)} dBm
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Reconnections</span>
            <span className="font-bold text-white">{state.network.reconnectCount}</span>
          </div>
        </div>

        <div className="mt-3 rounded bg-slate-900 p-2 text-xs text-gray-500">
          <div className="mb-1 font-semibold text-gray-400">Research Targets [RQ3]</div>
          <div>Latency: below 200 ms OK</div>
          <div>Packet Loss: below 5% OK</div>
          <div>Protocol: WebSocket / JSON</div>
        </div>
      </div>

      <div className="rounded-lg bg-slate-800 p-4">
        <div className="mb-4 flex items-center gap-2">
          <Radio className="h-5 w-5 text-cyan-400" />
          <h3 className="font-semibold text-white">Sensor Suite</h3>
        </div>

        <div className="space-y-3">
          <div>
            <div className="mb-1 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Map className="h-4 w-4 text-blue-400" />
                <span className="text-sm text-gray-300">RPLiDAR A1</span>
              </div>
              <span className="rounded bg-green-600 px-2 py-0.5 text-xs text-white">ACTIVE</span>
            </div>
            <div className="text-xs text-gray-500">{state.lidarPointsPerSec.toFixed(0)} points/sec | 360 deg scan</div>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <span className="text-sm text-gray-300">MPU6050 IMU</span>
              <span className="rounded bg-green-600 px-2 py-0.5 text-xs text-white">CALIBRATED</span>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2 text-xs">
              <div className="rounded bg-slate-900 p-1.5">
                <div className="text-gray-500">Pitch</div>
                <div className="font-mono text-white">{state.imu.pitch.toFixed(1)} deg</div>
              </div>
              <div className="rounded bg-slate-900 p-1.5">
                <div className="text-gray-500">Roll</div>
                <div className="font-mono text-white">{state.imu.roll.toFixed(1)} deg</div>
              </div>
              <div className="rounded bg-slate-900 p-1.5">
                <div className="text-gray-500">Yaw</div>
                <div className="font-mono text-white">{state.imu.yaw.toFixed(1)} deg</div>
              </div>
            </div>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4 text-purple-400" />
                <span className="text-sm text-gray-300">Orbbec Astra Depth Camera</span>
              </div>
              <span className="rounded bg-green-600 px-2 py-0.5 text-xs text-white">STREAMING</span>
            </div>
            <div className="text-xs text-gray-500">
              Depth + RGB: 640 x 480 | {state.ai.fps.toFixed(1)} FPS | Range: 0.4-8.0 m
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-slate-800 p-4">
        <div className="mb-4 flex items-center gap-2">
          <Map className="h-5 w-5 text-emerald-400" />
          <h3 className="font-semibold text-white">SLAM Performance</h3>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">RMSE Accuracy [RQ1]</span>
            <span className={`font-bold ${state.slam.rmse < 0.12 ? 'text-green-400' : 'text-amber-400'}`}>
              {state.slam.rmse.toFixed(3)} m
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Loop Closures</span>
            <span className="font-bold text-white">{state.slam.loopClosures}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Map Size</span>
            <span className="font-bold text-white">{state.slam.mapSize.toFixed(1)} MB</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Localization Confidence</span>
            <span className="font-bold text-white">{state.slam.localizationConfidence.toFixed(0)}%</span>
          </div>
        </div>

        <div className="mt-3 rounded bg-slate-900 p-2 text-xs text-gray-500">
          <div className="mb-1 font-semibold text-gray-400">Target [RQ1]</div>
          <div>RMSE below 0.12 m {state.slam.rmse < 0.12 ? 'OK' : 'Watch'}</div>
          <div>Algorithm: Google Cartographer</div>
        </div>
      </div>

      <div className="rounded-lg bg-slate-800 p-4">
        <div className="mb-4 flex items-center gap-2">
          <Eye className="h-5 w-5 text-pink-400" />
          <h3 className="font-semibold text-white">AI Performance [RQ2]</h3>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Inference Time</span>
            <span className="font-bold text-white">{state.ai.inferenceTime.toFixed(1)} ms</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Detection FPS</span>
            <span className={`font-bold ${state.ai.fps >= 12 ? 'text-green-400' : 'text-amber-400'}`}>
              {state.ai.fps.toFixed(1)} FPS
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Total Detections</span>
            <span className="font-bold text-white">{state.ai.detectionCount}</span>
          </div>
        </div>

        <div className="mt-3 rounded bg-slate-900 p-2 text-xs text-gray-500">
          <div className="mb-1 font-semibold text-gray-400">Target [RQ2]</div>
          <div>FPS: 12-15 {state.ai.fps >= 12 && state.ai.fps <= 15 ? 'OK' : 'Watch'}</div>
          <div>Model: YOLOv8-tiny (INT8 Quantized)</div>
          <div>Tasks: Unified Crack + Human Detection</div>
        </div>
      </div>
    </div>
  );
}
