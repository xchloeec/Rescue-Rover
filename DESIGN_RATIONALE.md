# Rescue Rover App - Design Rationale

## Multi-Perspective Design Approach

### 1. Engineering Perspective (工程师角度)

**Key Concerns:**
- System reliability and data integrity
- Real-time performance
- Resource optimization

**Solutions Implemented:**
- **Centralized State Management** (`useRoverState.ts`): Single source of truth for all rover data
  - Position, telemetry, detections all synchronized
  - When you control the rover, position updates propagate to ALL components (map, telemetry, mission stats)
  - No data inconsistency between different UI sections

- **Physics-Based Movement**: 
  - Manual mode: Rover only moves when you press controls, stops when released
  - Autonomous mode: Implements frontier-based exploration algorithm with waypoints
  - Realistic heading calculations and movement speed based on speed slider

- **Resource Monitoring**:
  - CPU usage increases during movement (manual) and autonomous navigation
  - Temperature rises appropriately based on workload
  - Battery drains realistically over time

### 2. IT/Software Perspective (IT角度)

**Key Concerns:**
- Code maintainability
- Scalability
- Data flow architecture

**Solutions Implemented:**
- **Custom Hook Pattern**: `useRoverState()` encapsulates all business logic
  - Easy to replace with real WebSocket connection later
  - Separates data management from UI rendering
  - Testable and reusable

- **Component Architecture**:
  - Mobile-first responsive design
  - Modular components that receive state as props
  - Clear parent-child data flow

- **Real-time Updates**:
  - Simulates WebSocket data streams
  - 50ms update interval for smooth autonomous navigation
  - 1000ms for telemetry updates (battery, temperature)
  - 5000ms for AI detection events

### 3. Rescue Team Perspective (救援队角度)

**Key Concerns:**
- Mission-critical information at a glance
- Easy control under stress
- Clear situational awareness

**Solutions Implemented:**
- **Mobile-First Design**: 
  - Optimized for single-hand operation in field conditions
  - Large touch targets for controls
  - Fixed bottom control panel for easy access

- **Visual Hierarchy**:
  - SLAM map at top (most important: where is rover, where are victims)
  - Critical telemetry (battery, temperature) in grid format
  - Mission stats show progress (area mapped, victims found)
  - Recent AI detections for quick triage decisions

- **Color-Coded Alerts**:
  - Red: Victims (highest priority)
  - Amber: Structural cracks (safety hazard)
  - Green: Normal operation
  - Temperature warning when CPU exceeds 70°C
  - Battery warning below 50%

- **Dual Control Modes**:
  - **Manual Mode**: For precise navigation around hazards
    - Touch and hold controls
    - Variable speed control
    - Rover stops immediately when released
  
  - **Autonomous Mode**: For rapid area coverage
    - Frontier-based exploration (research-accurate)
    - Shows current waypoint on map
    - Progress bar showing waypoint completion
    - Auto-switches to manual when mission complete

## Functional Data Integration

### How Everything Connects:

1. **Control → Position → Map → Mission Stats**
   - Press forward → rover moves → position updates → map redraws → distance increases

2. **Autonomous Mode → Navigation → Coverage**
   - Switch to autonomous → rover navigates to waypoints → area mapped increases → waypoints turn green when reached

3. **AI Detection → Map Markers → Detection List**
   - Detection occurs at rover's current position → marker appears on map → appears in detection list
   - Position is synchronized, not random

4. **Movement → System Load → Telemetry**
   - Manual movement → CPU usage increases to 35-45%
   - Autonomous navigation → CPU usage increases to 55-70% (more intensive)
   - Higher load → temperature increases

## Key Improvements from Initial Version:

✅ **Mobile-optimized** (was desktop-focused)
✅ **Centralized state** (was disconnected components)
✅ **Manual mode stationary** (was always moving)
✅ **Autonomous has objectives** (was random movement)
✅ **Synchronized data** (position, detections align across all views)
✅ **Touch-friendly controls** (onTouchStart/onTouchEnd)
✅ **Mission-focused UI** (rescue team priorities)
✅ **Research-accurate** (frontier exploration, SLAM mapping, triage detection)

## Research Paper Alignment:

- **[RQ1] SLAM with IMU fusion**: Map shows stable 2D horizontal slice
- **[RQ2] Unified Triage CNN**: Single detection system for cracks + victims
- **[RQ3] Low-bandwidth Digital Twin**: Position + telemetry updates, not video streams
- **Frontier-based exploration [11]**: Autonomous waypoint navigation
- **Structural Triage [4]**: Color-coded severity levels for detections
