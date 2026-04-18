import { useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Eye,
  FileText,
  Navigation,
  Radio,
  Settings,
  Target,
} from 'lucide-react';
import { PreMissionChecklist } from './components/PreMissionChecklist';
import { AIVisionDashboard } from './components/dashboards/AIVisionDashboard';
import { DiagnosticsDashboard } from './components/dashboards/DiagnosticsDashboard';
import { LogsDashboard } from './components/dashboards/LogsDashboard';
import { MissionDashboard } from './components/dashboards/MissionDashboard';
import { NavigationDashboard } from './components/dashboards/NavigationDashboard';
import { SettingsDashboard } from './components/dashboards/SettingsDashboard';
import { useEnhancedRoverState } from './hooks/useEnhancedRoverState';

type Tab = 'mission' | 'navigation' | 'ai-vision' | 'diagnostics' | 'settings' | 'logs';

export default function App() {
  const {
    state,
    updateJoystick,
    setSpeed,
    toggleMode,
    emergencyStop,
    releaseEmergencyStop,
    returnToHome,
    setSimulationMode,
    setSimulationConfig,
    triggerTestDetection,
    clearAllDetections,
    rechargeBattery,
    setExplorationStrategy,
  } = useEnhancedRoverState();

  const [activeTab, setActiveTab] = useState<Tab>('mission');
  const [showChecklist, setShowChecklist] = useState(false);
  const [missionDeployed, setMissionDeployed] = useState(false);
  const [highlightedDetectionId, setHighlightedDetectionId] = useState<string | null>(null);

  const tabs = [
    { id: 'mission' as Tab, label: 'Mission', icon: Target },
    { id: 'navigation' as Tab, label: 'Navigate', icon: Navigation },
    { id: 'ai-vision' as Tab, label: 'AI / Camera', icon: Eye },
    { id: 'diagnostics' as Tab, label: 'Diagnostics', icon: BarChart3 },
    { id: 'settings' as Tab, label: 'Settings', icon: Settings },
    { id: 'logs' as Tab, label: 'Logs', icon: FileText },
  ];

  const handleDeployMission = () => {
    setShowChecklist(false);
    setMissionDeployed(true);
  };

  const handleNavigateToDetection = (detectionId: string) => {
    setHighlightedDetectionId(detectionId);
    setActiveTab('navigation');

    window.setTimeout(() => {
      setHighlightedDetectionId(null);
    }, 5000);
  };

  const criticalAlerts = state.detections.filter((detection) => detection.severity === 'critical').length;
  const hasWarnings = state.lowBatteryWarning || state.isThrottling || criticalAlerts > 0;

  return (
    <div className="h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white">
      <div className="mx-auto flex h-full min-h-0 max-w-md flex-col">
        <header className="sticky top-0 z-20 border-b border-slate-700 bg-slate-900/95 px-4 py-3 backdrop-blur">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className={`rounded-lg p-2 transition-colors ${
                  state.emergencyStop ? 'animate-pulse bg-red-600' : 'bg-blue-600'
                }`}
              >
                <Radio className="h-5 w-5" />
              </div>
              <div>
                <h1 className="font-bold">Rescue Rover Control</h1>
                <p className="text-xs text-gray-400">
                  {state.emergencyStop
                    ? 'Emergency stop active'
                    : state.simulation.enabled
                      ? 'Simulation mode active'
                      : 'Digital twin system'}
                </p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <div
                className={`flex items-center gap-1.5 rounded border px-2 py-1 ${
                  state.isConnected
                    ? 'border-green-600/50 bg-green-600/20'
                    : 'border-red-600/50 bg-red-600/20'
                }`}
              >
                <div
                  className={`h-2 w-2 rounded-full ${
                    state.isConnected ? 'animate-pulse bg-green-500' : 'bg-red-500'
                  }`}
                />
                <span className={`text-xs ${state.isConnected ? 'text-green-400' : 'text-red-400'}`}>
                  {state.isConnected ? 'Connected' : 'Disconnected'}
                </span>
              </div>
              {hasWarnings && (
                <div className="flex items-center gap-1 rounded border border-amber-600/50 bg-amber-600/20 px-2 py-0.5">
                  <AlertTriangle className="h-3 w-3 text-amber-400" />
                  <span className="text-xs text-amber-400">
                    {criticalAlerts > 0 ? `${criticalAlerts} critical` : 'Warning'}
                  </span>
                </div>
              )}
            </div>
          </div>

          {state.emergencyStop && (
            <div className="mb-3 rounded-lg border-2 border-red-600 bg-red-900/50 p-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 animate-pulse text-red-400" />
                  <span className="text-sm font-bold text-red-400">Emergency stop active</span>
                </div>
                <button
                  onClick={releaseEmergencyStop}
                  className="rounded bg-red-600 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-red-700"
                >
                  Release
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-3 gap-1 rounded-lg bg-slate-800 p-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-md px-2 py-2 transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'text-gray-400 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  <Icon className="mx-auto mb-1 h-4 w-4" />
                  <div className="text-xs font-medium">{tab.label}</div>
                </button>
              );
            })}
          </div>
        </header>

        <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y">
          {activeTab === 'mission' && (
            <div>
              {!missionDeployed && (
                <div className="p-4">
                  <button
                    onClick={() => setShowChecklist(true)}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 font-medium text-white transition-colors hover:bg-blue-700"
                  >
                    Run Pre-Mission Checklist
                  </button>
                </div>
              )}
              <MissionDashboard
                state={state}
                onEmergencyStop={emergencyStop}
                onReturnToHome={returnToHome}
                onExplorationStrategyChange={setExplorationStrategy}
              />
            </div>
          )}

          {activeTab === 'navigation' && (
            <NavigationDashboard
              state={state}
              onJoystickUpdate={updateJoystick}
              onSpeedChange={setSpeed}
              onToggleMode={toggleMode}
              highlightedDetectionId={highlightedDetectionId}
            />
          )}

          {activeTab === 'ai-vision' && (
            <AIVisionDashboard state={state} onNavigateToDetection={handleNavigateToDetection} />
          )}

          {activeTab === 'diagnostics' && <DiagnosticsDashboard state={state} />}

          {activeTab === 'settings' && (
            <SettingsDashboard
              state={state}
              onSimulationToggle={setSimulationMode}
              onSimulationConfigChange={setSimulationConfig}
              onTriggerDetection={triggerTestDetection}
              onClearDetections={clearAllDetections}
              onRechargeBattery={rechargeBattery}
            />
          )}

          {activeTab === 'logs' && <LogsDashboard state={state} />}
        </main>

        <div className="border-t border-slate-700 bg-slate-900/95 px-4 py-2 backdrop-blur">
          <div className="grid grid-cols-4 gap-2 text-xs">
            <div className="text-center">
              <div className="text-gray-500">Battery</div>
              <div
                className={`font-bold ${
                  state.power.batteryPercent > 50
                    ? 'text-green-400'
                    : state.power.batteryPercent > 20
                      ? 'text-amber-400'
                      : 'text-red-400'
                }`}
              >
                {state.power.batteryPercent.toFixed(0)}%
              </div>
            </div>
            <div className="text-center">
              <div className="text-gray-500">CPU</div>
              <div
                className={`font-bold ${
                  state.cpuTemp < 70 ? 'text-green-400' : state.cpuTemp < 80 ? 'text-amber-400' : 'text-red-400'
                }`}
              >
                {state.cpuTemp.toFixed(0)} C
              </div>
            </div>
            <div className="text-center">
              <div className="text-gray-500">Signal</div>
              <div className="font-bold text-green-400">{state.network.rssi.toFixed(0)} dBm</div>
            </div>
            <div className="text-center">
              <div className="text-gray-500">Mode</div>
              <div className="font-bold text-blue-400">{state.isAutonomous ? 'Auto' : 'Manual'}</div>
            </div>
          </div>
        </div>
      </div>

      {showChecklist && !missionDeployed && (
        <PreMissionChecklist state={state} onDismiss={() => setShowChecklist(false)} onDeploy={handleDeployMission} />
      )}
    </div>
  );
}
