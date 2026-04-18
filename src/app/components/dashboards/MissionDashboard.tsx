import { AlertTriangle, Hammer, Activity, Clock, Map, MapPin, Navigation2, Target, Users, Zap } from 'lucide-react';
import { EnhancedRoverState, ExplorationStrategy } from '../../hooks/useEnhancedRoverState';

interface Props {
  state: EnhancedRoverState;
  onEmergencyStop: () => void;
  onReturnToHome: () => void;
  onExplorationStrategyChange?: (strategy: ExplorationStrategy) => void;
}

export function MissionDashboard({
  state,
  onEmergencyStop,
  onReturnToHome,
  onExplorationStrategyChange,
}: Props) {
  const missionDuration = Math.floor((Date.now() - state.missionStartTime) / 1000);
  const victimCount = state.detections.filter((detection) => detection.type === 'victim').length;
  const crackCount = state.detections.filter((detection) => detection.type === 'crack').length;
  const criticalAlerts = state.detections.filter((detection) => detection.severity === 'critical').length;

  const victimsBySeverity = {
    critical: state.detections.filter((detection) => detection.type === 'victim' && detection.severity === 'critical').length,
    high: state.detections.filter((detection) => detection.type === 'victim' && detection.severity === 'high').length,
    medium: state.detections.filter((detection) => detection.type === 'victim' && detection.severity === 'medium').length,
  };

  const cracksBySeverity = {
    critical: state.detections.filter((detection) => detection.type === 'crack' && detection.severity === 'critical').length,
    high: state.detections.filter((detection) => detection.type === 'crack' && detection.severity === 'high').length,
    medium: state.detections.filter((detection) => detection.type === 'crack' && detection.severity === 'medium').length,
  };

  const strategies: Array<{
    id: ExplorationStrategy;
    label: string;
    description: string;
    icon: typeof Users;
  }> = [
    { id: 'search-rescue', label: 'Search and Rescue', description: 'Prioritize fast victim coverage', icon: Users },
    { id: 'full-scan', label: 'Full Building Scan', description: 'Map the entire structure', icon: Map },
    { id: 'structural', label: 'Structural Assessment', description: 'Focus on damage and crack zones', icon: Hammer },
    { id: 'quick-perimeter', label: 'Quick Perimeter', description: 'Cover the outside route first', icon: Zap },
  ];

  return (
    <div className="space-y-4 p-4">
      {onExplorationStrategyChange && (
        <div className="rounded-lg bg-slate-800 p-4">
          <div className="mb-3 flex items-center gap-2">
            <Target className="h-5 w-5 text-purple-400" />
            <h3 className="font-semibold text-white">Exploration Strategy</h3>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {strategies.map((strategy) => {
              const Icon = strategy.icon;
              const isSelected = state.explorationStrategy === strategy.id;

              return (
                <button
                  key={strategy.id}
                  onClick={() => onExplorationStrategyChange(strategy.id)}
                  className={`rounded-lg border-2 p-3 text-left transition-all ${
                    isSelected
                      ? 'border-purple-500 bg-purple-900/30'
                      : 'border-slate-700 bg-slate-900 hover:border-slate-600'
                  }`}
                >
                  <div className="mb-1 flex items-center gap-2">
                    <Icon className="h-4 w-4 text-purple-400" />
                    <span className="text-sm font-medium text-white">{strategy.label}</span>
                  </div>
                  <div className="text-xs text-gray-400">{strategy.description}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {state.isAutonomous && (
        <div className="rounded-lg border border-purple-600/50 bg-purple-900/30 p-4">
          <div className="mb-2 flex items-center gap-2">
            <Activity className="h-5 w-5 animate-pulse text-purple-400" />
            <span className="font-semibold text-purple-300">Autonomous mode active</span>
          </div>
          <div className="space-y-2">
            <div className="text-sm text-purple-200">{state.currentAction}</div>
            {state.explorationProgress > 0 && (
              <div>
                <div className="mb-1 flex items-center justify-between text-xs text-purple-300">
                  <span>Exploration Progress</span>
                  <span className="font-bold">{state.explorationProgress.toFixed(0)}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-700">
                  <div
                    className="h-2 rounded-full bg-purple-500 transition-all duration-500"
                    style={{ width: `${state.explorationProgress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {(criticalAlerts > 0 || state.lowBatteryWarning || state.isThrottling) && (
        <div className="rounded-lg border-2 border-red-600 bg-red-900/30 p-4">
          <div className="mb-2 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 animate-pulse text-red-400" />
            <span className="font-semibold text-red-400">Critical alerts</span>
          </div>
          <div className="space-y-1 text-sm">
            {criticalAlerts > 0 && (
              <div className="text-red-300">{criticalAlerts} critical detection(s) require immediate attention</div>
            )}
            {state.lowBatteryWarning && <div className="text-red-300">Low battery. Return to base is recommended.</div>}
            {state.isThrottling && <div className="text-red-300">CPU thermal throttling is reducing system performance.</div>}
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={onEmergencyStop}
          disabled={state.emergencyStop}
          className="rounded-lg bg-red-600 py-6 font-bold text-white transition-colors active:scale-95 hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-red-900 disabled:opacity-50"
        >
          <div className="mb-1 text-lg">Emergency Stop</div>
          {state.emergencyStop && <div className="text-xs">Activated</div>}
        </button>
        <button
          onClick={onReturnToHome}
          disabled={state.emergencyStop}
          className="rounded-lg bg-blue-600 py-6 font-bold text-white transition-colors active:scale-95 hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-900 disabled:opacity-50"
        >
          <div className="mb-1 text-lg">Return Home</div>
          <div className="text-xs opacity-80">Queue a safe return route</div>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-slate-800 p-4">
          <div className="mb-2 flex items-center gap-2">
            <Clock className="h-4 w-4 text-blue-400" />
            <span className="text-xs text-gray-400">Mission Time</span>
          </div>
          <div className="text-2xl font-bold text-white">
            {Math.floor(missionDuration / 60)}:{(missionDuration % 60).toString().padStart(2, '0')}
          </div>
        </div>

        <div className="rounded-lg bg-slate-800 p-4">
          <div className="mb-2 flex items-center gap-2">
            <MapPin className="h-4 w-4 text-purple-400" />
            <span className="text-xs text-gray-400">Area Mapped</span>
          </div>
          <div className="text-2xl font-bold text-white">{state.areaMapped.toFixed(1)} m2</div>
        </div>

        <div className="rounded-lg bg-slate-800 p-4">
          <div className="mb-2 flex items-center gap-2">
            <Navigation2 className="h-4 w-4 text-green-400" />
            <span className="text-xs text-gray-400">Distance</span>
          </div>
          <div className="text-2xl font-bold text-white">{state.distanceTraveled.toFixed(1)} m</div>
        </div>

        <div className="rounded-lg bg-slate-800 p-4">
          <div className="mb-2 flex items-center gap-2">
            <Activity className="h-4 w-4 text-cyan-400" />
            <span className="text-xs text-gray-400">Battery Est.</span>
          </div>
          <div className="text-2xl font-bold text-white">{state.power.estimatedRuntime} min</div>
        </div>
      </div>

      <div className="rounded-lg bg-slate-800 p-4">
        <h3 className="mb-3 font-semibold text-white">Detection Summary</h3>
        {state.detections.length === 0 ? (
          <div className="py-8 text-center">
            <div className="mb-2 text-sm text-gray-500">No detections yet</div>
            <div className="text-xs text-gray-600">Move the rover to start exploring</div>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-red-400" />
                  <span className="font-medium text-gray-300">Victims Located</span>
                </div>
                <span className="text-2xl font-bold text-red-400">{victimCount}</span>
              </div>
              {victimCount > 0 && (
                <div className="ml-7 flex gap-2 text-xs">
                  {victimsBySeverity.critical > 0 && <span className="rounded bg-red-600 px-2 py-1">Critical: {victimsBySeverity.critical}</span>}
                  {victimsBySeverity.high > 0 && <span className="rounded bg-orange-600 px-2 py-1">High: {victimsBySeverity.high}</span>}
                  {victimsBySeverity.medium > 0 && <span className="rounded bg-yellow-600 px-2 py-1">Medium: {victimsBySeverity.medium}</span>}
                </div>
              )}
            </div>

            <div className="h-px w-full bg-slate-700" />

            <div>
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-400" />
                  <span className="font-medium text-gray-300">Structural Cracks</span>
                </div>
                <span className="text-2xl font-bold text-amber-400">{crackCount}</span>
              </div>
              {crackCount > 0 && (
                <div className="ml-7 flex gap-2 text-xs">
                  {cracksBySeverity.critical > 0 && <span className="rounded bg-red-600 px-2 py-1">Critical: {cracksBySeverity.critical}</span>}
                  {cracksBySeverity.high > 0 && <span className="rounded bg-orange-600 px-2 py-1">High: {cracksBySeverity.high}</span>}
                  {cracksBySeverity.medium > 0 && <span className="rounded bg-yellow-600 px-2 py-1">Medium: {cracksBySeverity.medium}</span>}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="rounded-lg bg-slate-800 p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-semibold text-white">Recent Detections</h3>
          <span className="text-xs text-gray-400">{state.detections.length} total</span>
        </div>
        {state.detections.length === 0 ? (
          <div className="py-6 text-center text-sm text-gray-500">No detections recorded yet</div>
        ) : (
          <div className="max-h-48 space-y-2 overflow-y-auto">
            {state.detections.slice(0, 5).map((detection) => (
              <div
                key={detection.id}
                className={`rounded border-l-4 bg-slate-900 p-3 ${
                  detection.type === 'victim' ? 'border-l-red-500' : 'border-l-amber-500'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-white">
                      {detection.description || (detection.type === 'victim' ? 'Human detected' : 'Structural crack')}
                    </div>
                    <div className="mt-1 text-xs text-gray-400">
                      Position: ({detection.position.x.toFixed(0)}, {detection.position.y.toFixed(0)})
                    </div>
                    <div className="mt-1 flex gap-2">
                      <span className="text-xs text-gray-500">{detection.confidence.toFixed(0)}%</span>
                      {detection.severity && (
                        <span
                          className={`rounded px-1.5 py-0.5 text-xs text-white ${
                            detection.severity === 'critical'
                              ? 'bg-red-600'
                              : detection.severity === 'high'
                                ? 'bg-orange-600'
                                : 'bg-yellow-600'
                          }`}
                        >
                          {detection.severity.toUpperCase()}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="ml-2 flex-shrink-0 text-xs text-gray-500">
                    {Math.floor((Date.now() - detection.timestamp) / 1000)}s ago
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className={`rounded p-2 ${state.power.batteryPercent > 50 ? 'bg-green-900/30' : 'bg-red-900/30'}`}>
          <div className="text-gray-400">Battery</div>
          <div className="font-bold text-white">{state.power.batteryPercent.toFixed(0)}%</div>
        </div>
        <div className={`rounded p-2 ${state.cpuTemp < 70 ? 'bg-green-900/30' : 'bg-amber-900/30'}`}>
          <div className="text-gray-400">CPU Temp</div>
          <div className="font-bold text-white">{state.cpuTemp.toFixed(0)} C</div>
        </div>
        <div className={`rounded p-2 ${state.network.latency < 150 ? 'bg-green-900/30' : 'bg-amber-900/30'}`}>
          <div className="text-gray-400">Latency</div>
          <div className="font-bold text-white">{state.network.latency.toFixed(0)} ms</div>
        </div>
      </div>
    </div>
  );
}
