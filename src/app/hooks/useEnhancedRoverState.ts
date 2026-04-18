import { useState, useEffect, useCallback, useRef } from 'react';

export interface Position {
  x: number;
  y: number;
  heading: number;
}

export interface IMUData {
  pitch: number;
  roll: number;
  yaw: number;
  accelX: number;
  accelY: number;
  accelZ: number;
  gyroX: number;
  gyroY: number;
  gyroZ: number;
}

export interface PowerData {
  voltage: number;
  current: number;
  power: number;
  batteryPercent: number;
  estimatedRuntime: number;
}

export interface NetworkData {
  latency: number;
  packetLoss: number;
  bandwidth: number;
  rssi: number;
  reconnectCount: number;
}

export interface SLAMMetrics {
  rmse: number;
  loopClosures: number;
  mapSize: number;
  localizationConfidence: number;
}

export interface AIMetrics {
  inferenceTime: number;
  fps: number;
  gpuUsage: number;
  detectionCount: number;
}

export interface Detection {
  id: string;
  type: 'crack' | 'victim';
  confidence: number;
  position: Position;
  timestamp: number;
  severity?: 'low' | 'medium' | 'high' | 'critical';
  imageUrl?: string;
  victimNumber?: number; // For victims: "Victim #1", "Victim #2", etc.
  description?: string; // E.g., "Adult male, conscious", "Crack 3cm wide"
}

export interface Waypoint {
  x: number;
  y: number;
  reached: boolean;
  type: 'exploration' | 'user_defined' | 'return_home';
}

export interface SystemLog {
  id: string;
  timestamp: number;
  level: 'info' | 'warning' | 'error' | 'critical';
  category: 'system' | 'slam' | 'ai' | 'network' | 'safety';
  message: string;
}

export interface SafeZone {
  x: number;
  y: number;
  radius: number;
  safety: 'safe' | 'caution' | 'danger';
}

export interface SimulationConfig {
  enabled: boolean;
  detectionRate: 'low' | 'medium' | 'high' | 'extreme';
  victimBias: number; // 0-1, higher = more victims vs cracks
  criticalBias: number; // 0-1, higher = more critical detections
}

export type ExplorationStrategy = 'search-rescue' | 'full-scan' | 'structural' | 'quick-perimeter';

export interface RoverPathPoint {
  x: number;
  y: number;
  timestamp: number;
}

export interface EnhancedRoverState {
  homePosition: Position;
  position: Position;
  velocity: { linear: number; angular: number };
  imu: IMUData;
  lidarPointsPerSec: number;
  power: PowerData;
  cpuTemp: number;
  cpuUsage: number;
  memoryUsage: number;
  isThrottling: boolean;
  network: NetworkData;
  isConnected: boolean;
  slam: SLAMMetrics;
  obstacles: Array<{ x: number; y: number }>;
  safeZones: SafeZone[];
  ai: AIMetrics;
  detections: Detection[];
  speed: number;
  isAutonomous: boolean;
  waypoints: Waypoint[];
  currentWaypoint: number;
  missionStartTime: number;
  distanceTraveled: number;
  areaMapped: number;
  emergencyStop: boolean;
  geofenceViolation: boolean;
  lowBatteryWarning: boolean;
  logs: SystemLog[];
  simulation: SimulationConfig;
  explorationStrategy: ExplorationStrategy;
  currentAction: string;
  explorationProgress: number;
  roverPath: RoverPathPoint[];
}

// Physics constants
const PIXELS_PER_METER = 20; // 400px canvas = 20m x 20m area
const FRAME_TIME_SEC = 0.05; // 50ms update interval
const LINEAR_SPEED_MULTIPLIER = 3; // Max speed m/s
const ANGULAR_SPEED_MULTIPLIER = 8; // Rotation speed multiplier (increased for responsiveness)
const MAX_DETECTIONS = 30; // Maximum detections to keep in memory
const WAYPOINT_REACH_THRESHOLD = 10; // pixels (0.5m)

// Generate exploration waypoints based on strategy
function generateExplorationWaypoints(
  strategy: ExplorationStrategy,
  home: Position
): Waypoint[] {
  const waypoints: Waypoint[] = [];

  if (strategy === 'search-rescue' || strategy === 'full-scan') {
    // Systematic room-by-room pattern (covers whole building)
    // North corridor
    waypoints.push({ x: home.x, y: home.y - 80, reached: false, type: 'exploration' });

    // Northeast room
    waypoints.push({ x: home.x + 80, y: home.y - 80, reached: false, type: 'exploration' });

    // East corridor
    waypoints.push({ x: home.x + 80, y: home.y, reached: false, type: 'exploration' });

    // Southeast room
    waypoints.push({ x: home.x + 80, y: home.y + 80, reached: false, type: 'exploration' });

    // South corridor
    waypoints.push({ x: home.x, y: home.y + 80, reached: false, type: 'exploration' });

    // Southwest room
    waypoints.push({ x: home.x - 80, y: home.y + 80, reached: false, type: 'exploration' });

    // West corridor
    waypoints.push({ x: home.x - 80, y: home.y, reached: false, type: 'exploration' });

    // Northwest room
    waypoints.push({ x: home.x - 80, y: home.y - 80, reached: false, type: 'exploration' });

    // Return to home
    waypoints.push({ x: home.x, y: home.y, reached: false, type: 'return_home' });

  } else if (strategy === 'quick-perimeter') {
    // Fast perimeter scan
    waypoints.push({ x: home.x + 100, y: home.y, reached: false, type: 'exploration' });
    waypoints.push({ x: home.x + 100, y: home.y + 100, reached: false, type: 'exploration' });
    waypoints.push({ x: home.x, y: home.y + 100, reached: false, type: 'exploration' });
    waypoints.push({ x: home.x - 100, y: home.y + 100, reached: false, type: 'exploration' });
    waypoints.push({ x: home.x - 100, y: home.y, reached: false, type: 'exploration' });
    waypoints.push({ x: home.x, y: home.y, reached: false, type: 'return_home' });

  } else if (strategy === 'structural') {
    // Focus on walls and structural elements
    waypoints.push({ x: home.x + 60, y: home.y - 60, reached: false, type: 'exploration' });
    waypoints.push({ x: home.x + 60, y: home.y + 60, reached: false, type: 'exploration' });
    waypoints.push({ x: home.x - 60, y: home.y + 60, reached: false, type: 'exploration' });
    waypoints.push({ x: home.x - 60, y: home.y - 60, reached: false, type: 'exploration' });
    waypoints.push({ x: home.x, y: home.y, reached: false, type: 'return_home' });
  }

  return waypoints;
}

export function useEnhancedRoverState() {
  const [state, setState] = useState<EnhancedRoverState>({
    homePosition: { x: 200, y: 200, heading: -90 }, // Building entrance
    position: { x: 200, y: 200, heading: -90 }, // -90° = North (up on screen)
    velocity: { linear: 0, angular: 0 },
    imu: {
      pitch: 0,
      roll: 0,
      yaw: 0,
      accelX: 0,
      accelY: 0,
      accelZ: 9.81,
      gyroX: 0,
      gyroY: 0,
      gyroZ: 0
    },
    lidarPointsPerSec: 8000,
    power: {
      voltage: 12.4,
      current: 0.8,
      power: 10,
      batteryPercent: 100,
      estimatedRuntime: 240
    },
    cpuTemp: 45,
    cpuUsage: 15,
    memoryUsage: 35,
    isThrottling: false,
    network: {
      latency: 85,
      packetLoss: 0.5,
      bandwidth: 2400,
      rssi: -45,
      reconnectCount: 0
    },
    isConnected: true,
    slam: {
      rmse: 0.08,
      loopClosures: 0,
      mapSize: 0.5,
      localizationConfidence: 95
    },
    obstacles: [],
    safeZones: [],
    ai: {
      inferenceTime: 75,
      fps: 13.2,
      gpuUsage: 0,
      detectionCount: 0
    },
    detections: [], // START WITH ZERO DETECTIONS!
    speed: 50,
    isAutonomous: false,
    waypoints: [],
    currentWaypoint: 0,
    missionStartTime: Date.now(),
    distanceTraveled: 0,
    areaMapped: 0,
    emergencyStop: false,
    geofenceViolation: false,
    lowBatteryWarning: false,
    logs: [],
    simulation: {
      enabled: false,
      detectionRate: 'medium',
      victimBias: 0.4, // 40% victims, 60% cracks by default
      criticalBias: 0.2 // 20% critical
    },
    explorationStrategy: 'search-rescue',
    currentAction: 'Ready to deploy',
    explorationProgress: 0,
    roverPath: []
  });

  const joystickActive = useRef(false);
  const joystickPosition = useRef({ x: 0, y: 0 });

  const addLog = useCallback((level: SystemLog['level'], category: SystemLog['category'], message: string) => {
    const log: SystemLog = {
      id: Date.now().toString() + Math.random(),
      timestamp: Date.now(),
      level,
      category,
      message
    };
    setState(prev => ({
      ...prev,
      logs: [log, ...prev.logs].slice(0, 100)
    }));
  }, []);

  // Initialize exploration system
  useEffect(() => {
    // Obstacles will be discovered progressively via LiDAR
    // Waypoints will be generated based on frontier detection
    // Start with empty map - building layout is unknown

    addLog('info', 'system', 'Rover system initialized - Ready for deployment');
    addLog('info', 'system', `Home position set at (${state.homePosition.x}, ${state.homePosition.y})`);
  }, [addLog, state.homePosition.x, state.homePosition.y]);

  // Joystick control - FIXED VERSION
  const updateJoystick = useCallback((x: number, y: number, active: boolean) => {
    joystickActive.current = active;
    joystickPosition.current = { x, y };

    if (!active) {
      // Stop immediately when joystick released
      setState(prev => ({
        ...prev,
        velocity: { linear: 0, angular: 0 }
      }));
    }
  }, []);

  // Manual movement via joystick - FIXED UPDATE LOOP
  useEffect(() => {
    if (state.isAutonomous || state.emergencyStop) {
      return;
    }

    const interval = setInterval(() => {
      if (!joystickActive.current) {
        return; // Don't move if joystick not active
      }

      const { x, y } = joystickPosition.current;
      const magnitude = Math.sqrt(x * x + y * y);

      if (magnitude < 0.1) {
        // Dead zone
        setState(prev => ({
          ...prev,
          velocity: { linear: 0, angular: 0 }
        }));
        return;
      }

      const speedFactor = state.speed / 100;

      // Y-axis controls forward/backward (inverted because screen Y goes down)
      const linear = -y * LINEAR_SPEED_MULTIPLIER * speedFactor; // m/s

      // X-axis controls left/right rotation (positive = clockwise)
      const angular = x * ANGULAR_SPEED_MULTIPLIER * speedFactor; // degrees/frame

      setState(prev => {
        // Calculate movement distance in pixels using physics scale
        const moveDistance = linear * PIXELS_PER_METER * FRAME_TIME_SEC;

        // Calculate new position using CURRENT heading (before rotation)
        const currentHeadingRad = prev.position.heading * Math.PI / 180;
        const newX = prev.position.x + Math.cos(currentHeadingRad) * moveDistance;
        const newY = prev.position.y + Math.sin(currentHeadingRad) * moveDistance;

        // THEN update heading based on rotation
        const newHeading = (prev.position.heading + angular + 360) % 360;

        const finalX = Math.max(10, Math.min(390, newX));
        const finalY = Math.max(10, Math.min(390, newY));

        // Record path if moved significantly (every 5 pixels to avoid too many points)
        const lastPath = prev.roverPath[prev.roverPath.length - 1];
        const shouldRecordPath = !lastPath ||
          Math.sqrt(Math.pow(finalX - lastPath.x, 2) + Math.pow(finalY - lastPath.y, 2)) > 5;

        return {
          ...prev,
          position: {
            x: finalX,
            y: finalY,
            heading: newHeading
          },
          velocity: { linear, angular },
          distanceTraveled: prev.distanceTraveled + Math.abs(linear) * FRAME_TIME_SEC,
          cpuUsage: 25 + magnitude * 15,
          imu: {
            ...prev.imu,
            gyroZ: angular * 10,
            pitch: Math.sin(Date.now() / 1000) * 2,
            roll: Math.cos(Date.now() / 800) * 1.5
          },
          roverPath: shouldRecordPath
            ? [...prev.roverPath, { x: finalX, y: finalY, timestamp: Date.now() }].slice(-100) // Keep last 100 points
            : prev.roverPath,
          currentAction: prev.isAutonomous ? prev.currentAction : 'Manual control'
        };
      });
    }, 50); // 20Hz update rate

    return () => clearInterval(interval);
  }, [state.isAutonomous, state.emergencyStop, state.speed]);

  // Autonomous navigation
  useEffect(() => {
    if (!state.isAutonomous || state.emergencyStop) return;

    const interval = setInterval(() => {
      setState(prev => {
        const currentWaypoint = prev.waypoints[prev.currentWaypoint];
        if (!currentWaypoint || currentWaypoint.reached) {
          const nextIdx = prev.waypoints.findIndex(w => !w.reached);
          if (nextIdx === -1) {
            addLog('info', 'system', 'All waypoints reached - mission complete');
            return { ...prev, isAutonomous: false };
          }
          return { ...prev, currentWaypoint: nextIdx };
        }

        const dx = currentWaypoint.x - prev.position.x;
        const dy = currentWaypoint.y - prev.position.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < WAYPOINT_REACH_THRESHOLD) {
          const newWaypoints = [...prev.waypoints];
          newWaypoints[prev.currentWaypoint].reached = true;
          addLog('info', 'slam', `Waypoint ${prev.currentWaypoint + 1} reached`);

          // Calculate exploration progress
          const reachedCount = newWaypoints.filter(w => w.reached).length;
          const totalWaypoints = newWaypoints.length;
          const progress = (reachedCount / totalWaypoints) * 100;

          return {
            ...prev,
            waypoints: newWaypoints,
            areaMapped: prev.areaMapped + 15,
            explorationProgress: progress,
            currentAction: `Waypoint ${prev.currentWaypoint + 1}/${totalWaypoints} reached - ${progress.toFixed(0)}% complete`
          };
        }

        // Calculate target heading
        const targetHeading = Math.atan2(dy, dx) * 180 / Math.PI;
        const headingDiff = ((targetHeading - prev.position.heading + 540) % 360) - 180;

        // Move using CURRENT heading (before rotation)
        const moveSpeed = 1.2; // m/s
        const moveDistance = moveSpeed * PIXELS_PER_METER * FRAME_TIME_SEC;
        const currentHeadingRad = prev.position.heading * Math.PI / 180;
        const newX = prev.position.x + Math.cos(currentHeadingRad) * moveDistance;
        const newY = prev.position.y + Math.sin(currentHeadingRad) * moveDistance;

        // THEN update heading toward target
        const newHeading = prev.position.heading + Math.sign(headingDiff) * Math.min(3, Math.abs(headingDiff));

        const waypointType = currentWaypoint.type === 'return_home' ? 'Returning to HOME' : 'Exploring';
        const totalWaypoints = prev.waypoints.length;
        const distanceMeters = distance / PIXELS_PER_METER;

        return {
          ...prev,
          position: {
            x: Math.max(10, Math.min(390, newX)),
            y: Math.max(10, Math.min(390, newY)),
            heading: newHeading
          },
          velocity: { linear: moveSpeed, angular: Math.sign(headingDiff) * 3 },
          distanceTraveled: prev.distanceTraveled + moveSpeed * FRAME_TIME_SEC,
          cpuUsage: 55 + Math.random() * 15,
          areaMapped: prev.areaMapped + 0.2,
          currentAction: `${waypointType} - Waypoint ${prev.currentWaypoint + 1}/${totalWaypoints} (${distanceMeters.toFixed(1)}m away)`
        };
      });
    }, 50);

    return () => clearInterval(interval);
  }, [state.isAutonomous, state.emergencyStop, addLog]);

  // AI Detections - ONLY DURING EXPLORATION OR IN SIMULATION MODE
  useEffect(() => {
    // In simulation mode, detections happen regardless of movement
    // In normal mode, only detect when moving
    const isMoving = state.velocity.linear !== 0 || state.velocity.angular !== 0;
    const shouldDetect = state.simulation.enabled || isMoving;

    if (!shouldDetect || state.emergencyStop) {
      return; // No detections when stationary (unless simulation mode)
    }

    // Detection rate based on simulation config or normal mode
    const getDetectionInterval = () => {
      if (!state.simulation.enabled) return 6000; // Normal: 6 seconds

      switch (state.simulation.detectionRate) {
        case 'low': return 8000;
        case 'medium': return 3000;
        case 'high': return 1500;
        case 'extreme': return 500;
        default: return 6000;
      }
    };

    const getDetectionChance = () => {
      if (!state.simulation.enabled) return 0.15; // 15% chance normally

      switch (state.simulation.detectionRate) {
        case 'low': return 0.2;
        case 'medium': return 0.5;
        case 'high': return 0.8;
        case 'extreme': return 1.0; // Guaranteed detection
        default: return 0.15;
      }
    };

    const interval = setInterval(() => {
      // Random chance to detect something while exploring
      if (Math.random() < getDetectionChance()) {
        const isVictim = Math.random() < (state.simulation.enabled ? state.simulation.victimBias : 0.4);
        const isCritical = Math.random() < (state.simulation.enabled ? state.simulation.criticalBias : 0.2);

        setState(prev => {
          // Count existing victims to assign number
          const victimCount = prev.detections.filter(d => d.type === 'victim').length;
          const crackCount = prev.detections.filter(d => d.type === 'crack').length;

          const detection: Detection = {
            id: Date.now().toString() + Math.random(),
            type: isVictim ? 'victim' : 'crack',
            confidence: 82 + Math.random() * 15,
            position: { ...prev.position },
            timestamp: Date.now(),
            severity: isCritical ? 'critical' : Math.random() > 0.5 ? 'high' : 'medium',
            victimNumber: isVictim ? victimCount + 1 : undefined,
            description: isVictim
              ? `Victim #${victimCount + 1}`
              : `Crack #${crackCount + 1} - ${isCritical ? 'Structural damage' : 'Surface crack'}`
          };

          const label = isVictim
            ? `👤 Victim #${victimCount + 1}`
            : `⚠️ Crack #${crackCount + 1}`;

          addLog(
            detection.severity === 'critical' ? 'critical' : 'warning',
            'ai',
            `${label} detected at (${detection.position.x.toFixed(0)}, ${detection.position.y.toFixed(0)}) - ${detection.confidence.toFixed(0)}% confidence`
          );

          // Discover safe zones near crack detections
          const newSafeZones = [...prev.safeZones];
          if (!isVictim) {
            const zoneExists = prev.safeZones.some(
              z => Math.abs(z.x - detection.position.x) < 50 && Math.abs(z.y - detection.position.y) < 50
            );

            if (!zoneExists && prev.safeZones.length < 10) {
              newSafeZones.push({
                x: detection.position.x,
                y: detection.position.y,
                radius: 30,
                safety: detection.severity === 'critical' ? 'danger' : 'caution'
              });
            }
          }

          return {
            ...prev,
            detections: [detection, ...prev.detections].slice(0, MAX_DETECTIONS),
            ai: { ...prev.ai, detectionCount: prev.ai.detectionCount + 1 },
            safeZones: newSafeZones
          };
        });
      }
    }, getDetectionInterval());

    return () => clearInterval(interval);
  }, [state.velocity, state.emergencyStop, state.simulation, addLog]);

  // Telemetry updates
  useEffect(() => {
    const interval = setInterval(() => {
      setState(prev => {
        const isMoving = prev.velocity.linear !== 0 || prev.velocity.angular !== 0;
        const newBattery = Math.max(0, prev.power.batteryPercent - (isMoving ? 0.02 : 0.005));
        const newCpuTemp = prev.isAutonomous ? 65 + Math.random() * 10 : 45 + Math.random() * 8;
        const isThrottling = newCpuTemp > 80;

        if (isThrottling && !prev.isThrottling) {
          addLog('warning', 'system', 'CPU thermal throttling detected');
        }

        if (newBattery < 20 && !prev.lowBatteryWarning) {
          addLog('warning', 'safety', 'Low battery warning - return to base recommended');
        }

        return {
          ...prev,
          power: {
            ...prev.power,
            batteryPercent: newBattery,
            current: isMoving ? 3.5 + Math.random() * 1.5 : 0.8 + Math.random() * 0.3,
            voltage: 11.5 + newBattery * 0.009,
            power: (11.5 + newBattery * 0.009) * (isMoving ? 3.5 : 0.8),
            estimatedRuntime: Math.floor((newBattery / 100) * (isMoving ? 90 : 240))
          },
          cpuTemp: newCpuTemp,
          memoryUsage: 35 + Math.random() * 10,
          isThrottling,
          lowBatteryWarning: newBattery < 20,
          network: {
            ...prev.network,
            latency: 80 + Math.random() * 40,
            packetLoss: Math.random() * 3,
            bandwidth: 2000 + Math.random() * 800,
            rssi: -45 - Math.random() * 10
          },
          slam: {
            ...prev.slam,
            rmse: 0.06 + Math.random() * 0.04,
            localizationConfidence: 90 + Math.random() * 8,
            mapSize: 0.5 + (prev.areaMapped / 100)
          },
          ai: {
            ...prev.ai,
            inferenceTime: 70 + Math.random() * 20,
            fps: 11 + Math.random() * 3
          },
          lidarPointsPerSec: 7500 + Math.random() * 1000
        };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [addLog]);

  // SLAM loop closures
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.9 && state.distanceTraveled > 10) {
        setState(prev => ({
          ...prev,
          slam: {
            ...prev.slam,
            loopClosures: prev.slam.loopClosures + 1
          }
        }));
        addLog('info', 'slam', 'Loop closure detected - map optimized');
      }
    }, 15000);

    return () => clearInterval(interval);
  }, [state.distanceTraveled, addLog]);

  const setSpeed = useCallback((speed: number) => {
    setState(prev => ({ ...prev, speed }));
  }, []);

  const toggleMode = useCallback(() => {
    setState(prev => {
      const newMode = !prev.isAutonomous;

      // Generate exploration waypoints when entering autonomous mode
      let waypoints = prev.waypoints;
      let currentAction = prev.currentAction;

      if (newMode && prev.waypoints.length === 0) {
        // Generate systematic exploration pattern based on strategy
        waypoints = generateExplorationWaypoints(prev.explorationStrategy, prev.homePosition);
        currentAction = 'Starting autonomous exploration...';
        addLog('info', 'system', `Generated ${waypoints.length} exploration waypoints`);
      }

      addLog('info', 'system', `Switched to ${newMode ? 'autonomous' : 'manual'} mode`);

      return {
        ...prev,
        isAutonomous: newMode,
        velocity: { linear: 0, angular: 0 }, // Stop when switching modes
        waypoints,
        currentWaypoint: 0,
        currentAction
      };
    });
  }, [addLog]);

  const emergencyStop = useCallback(() => {
    setState(prev => {
      addLog('critical', 'safety', 'EMERGENCY STOP ACTIVATED');
      return {
        ...prev,
        emergencyStop: true,
        isAutonomous: false,
        velocity: { linear: 0, angular: 0 }
      };
    });
  }, [addLog]);

  const releaseEmergencyStop = useCallback(() => {
    setState(prev => {
      addLog('info', 'safety', 'Emergency stop released');
      return { ...prev, emergencyStop: false };
    });
  }, [addLog]);

  const returnToHome = useCallback(() => {
    setState(prev => {
      const homeWaypoint: Waypoint = {
        x: prev.homePosition.x,
        y: prev.homePosition.y,
        reached: false,
        type: 'return_home'
      };
      addLog('info', 'system', 'Returning to home position');
      return {
        ...prev,
        waypoints: [...prev.waypoints, homeWaypoint],
        isAutonomous: true,
        velocity: { linear: 0, angular: 0 }
      };
    });
  }, [addLog]);

  const setSimulationMode = useCallback((enabled: boolean) => {
    setState(prev => ({ ...prev, simulation: { ...prev.simulation, enabled } }));
    addLog('info', 'system', `Simulation mode ${enabled ? 'ENABLED' : 'DISABLED'}`);
  }, [addLog]);

  const setSimulationConfig = useCallback((config: Partial<SimulationConfig>) => {
    setState(prev => ({
      ...prev,
      simulation: { ...prev.simulation, ...config }
    }));
  }, []);

  const triggerTestDetection = useCallback((type: 'victim' | 'crack', severity: 'medium' | 'high' | 'critical') => {
    setState(prev => {
      const victimCount = prev.detections.filter(d => d.type === 'victim').length;
      const crackCount = prev.detections.filter(d => d.type === 'crack').length;

      const detection: Detection = {
        id: Date.now().toString() + Math.random(),
        type,
        confidence: 85 + Math.random() * 12,
        position: { ...prev.position },
        timestamp: Date.now(),
        severity,
        victimNumber: type === 'victim' ? victimCount + 1 : undefined,
        description: type === 'victim'
          ? `Victim #${victimCount + 1}`
          : `Crack #${crackCount + 1} - ${severity === 'critical' ? 'Structural damage' : 'Surface crack'}`
      };

      const label = type === 'victim'
        ? `👤 Victim #${victimCount + 1}`
        : `⚠️ Crack #${crackCount + 1}`;

      addLog(
        severity === 'critical' ? 'critical' : 'warning',
        'ai',
        `[TEST] ${label} detected - ${severity.toUpperCase()}`
      );

      const newSafeZones = [...prev.safeZones];
      if (type === 'crack') {
        newSafeZones.push({
          x: detection.position.x,
          y: detection.position.y,
          radius: 30,
          safety: severity === 'critical' ? 'danger' : 'caution'
        });
      }

      return {
        ...prev,
        detections: [detection, ...prev.detections].slice(0, MAX_DETECTIONS),
        ai: { ...prev.ai, detectionCount: prev.ai.detectionCount + 1 },
        safeZones: newSafeZones.slice(0, 10)
      };
    });
  }, [addLog]);

  const clearAllDetections = useCallback(() => {
    setState(prev => ({
      ...prev,
      detections: [],
      safeZones: [],
      ai: { ...prev.ai, detectionCount: 0 }
    }));
    addLog('info', 'system', 'All detections cleared');
  }, [addLog]);

  const rechargeBattery = useCallback(() => {
    setState(prev => ({
      ...prev,
      power: {
        ...prev.power,
        batteryPercent: 100,
        estimatedRuntime: 240
      },
      lowBatteryWarning: false
    }));
    addLog('info', 'system', 'Battery recharged to 100%');
  }, [addLog]);

  const setExplorationStrategy = useCallback((strategy: ExplorationStrategy) => {
    const strategyNames = {
      'search-rescue': 'Search & Rescue Priority',
      'full-scan': 'Full Building Scan',
      'structural': 'Structural Assessment',
      'quick-perimeter': 'Quick Perimeter Only'
    };

    setState(prev => ({ ...prev, explorationStrategy: strategy }));
    addLog('info', 'system', `Exploration strategy: ${strategyNames[strategy]}`);
  }, [addLog]);

  return {
    state,
    updateJoystick,
    setSpeed,
    toggleMode,
    emergencyStop,
    releaseEmergencyStop,
    returnToHome,
    addLog,
    setSimulationMode,
    setSimulationConfig,
    triggerTestDetection,
    clearAllDetections,
    rechargeBattery,
    setExplorationStrategy
  };
}
