import { useState, useEffect, useCallback } from 'react';

export interface Position {
  x: number;
  y: number;
  heading: number; // degrees
}

export interface Obstacle {
  x: number;
  y: number;
}

export interface Detection {
  id: string;
  type: 'crack' | 'victim';
  confidence: number;
  position: Position;
  timestamp: number;
  severity?: 'low' | 'medium' | 'high';
}

export interface Waypoint {
  x: number;
  y: number;
  reached: boolean;
}

export interface RoverState {
  position: Position;
  battery: number;
  cpuTemp: number;
  cpuUsage: number;
  signalStrength: number;
  fps: number;
  speed: number;
  isAutonomous: boolean;
  obstacles: Obstacle[];
  detections: Detection[];
  waypoints: Waypoint[];
  currentWaypoint: number;
  distanceTraveled: number;
  areaMapped: number;
}

export function useRoverState() {
  const [state, setState] = useState<RoverState>({
    position: { x: 200, y: 200, heading: 0 },
    battery: 100,
    cpuTemp: 45,
    cpuUsage: 25,
    signalStrength: 85,
    fps: 12,
    speed: 50,
    isAutonomous: false,
    obstacles: [],
    detections: [],
    waypoints: [],
    currentWaypoint: 0,
    distanceTraveled: 0,
    areaMapped: 0
  });

  // Initialize obstacles and exploration waypoints
  useEffect(() => {
    const initialObstacles: Obstacle[] = [];
    for (let i = 0; i < 40; i++) {
      initialObstacles.push({
        x: Math.random() * 400,
        y: Math.random() * 400
      });
    }

    // Frontier-based exploration waypoints
    const initialWaypoints: Waypoint[] = [
      { x: 300, y: 200, reached: false },
      { x: 300, y: 300, reached: false },
      { x: 200, y: 300, reached: false },
      { x: 100, y: 300, reached: false },
      { x: 100, y: 100, reached: false },
      { x: 300, y: 100, reached: false }
    ];

    setState(prev => ({
      ...prev,
      obstacles: initialObstacles,
      waypoints: initialWaypoints
    }));
  }, []);

  // Manual control
  const move = useCallback((direction: 'forward' | 'backward' | 'left' | 'right' | 'stop') => {
    if (state.isAutonomous) return;

    setState(prev => {
      const speedFactor = prev.speed / 100;
      const moveDistance = 2 * speedFactor;
      const rotateAngle = 5;

      let newPos = { ...prev.position };
      let newDistance = prev.distanceTraveled;

      switch (direction) {
        case 'forward':
          newPos.x += Math.cos(prev.position.heading * Math.PI / 180) * moveDistance;
          newPos.y += Math.sin(prev.position.heading * Math.PI / 180) * moveDistance;
          newDistance += moveDistance;
          break;
        case 'backward':
          newPos.x -= Math.cos(prev.position.heading * Math.PI / 180) * moveDistance;
          newPos.y -= Math.sin(prev.position.heading * Math.PI / 180) * moveDistance;
          newDistance += moveDistance;
          break;
        case 'left':
          newPos.heading = (prev.position.heading - rotateAngle + 360) % 360;
          break;
        case 'right':
          newPos.heading = (prev.position.heading + rotateAngle) % 360;
          break;
        case 'stop':
          return prev;
      }

      // Keep within bounds
      newPos.x = Math.max(10, Math.min(390, newPos.x));
      newPos.y = Math.max(10, Math.min(390, newPos.y));

      return {
        ...prev,
        position: newPos,
        distanceTraveled: newDistance,
        cpuUsage: 35 + Math.random() * 10 // Increased usage during movement
      };
    });
  }, [state.isAutonomous, state.speed]);

  // Autonomous navigation
  useEffect(() => {
    if (!state.isAutonomous) return;

    const interval = setInterval(() => {
      setState(prev => {
        const currentWaypoint = prev.waypoints[prev.currentWaypoint];
        if (!currentWaypoint || currentWaypoint.reached) {
          // Find next unvisited waypoint
          const nextIdx = prev.waypoints.findIndex(w => !w.reached);
          if (nextIdx === -1) {
            return { ...prev, isAutonomous: false }; // Mission complete
          }
          return { ...prev, currentWaypoint: nextIdx };
        }

        // Calculate direction to waypoint
        const dx = currentWaypoint.x - prev.position.x;
        const dy = currentWaypoint.y - prev.position.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // Check if reached waypoint
        if (distance < 5) {
          const newWaypoints = [...prev.waypoints];
          newWaypoints[prev.currentWaypoint].reached = true;
          return {
            ...prev,
            waypoints: newWaypoints,
            areaMapped: prev.areaMapped + 12
          };
        }

        // Move towards waypoint
        const targetHeading = Math.atan2(dy, dx) * 180 / Math.PI;
        const headingDiff = ((targetHeading - prev.position.heading + 540) % 360) - 180;

        let newHeading = prev.position.heading;
        if (Math.abs(headingDiff) > 2) {
          newHeading = prev.position.heading + Math.sign(headingDiff) * 3;
        }

        const moveSpeed = 1.5;
        const newX = prev.position.x + Math.cos(newHeading * Math.PI / 180) * moveSpeed;
        const newY = prev.position.y + Math.sin(newHeading * Math.PI / 180) * moveSpeed;

        return {
          ...prev,
          position: {
            x: Math.max(10, Math.min(390, newX)),
            y: Math.max(10, Math.min(390, newY)),
            heading: newHeading
          },
          distanceTraveled: prev.distanceTraveled + moveSpeed,
          cpuUsage: 55 + Math.random() * 15, // Higher usage in autonomous mode
          areaMapped: prev.areaMapped + 0.1
        };
      });
    }, 50);

    return () => clearInterval(interval);
  }, [state.isAutonomous]);

  // System telemetry updates
  useEffect(() => {
    const interval = setInterval(() => {
      setState(prev => ({
        ...prev,
        battery: Math.max(0, prev.battery - 0.01),
        cpuTemp: prev.isAutonomous
          ? 65 + Math.random() * 10
          : 45 + Math.random() * 5,
        signalStrength: 75 + Math.random() * 15,
        fps: prev.isAutonomous ? 11 + Math.random() * 2 : 12 + Math.random() * 3
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // AI Detection simulation
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.8) {
        const newDetection: Detection = {
          id: Date.now().toString(),
          type: Math.random() > 0.6 ? 'crack' : 'victim',
          confidence: 80 + Math.random() * 15,
          position: { ...state.position },
          timestamp: Date.now(),
          severity: Math.random() > 0.7 ? 'high' : Math.random() > 0.4 ? 'medium' : 'low'
        };

        setState(prev => ({
          ...prev,
          detections: [newDetection, ...prev.detections].slice(0, 10)
        }));
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [state.position]);

  const setSpeed = useCallback((speed: number) => {
    setState(prev => ({ ...prev, speed }));
  }, []);

  const toggleMode = useCallback(() => {
    setState(prev => ({ ...prev, isAutonomous: !prev.isAutonomous }));
  }, []);

  return {
    state,
    move,
    setSpeed,
    toggleMode
  };
}
