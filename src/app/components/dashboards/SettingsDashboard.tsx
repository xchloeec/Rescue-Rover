import { useState } from 'react';
import { Battery, Camera, Map, Play, Save, Settings, Shield, Sliders, Trash2, Wifi, Zap } from 'lucide-react';
import { EnhancedRoverState, SimulationConfig } from '../../hooks/useEnhancedRoverState';

interface Props {
  state: EnhancedRoverState;
  onSimulationToggle: (enabled: boolean) => void;
  onSimulationConfigChange: (config: Partial<SimulationConfig>) => void;
  onTriggerDetection: (type: 'victim' | 'crack', severity: 'medium' | 'high' | 'critical') => void;
  onClearDetections: () => void;
  onRechargeBattery: () => void;
}

export function SettingsDashboard({
  state,
  onSimulationToggle,
  onSimulationConfigChange,
  onTriggerDetection,
  onClearDetections,
  onRechargeBattery,
}: Props) {
  const [slamResolution, setSlamResolution] = useState(0.05);
  const [loopClosureEnabled, setLoopClosureEnabled] = useState(true);
  const [mappingMode, setMappingMode] = useState<'2d' | '3d'>('2d');
  const [detectionClasses, setDetectionClasses] = useState({
    human: true,
    crack: true,
    debris: false,
    fire: false,
  });
  const [cameraExposure, setCameraExposure] = useState(50);
  const [cameraGain, setCameraGain] = useState(50);
  const [resolution, setResolution] = useState<'720p' | '1080p' | '4K'>('1080p');
  const [autoReconnect, setAutoReconnect] = useState(true);
  const [reconnectAttempts, setReconnectAttempts] = useState(5);
  const [connectionTimeout, setConnectionTimeout] = useState(10);
  const [geofenceEnabled, setGeofenceEnabled] = useState(false);
  const [geofenceRadius, setGeofenceRadius] = useState(100);
  const [lowBatteryThreshold, setLowBatteryThreshold] = useState(20);
  const [autoRTHEnabled, setAutoRTHEnabled] = useState(true);
  const [maxLinearSpeed, setMaxLinearSpeed] = useState(1.5);
  const [maxAngularSpeed, setMaxAngularSpeed] = useState(60);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const markChanged = () => setHasUnsavedChanges(true);

  const handleSaveSettings = () => {
    setHasUnsavedChanges(false);
  };

  const handleResetToDefaults = () => {
    const confirmed = window.confirm('Reset all settings to their default values?');
    if (!confirmed) {
      return;
    }

    setSlamResolution(0.05);
    setLoopClosureEnabled(true);
    setMappingMode('2d');
    setDetectionClasses({ human: true, crack: true, debris: false, fire: false });
    setCameraExposure(50);
    setCameraGain(50);
    setResolution('1080p');
    setAutoReconnect(true);
    setReconnectAttempts(5);
    setConnectionTimeout(10);
    setGeofenceEnabled(false);
    setGeofenceRadius(100);
    setLowBatteryThreshold(20);
    setAutoRTHEnabled(true);
    setMaxLinearSpeed(1.5);
    setMaxAngularSpeed(60);
    setHasUnsavedChanges(true);
  };

  return (
    <div className="space-y-4 p-4">
      {hasUnsavedChanges && (
        <div className="rounded-lg border border-amber-600/50 bg-amber-900/30 p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-amber-400">
              <Settings className="h-4 w-4 animate-pulse" />
              <span className="text-sm font-medium">Unsaved Changes</span>
            </div>
            <button
              onClick={handleSaveSettings}
              className="rounded bg-amber-600 px-3 py-1 text-sm font-medium text-white transition-colors hover:bg-amber-700"
            >
              Save Now
            </button>
          </div>
        </div>
      )}

      <div className={`rounded-lg border-2 p-4 ${state.simulation.enabled ? 'border-purple-600 bg-purple-900/30' : 'border-slate-700 bg-slate-800'}`}>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className={`h-5 w-5 ${state.simulation.enabled ? 'text-purple-400' : 'text-gray-400'}`} />
            <h3 className="font-semibold text-white">Simulation Mode</h3>
            {state.simulation.enabled && <span className="rounded-full bg-purple-600 px-2 py-0.5 text-xs font-medium text-white">ACTIVE</span>}
          </div>
          <button
            onClick={() => onSimulationToggle(!state.simulation.enabled)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${state.simulation.enabled ? 'bg-purple-600' : 'bg-slate-700'}`}
          >
            <span className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${state.simulation.enabled ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
        </div>

        <div className="mb-4 text-xs text-gray-400">
          {state.simulation.enabled
            ? 'Simulation is generating AI detections without requiring rover movement.'
            : 'Enable simulation to test the detection pipeline without moving the rover.'}
        </div>

        {state.simulation.enabled && (
          <div className="space-y-4 border-t border-slate-700 pt-4">
            <div>
              <label className="mb-2 block text-sm text-gray-300">Detection Rate</label>
              <div className="grid grid-cols-4 gap-2">
                {(['low', 'medium', 'high', 'extreme'] as const).map((rate) => (
                  <button
                    key={rate}
                    onClick={() => onSimulationConfigChange({ detectionRate: rate })}
                    className={`rounded-lg px-3 py-2 text-xs font-medium transition-all ${
                      state.simulation.detectionRate === rate
                        ? 'bg-purple-600 text-white'
                        : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                    }`}
                  >
                    {rate.charAt(0).toUpperCase() + rate.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm text-gray-300">Victim Detection Bias</label>
                <span className="text-sm font-mono text-white">{(state.simulation.victimBias * 100).toFixed(0)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={state.simulation.victimBias}
                onChange={(event) => onSimulationConfigChange({ victimBias: Number(event.target.value) })}
                className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-700"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm text-gray-300">Critical Detection Rate</label>
                <span className="text-sm font-mono text-white">{(state.simulation.criticalBias * 100).toFixed(0)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={state.simulation.criticalBias}
                onChange={(event) => onSimulationConfigChange({ criticalBias: Number(event.target.value) })}
                className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-700"
              />
            </div>

            <div className="border-t border-slate-700 pt-4">
              <div className="mb-2 text-xs text-gray-400">Quick Test Scenarios</div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => onTriggerDetection('victim', 'critical')}
                  className="flex items-center justify-center gap-1 rounded-lg bg-red-600 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-red-700"
                >
                  <Play className="h-3 w-3" />
                  Critical Victim
                </button>
                <button
                  onClick={() => onTriggerDetection('crack', 'critical')}
                  className="flex items-center justify-center gap-1 rounded-lg bg-orange-600 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-orange-700"
                >
                  <Play className="h-3 w-3" />
                  Critical Crack
                </button>
                <button
                  onClick={() => onTriggerDetection('victim', 'high')}
                  className="flex items-center justify-center gap-1 rounded-lg bg-amber-600 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-amber-700"
                >
                  <Play className="h-3 w-3" />
                  High Victim
                </button>
                <button
                  onClick={() => onTriggerDetection('crack', 'medium')}
                  className="flex items-center justify-center gap-1 rounded-lg bg-yellow-600 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-yellow-700"
                >
                  <Play className="h-3 w-3" />
                  Medium Crack
                </button>
              </div>
            </div>

            <div className="border-t border-slate-700 pt-4">
              <button
                onClick={onClearDetections}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-700 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-600"
              >
                <Trash2 className="h-4 w-4" />
                Clear All Detections
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-lg bg-slate-800 p-4">
        <div className="mb-4 flex items-center gap-2">
          <Map className="h-5 w-5 text-emerald-400" />
          <h3 className="font-semibold text-white">SLAM Configuration</h3>
        </div>
        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm text-gray-300">Map Resolution</label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="0.01"
                max="0.1"
                step="0.01"
                value={slamResolution}
                onChange={(event) => {
                  setSlamResolution(Number(event.target.value));
                  markChanged();
                }}
                className="h-2 flex-1 cursor-pointer appearance-none rounded-lg bg-slate-700"
              />
              <span className="w-16 text-sm font-mono text-white">{slamResolution.toFixed(2)} m</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-300">Loop Closure Detection</div>
              <div className="text-xs text-gray-500">Correct drift when revisiting the same area</div>
            </div>
            <button
              onClick={() => {
                setLoopClosureEnabled(!loopClosureEnabled);
                markChanged();
              }}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${loopClosureEnabled ? 'bg-blue-600' : 'bg-slate-700'}`}
            >
              <span className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${loopClosureEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {(['2d', '3d'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => {
                  setMappingMode(mode);
                  markChanged();
                }}
                className={`rounded px-4 py-2 font-medium transition-colors ${
                  mappingMode === mode ? 'bg-blue-600 text-white' : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                }`}
              >
                {mode === '2d' ? '2D Mode' : '3D Mode'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-slate-800 p-4">
        <div className="mb-4 flex items-center gap-2">
          <Sliders className="h-5 w-5 text-purple-400" />
          <h3 className="font-semibold text-white">AI Detection Settings</h3>
        </div>
        <div className="space-y-3">
          {Object.entries(detectionClasses).map(([key, enabled]) => (
            <div key={key} className="flex items-center justify-between">
              <span className="text-sm capitalize text-gray-300">{key}</span>
              <button
                onClick={() => {
                  if (key === 'debris' || key === 'fire') {
                    return;
                  }
                  setDetectionClasses({ ...detectionClasses, [key]: !enabled });
                  markChanged();
                }}
                disabled={key === 'debris' || key === 'fire'}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  enabled ? 'bg-blue-600' : 'bg-slate-700'
                } ${(key === 'debris' || key === 'fire') ? 'cursor-not-allowed opacity-50' : ''}`}
              >
                <span className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${enabled ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-lg bg-slate-800 p-4">
        <div className="mb-4 flex items-center gap-2">
          <Camera className="h-5 w-5 text-cyan-400" />
          <h3 className="font-semibold text-white">Depth Camera Settings</h3>
        </div>
        <div className="space-y-4">
          <div className="rounded bg-slate-900 p-3">
            <div className="mb-1 text-xs text-gray-400">Camera Model</div>
            <div className="text-sm font-medium text-white">Orbbec Astra</div>
            <div className="mt-1 text-xs text-gray-500">Depth Range: 0.4-8.0 m</div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {(['720p', '1080p', '4K'] as const).map((value) => (
              <button
                key={value}
                onClick={() => {
                  if (value === '4K') {
                    return;
                  }
                  setResolution(value);
                  markChanged();
                }}
                disabled={value === '4K'}
                className={`rounded px-3 py-2 text-sm font-medium transition-colors ${
                  resolution === value
                    ? 'bg-blue-600 text-white'
                    : value === '4K'
                      ? 'cursor-not-allowed bg-slate-700 text-gray-500 opacity-50'
                      : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                }`}
              >
                {value === '720p' ? '320x240' : value === '1080p' ? '640x480' : 'N/A'}
              </button>
            ))}
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm text-gray-300">Exposure</label>
              <span className="text-sm font-mono text-white">{cameraExposure}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={cameraExposure}
              onChange={(event) => {
                setCameraExposure(Number(event.target.value));
                markChanged();
              }}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-700"
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm text-gray-300">IR Laser Power</label>
              <span className="text-sm font-mono text-white">{cameraGain}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={cameraGain}
              onChange={(event) => {
                setCameraGain(Number(event.target.value));
                markChanged();
              }}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-700"
            />
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-slate-800 p-4">
        <div className="mb-4 flex items-center gap-2">
          <Wifi className="h-5 w-5 text-green-400" />
          <h3 className="font-semibold text-white">Network Settings</h3>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-300">Auto-Reconnect</div>
              <div className="text-xs text-gray-500">Retry connection if the link drops</div>
            </div>
            <button
              onClick={() => {
                setAutoReconnect(!autoReconnect);
                markChanged();
              }}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${autoReconnect ? 'bg-blue-600' : 'bg-slate-700'}`}
            >
              <span className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${autoReconnect ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>

          {autoReconnect && (
            <>
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-sm text-gray-300">Reconnect Attempts</label>
                  <span className="text-sm font-bold text-white">{reconnectAttempts}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={reconnectAttempts}
                  onChange={(event) => {
                    setReconnectAttempts(Number(event.target.value));
                    markChanged();
                  }}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-700"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-sm text-gray-300">Connection Timeout</label>
                  <span className="text-sm font-bold text-white">{connectionTimeout} s</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="30"
                  value={connectionTimeout}
                  onChange={(event) => {
                    setConnectionTimeout(Number(event.target.value));
                    markChanged();
                  }}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-700"
                />
              </div>
            </>
          )}
        </div>
      </div>

      <div className="rounded-lg bg-slate-800 p-4">
        <div className="mb-4 flex items-center gap-2">
          <Shield className="h-5 w-5 text-red-400" />
          <h3 className="font-semibold text-white">Safety Settings</h3>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-300">Geofence</div>
              <div className="text-xs text-gray-500">Prevent the rover from leaving a defined safe area</div>
            </div>
            <button
              onClick={() => {
                setGeofenceEnabled(!geofenceEnabled);
                markChanged();
              }}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${geofenceEnabled ? 'bg-red-600' : 'bg-slate-700'}`}
            >
              <span className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${geofenceEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>

          {geofenceEnabled && (
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm text-gray-300">Geofence Radius</label>
                <span className="text-sm font-bold text-white">{geofenceRadius} m</span>
              </div>
              <input
                type="range"
                min="50"
                max="500"
                step="10"
                value={geofenceRadius}
                onChange={(event) => {
                  setGeofenceRadius(Number(event.target.value));
                  markChanged();
                }}
                className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-700"
              />
            </div>
          )}

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm text-gray-300">Low Battery Warning</label>
              <span className="text-sm font-bold text-white">{lowBatteryThreshold}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="50"
              value={lowBatteryThreshold}
              onChange={(event) => {
                setLowBatteryThreshold(Number(event.target.value));
                markChanged();
              }}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-700"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-300">Auto Return-to-Home</div>
              <div className="text-xs text-gray-500">Trigger an automatic return when the battery is low</div>
            </div>
            <button
              onClick={() => {
                setAutoRTHEnabled(!autoRTHEnabled);
                markChanged();
              }}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${autoRTHEnabled ? 'bg-blue-600' : 'bg-slate-700'}`}
            >
              <span className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${autoRTHEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm text-gray-300">Max Linear Speed</label>
              <span className="text-sm font-bold text-white">{maxLinearSpeed.toFixed(1)} m/s</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.1"
              value={maxLinearSpeed}
              onChange={(event) => {
                setMaxLinearSpeed(Number(event.target.value));
                markChanged();
              }}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-700"
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm text-gray-300">Max Angular Speed</label>
              <span className="text-sm font-bold text-white">{maxAngularSpeed} deg/s</span>
            </div>
            <input
              type="range"
              min="30"
              max="120"
              step="10"
              value={maxAngularSpeed}
              onChange={(event) => {
                setMaxAngularSpeed(Number(event.target.value));
                markChanged();
              }}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-700"
            />
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-slate-800 p-4">
        <div className="mb-4 flex items-center gap-2">
          <Battery className="h-5 w-5 text-green-400" />
          <h3 className="font-semibold text-white">System Utilities</h3>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between rounded bg-slate-900 p-3">
            <div>
              <div className="text-sm text-gray-300">Battery Status</div>
              <div className="mt-1 text-xs text-gray-500">
                Current: {state.power.batteryPercent.toFixed(0)}% | {state.power.estimatedRuntime} min remaining
              </div>
            </div>
            <button
              onClick={onRechargeBattery}
              disabled={state.power.batteryPercent >= 95}
              className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700 disabled:bg-green-900 disabled:opacity-50"
            >
              <Battery className="h-4 w-4" />
              Recharge
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={handleResetToDefaults}
          className="rounded-lg bg-slate-700 px-4 py-3 font-medium text-white transition-colors hover:bg-slate-600"
        >
          Reset to Defaults
        </button>
        <button
          onClick={handleSaveSettings}
          disabled={!hasUnsavedChanges}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 font-medium text-white transition-colors hover:bg-blue-700 disabled:bg-blue-900 disabled:opacity-50"
        >
          <Save className="h-4 w-4" />
          Save Settings
        </button>
      </div>
    </div>
  );
}
