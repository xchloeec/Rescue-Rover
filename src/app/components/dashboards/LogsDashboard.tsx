import { useState } from 'react';
import { AlertCircle, AlertTriangle, Filter, Info, XCircle } from 'lucide-react';
import { EnhancedRoverState } from '../../hooks/useEnhancedRoverState';

interface Props {
  state: EnhancedRoverState;
}

export function LogsDashboard({ state }: Props) {
  const [filterLevel, setFilterLevel] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const filteredLogs = state.logs.filter((log) => {
    if (filterLevel !== 'all' && log.level !== filterLevel) {
      return false;
    }
    if (filterCategory !== 'all' && log.category !== filterCategory) {
      return false;
    }
    return true;
  });

  const getIcon = (level: string) => {
    switch (level) {
      case 'critical':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'error':
        return <AlertCircle className="h-4 w-4 text-red-400" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-amber-400" />;
      default:
        return <Info className="h-4 w-4 text-blue-400" />;
    }
  };

  const getBgColor = (level: string) => {
    switch (level) {
      case 'critical':
        return 'bg-red-900/30 border-red-600/50';
      case 'error':
        return 'bg-red-900/20 border-red-600/30';
      case 'warning':
        return 'bg-amber-900/20 border-amber-600/30';
      default:
        return 'bg-slate-800 border-slate-700';
    }
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { hour12: false });
  };

  const levelCounts = {
    critical: state.logs.filter((log) => log.level === 'critical').length,
    error: state.logs.filter((log) => log.level === 'error').length,
    warning: state.logs.filter((log) => log.level === 'warning').length,
    info: state.logs.filter((log) => log.level === 'info').length,
  };

  return (
    <div className="space-y-4 p-4">
      <div className="grid grid-cols-4 gap-2">
        <div className="rounded border border-red-600/50 bg-red-900/30 p-3">
          <div className="mb-1 text-xs text-red-400">Critical</div>
          <div className="text-xl font-bold text-red-300">{levelCounts.critical}</div>
        </div>
        <div className="rounded border border-red-600/30 bg-red-900/20 p-3">
          <div className="mb-1 text-xs text-red-400">Errors</div>
          <div className="text-xl font-bold text-red-300">{levelCounts.error}</div>
        </div>
        <div className="rounded border border-amber-600/30 bg-amber-900/20 p-3">
          <div className="mb-1 text-xs text-amber-400">Warnings</div>
          <div className="text-xl font-bold text-amber-300">{levelCounts.warning}</div>
        </div>
        <div className="rounded border border-blue-600/30 bg-blue-900/20 p-3">
          <div className="mb-1 text-xs text-blue-400">Info</div>
          <div className="text-xl font-bold text-blue-300">{levelCounts.info}</div>
        </div>
      </div>

      <div className="rounded-lg bg-slate-800 p-4">
        <div className="mb-3 flex items-center gap-2">
          <Filter className="h-4 w-4 text-gray-400" />
          <span className="text-sm font-semibold text-gray-300">Filters</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs text-gray-400">Level</label>
            <select
              value={filterLevel}
              onChange={(event) => setFilterLevel(event.target.value)}
              className="w-full rounded border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-blue-500"
            >
              <option value="all">All Levels</option>
              <option value="critical">Critical</option>
              <option value="error">Error</option>
              <option value="warning">Warning</option>
              <option value="info">Info</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs text-gray-400">Category</label>
            <select
              value={filterCategory}
              onChange={(event) => setFilterCategory(event.target.value)}
              className="w-full rounded border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-blue-500"
            >
              <option value="all">All Categories</option>
              <option value="system">System</option>
              <option value="slam">SLAM</option>
              <option value="ai">AI</option>
              <option value="network">Network</option>
              <option value="safety">Safety</option>
            </select>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-slate-800 p-4">
        <h3 className="mb-3 font-semibold text-white">Event Log ({filteredLogs.length} entries)</h3>

        <div className="max-h-96 space-y-2 overflow-y-auto">
          {filteredLogs.length === 0 ? (
            <div className="py-8 text-center text-sm text-gray-500">No log entries match the selected filters</div>
          ) : (
            filteredLogs.map((log) => (
              <div key={log.id} className={`rounded-lg border p-3 ${getBgColor(log.level)}`}>
                <div className="flex items-start gap-2">
                  <div className="mt-0.5">{getIcon(log.level)}</div>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-center gap-2">
                      <span
                        className={`text-xs font-semibold uppercase ${
                          log.level === 'critical'
                            ? 'text-red-400'
                            : log.level === 'error'
                              ? 'text-red-400'
                              : log.level === 'warning'
                                ? 'text-amber-400'
                                : 'text-blue-400'
                        }`}
                      >
                        {log.level}
                      </span>
                      <span className="text-xs text-gray-500">|</span>
                      <span className="text-xs uppercase text-gray-400">{log.category}</span>
                      <span className="ml-auto text-xs text-gray-500">{formatTime(log.timestamp)}</span>
                    </div>
                    <div className="text-sm text-white">{log.message}</div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="rounded-lg bg-slate-800 p-4">
        <h3 className="mb-3 font-semibold text-white">Data Export</h3>
        <div className="space-y-2">
          <button className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700">
            Export Mission Log (JSON)
          </button>
          <button className="w-full rounded-lg bg-purple-600 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-purple-700">
            Export Telemetry Data (CSV)
          </button>
          <button className="w-full rounded-lg bg-green-600 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-green-700">
            Export SLAM Map Data
          </button>
        </div>
      </div>

      <div className="rounded-lg bg-slate-800 p-4">
        <h3 className="mb-3 font-semibold text-white">Mission Information</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">Start Time:</span>
            <span className="font-mono text-white">{new Date(state.missionStartTime).toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Total Log Entries:</span>
            <span className="text-white">{state.logs.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">System Version:</span>
            <span className="text-white">v1.0.0-beta</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">ROS2 Distribution:</span>
            <span className="text-white">Humble</span>
          </div>
        </div>
      </div>
    </div>
  );
}
