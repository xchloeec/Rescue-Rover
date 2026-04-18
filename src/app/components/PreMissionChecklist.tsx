import { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Rocket, XCircle } from 'lucide-react';
import { EnhancedRoverState } from '../hooks/useEnhancedRoverState';

interface Props {
  state: EnhancedRoverState;
  onDismiss: () => void;
  onDeploy: () => void;
}

interface AutoCheckItem {
  id: string;
  label: string;
  type: 'auto';
  status: 'pass' | 'fail' | 'warning';
  current: string;
  required: string;
  critical: boolean;
}

interface ManualCheckItem {
  id: string;
  label: string;
  type: 'manual';
  description: string;
  critical: boolean;
}

export function PreMissionChecklist({ state, onDismiss, onDeploy }: Props) {
  const [manualChecks, setManualChecks] = useState<Record<string, boolean>>({});
  const [autoChecklist, setAutoChecklist] = useState<AutoCheckItem[]>([]);

  const manualChecklistItems: ManualCheckItem[] = [
    {
      id: 'physical',
      label: 'Physical Inspection',
      type: 'manual',
      description: 'Rover body intact, no loose parts, and wheels functional',
      critical: true,
    },
    {
      id: 'camera-clean',
      label: 'Camera Lens Clean',
      type: 'manual',
      description: 'Orbbec camera lens is clean and unobstructed',
      critical: true,
    },
    {
      id: 'emergency-test',
      label: 'Emergency Stop Tested',
      type: 'manual',
      description: 'Emergency stop was pressed and released successfully',
      critical: true,
    },
    {
      id: 'mission-brief',
      label: 'Mission Briefing Complete',
      type: 'manual',
      description: 'Team reviewed mission objectives and safety protocols',
      critical: false,
    },
  ];

  useEffect(() => {
    const autoItems: AutoCheckItem[] = [
      {
        id: 'battery',
        label: 'Battery Level',
        type: 'auto',
        status: state.power.batteryPercent >= 80 ? 'pass' : state.power.batteryPercent >= 50 ? 'warning' : 'fail',
        current: `${state.power.batteryPercent.toFixed(0)}%`,
        required: '>= 80%',
        critical: true,
      },
      {
        id: 'latency',
        label: 'Network Latency',
        type: 'auto',
        status: state.network.latency < 150 ? 'pass' : state.network.latency < 200 ? 'warning' : 'fail',
        current: `${state.network.latency.toFixed(0)} ms`,
        required: '< 150 ms',
        critical: true,
      },
      {
        id: 'lidar',
        label: 'LiDAR Performance',
        type: 'auto',
        status: state.lidarPointsPerSec > 7000 ? 'pass' : 'warning',
        current: `${state.lidarPointsPerSec.toFixed(0)} pts/s`,
        required: '> 7000 pts/s',
        critical: true,
      },
      {
        id: 'camera-fps',
        label: 'Camera FPS',
        type: 'auto',
        status: state.ai.fps >= 10 ? 'pass' : 'fail',
        current: `${state.ai.fps.toFixed(1)} FPS`,
        required: '>= 10 FPS',
        critical: true,
      },
      {
        id: 'slam',
        label: 'SLAM Confidence',
        type: 'auto',
        status: state.slam.localizationConfidence > 80 ? 'pass' : 'warning',
        current: `${state.slam.localizationConfidence.toFixed(0)}%`,
        required: '> 80%',
        critical: false,
      },
      {
        id: 'temperature',
        label: 'CPU Temperature',
        type: 'auto',
        status: state.cpuTemp < 60 ? 'pass' : state.cpuTemp < 75 ? 'warning' : 'fail',
        current: `${state.cpuTemp.toFixed(0)} C`,
        required: '< 60 C',
        critical: false,
      },
      {
        id: 'signal',
        label: 'Signal Strength',
        type: 'auto',
        status: state.network.rssi > -60 ? 'pass' : state.network.rssi > -75 ? 'warning' : 'fail',
        current: `${state.network.rssi.toFixed(0)} dBm`,
        required: '> -60 dBm',
        critical: true,
      },
      {
        id: 'storage',
        label: 'Storage Available',
        type: 'auto',
        status: state.slam.mapSize < 50 ? 'pass' : 'warning',
        current: `${state.slam.mapSize.toFixed(1)} MB`,
        required: '< 50 MB',
        critical: false,
      },
    ];

    setAutoChecklist(autoItems);
  }, [state]);

  const allAutoCriticalPassed = autoChecklist.filter((item) => item.critical).every((item) => item.status !== 'fail');
  const allManualCriticalChecked = manualChecklistItems.filter((item) => item.critical).every((item) => manualChecks[item.id] === true);
  const canDeploy = allAutoCriticalPassed && allManualCriticalChecked;

  const autoPassedCount = autoChecklist.filter((item) => item.status === 'pass').length;
  const autoFailedCount = autoChecklist.filter((item) => item.status === 'fail').length;
  const autoWarningCount = autoChecklist.filter((item) => item.status === 'warning').length;
  const manualCheckedCount = Object.values(manualChecks).filter(Boolean).length;

  const toggleManualCheck = (id: string) => {
    setManualChecks((previous) => ({ ...previous, [id]: !previous[id] }));
  };

  const getStatusIcon = (status: AutoCheckItem['status']) => {
    switch (status) {
      case 'pass':
        return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case 'fail':
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <AlertTriangle className="h-4 w-4 text-amber-500" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-lg border border-slate-700 bg-slate-900">
        <div className="border-b border-slate-700 bg-gradient-to-r from-blue-900 to-purple-900 p-4">
          <h2 className="mb-1 text-xl font-bold text-white">Pre-Mission Checklist</h2>
          <p className="text-sm text-blue-200">Verify all systems before deployment</p>
        </div>

        <div className="grid grid-cols-4 gap-2 bg-slate-800 p-4 text-center text-xs">
          <div>
            <div className="text-xl font-bold text-green-400">{autoPassedCount}</div>
            <div className="text-gray-400">Passed</div>
          </div>
          <div>
            <div className="text-xl font-bold text-amber-400">{autoWarningCount}</div>
            <div className="text-gray-400">Warnings</div>
          </div>
          <div>
            <div className="text-xl font-bold text-red-400">{autoFailedCount}</div>
            <div className="text-gray-400">Failed</div>
          </div>
          <div>
            <div className="text-xl font-bold text-blue-400">
              {manualCheckedCount}/{manualChecklistItems.length}
            </div>
            <div className="text-gray-400">Manual</div>
          </div>
        </div>

        <div className="space-y-2 p-4">
          <h3 className="mb-2 text-sm font-semibold text-gray-300">Automated Checks</h3>
          {autoChecklist.map((item) => (
            <div
              key={item.id}
              className={`rounded-lg border-l-4 bg-slate-800 p-2.5 ${
                item.status === 'pass' ? 'border-l-green-500' : item.status === 'fail' ? 'border-l-red-500' : 'border-l-amber-500'
              }`}
            >
              <div className="flex items-start gap-2">
                {getStatusIcon(item.status)}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-white">{item.label}</span>
                    {item.critical && (
                      <span className="rounded border border-red-600/50 bg-red-600/20 px-1 py-0.5 text-xs text-red-400">
                        Critical
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-xs">
                    <span
                      className={`font-mono ${
                        item.status === 'pass' ? 'text-green-400' : item.status === 'fail' ? 'text-red-400' : 'text-amber-400'
                      }`}
                    >
                      {item.current}
                    </span>
                    <span className="text-gray-500">/</span>
                    <span className="font-mono text-gray-400">{item.required}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-2 px-4 pb-4">
          <h3 className="mb-2 text-sm font-semibold text-gray-300">Manual Verification</h3>
          {manualChecklistItems.map((item) => (
            <div
              key={item.id}
              className={`cursor-pointer rounded-lg border-l-4 bg-slate-800 p-2.5 transition-all ${
                manualChecks[item.id] ? 'border-l-green-500' : 'border-l-gray-600 hover:border-l-gray-500'
              }`}
              onClick={() => toggleManualCheck(item.id)}
            >
              <div className="flex items-start gap-2">
                <div
                  className={`mt-0.5 flex h-4 w-4 items-center justify-center rounded border-2 ${
                    manualChecks[item.id] ? 'border-green-500 bg-green-500' : 'border-gray-500'
                  }`}
                >
                  {manualChecks[item.id] && <CheckCircle2 className="h-3 w-3 text-white" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-white">{item.label}</span>
                    {item.critical && (
                      <span className="rounded border border-red-600/50 bg-red-600/20 px-1 py-0.5 text-xs text-red-400">
                        Critical
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-xs text-gray-400">{item.description}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {!canDeploy && (
          <div className="mx-4 mb-4 rounded-lg border border-red-600/50 bg-red-900/30 p-3">
            <div className="flex items-center gap-2 text-sm text-red-400">
              <XCircle className="h-4 w-4" />
              <span className="font-medium">
                {!allAutoCriticalPassed && 'Critical system checks failed. '}
                {!allManualCriticalChecked && 'Complete all critical manual checks.'}
              </span>
            </div>
          </div>
        )}

        <div className="space-y-2 border-t border-slate-700 p-4">
          {canDeploy ? (
            <button
              onClick={onDeploy}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-3 font-bold text-white transition-colors hover:bg-green-700"
            >
              <Rocket className="h-5 w-5" />
              Deploy Rover
            </button>
          ) : (
            <button
              disabled
              className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-red-900 px-4 py-3 font-bold text-white opacity-50"
            >
              <XCircle className="h-5 w-5" />
              Cannot Deploy
            </button>
          )}

          <button
            onClick={onDismiss}
            className="w-full rounded-lg bg-slate-700 px-4 py-2 font-medium text-white transition-colors hover:bg-slate-600"
          >
            {canDeploy ? 'Skip for Now' : 'Close'}
          </button>
        </div>

        <div className="px-4 pb-4 text-center text-xs text-gray-500">
          Auto checks monitor live sensor data. Manual checks require operator verification.
        </div>
      </div>
    </div>
  );
}
