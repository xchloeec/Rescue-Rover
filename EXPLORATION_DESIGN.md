# Realistic Building Exploration Design

## Current Problems ❌

1. **Map shows obstacles from start** → Building layout should be unknown!
2. **Pre-defined waypoints** → Can't know waypoints in unknown building!
3. **No home position marker** → Where is the entrance?
4. **No exploration progress** → How much of building is mapped?
5. **No "fog of war"** → Should only see explored areas
6. **Autonomous mode unclear** → What is rover doing? What's the strategy?

---

## How Real Building Exploration Works ✅

### 1. Initial State (Rover at Building Entrance)
```
🏠 HOME (200, 200)
- Map is COMPLETELY EMPTY (black/dark)
- Only home position visible
- Status: "Ready to explore • 0% mapped"
```

### 2. Exploration Strategy (Autonomous Mode)

**Frontier-Based Exploration Algorithm:**
```
1. Detect "frontiers" = boundaries between known/unknown areas
2. Score each frontier by:
   - Distance from rover (closer = higher score)
   - Size of frontier (bigger = more unexplored area)
   - Safety (avoid danger zones)
3. Navigate to highest-scoring frontier
4. Scan area with LiDAR + Camera
5. Update map with new discoveries
6. Repeat until all frontiers explored or mission ends
```

**Visual Feedback:**
- "🔍 Scanning corridor..."
- "🗺️ Mapping room (12% complete)"
- "🧭 Following wall eastward"
- "⚠️ Investigating detection..."

### 3. Progressive Discovery Timeline

```
T = 0s:    [🏠] ← Only home visible
           ███████████████████ (All dark/unknown)

T = 10s:   [🏠]━━━┓           ← Rover explored corridor
           ███████┃███████████ (Gray = explored, black = unknown)
           
T = 30s:   [🏠]━━━┳━━━┓       ← Found room 1
           ███████┃   ┃███████
           ███████┗━━━┛███████
           
T = 45s:   [🏠]━━━┳━━━┓       ← Detected victim!
           ███████┃👤 ┃███████  (Red marker appears)
           ███████┗━━━┛███████
           
T = 90s:   [🏠]━━━┳━━━┳━━━┓   ← Found room 2, more victims
           ███████┃👤 ┃👤 ┃███
           ███████┗━━━┻━━━┛███
```

---

## Redesigned User Experience

### A. Mission Dashboard Changes

**Before Deployment:**
```
┌─────────────────────────────────┐
│ 📍 Set Home Position            │
│ Current: (200, 200) [✓ Saved]   │
│                                  │
│ 🎯 Exploration Strategy:        │
│ ○ Full Building Scan             │
│ ● Search & Rescue Priority       │
│ ○ Structural Assessment          │
│ ○ Quick Perimeter Only           │
│                                  │
│ 📏 Estimated Building Size:      │
│ ○ Small (< 50m²)                 │
│ ● Medium (50-200m²)              │
│ ○ Large (> 200m²)                │
│                                  │
│ [✅ Deploy Mission]              │
└─────────────────────────────────┘
```

**During Mission:**
```
┌─────────────────────────────────┐
│ 🔍 EXPLORING                     │
│ Status: Scanning Room 2          │
│                                  │
│ Progress: ████████░░░░ 65%       │
│ Area Mapped: 87.5 m²             │
│ Estimated Remaining: 47.5 m²     │
│                                  │
│ Current Action:                  │
│ "Following north wall,           │
│  checking for victims..."        │
│                                  │
│ Detections This Mission:         │
│ 👤 Victims: 3 (2 critical)       │
│ ⚠️ Cracks: 5 (1 critical)        │
│                                  │
│ [🛑 E-Stop] [⏸️ Pause] [🏠 RTH]  │
└─────────────────────────────────┘
```

### B. Navigation Map Changes

**Fog of War System:**
```typescript
// Three visibility states:
- Unknown: Dark gray (#1a1a1a) - not explored yet
- Explored: Normal (#0f172a) - scanned and safe
- Current View: Bright (#1e3a5f) - in LiDAR/camera range
```

**Map Legend:**
```
┌──────────────────────────┐
│ 🏠 Home/Start Point      │
│ 🔵 Rover (current)       │
│ ··· Rover Path (trail)   │
│ 👤 Victim Detected       │
│ ⚠️ Structural Damage     │
│ ▓▓▓ Unexplored Area      │
│ ░░░ Explored Area        │
│ ⬛ Obstacle/Wall         │
│ 🎯 Next Frontier Target  │
└──────────────────────────┘
```

**Visual Features:**
- Home position: Large 🏠 icon with "HOME" label
- Rover trail: Dotted line showing path traveled
- Coverage overlay: Semi-transparent layer showing scanned areas
- Next target: Pulsing marker showing where rover is heading

### C. Autonomous Status Display

**Real-time Strategy Indicator:**
```
┌────────────────────────────────┐
│ 🤖 AUTONOMOUS MODE             │
│                                │
│ Strategy: Frontier Exploration │
│ Priority: Victim Detection     │
│                                │
│ Current Action:                │
│ ┌────────────────────────────┐ │
│ │ 🗺️ Mapping corridor (E)    │ │
│ │ Progress: 78%              │ │
│ │ Next: Investigate room 3   │ │
│ └────────────────────────────┘ │
│                                │
│ Frontiers Remaining: 4         │
│ - North corridor (12m away)    │
│ - East room (8m away) [NEXT]   │
│ - West passage (15m away)      │
│ - South area (20m away)        │
│                                │
│ [Switch to Manual]             │
└────────────────────────────────┘
```

### D. Detection Event Flow

**When Victim Detected:**

1. **Camera detects victim** → Yellow flash on map
2. **System notification:**
   ```
   ┌─────────────────────────────┐
   │ 🚨 CRITICAL DETECTION       │
   │                             │
   │ 👤 Human Detected           │
   │ Position: Room 2 (285, 142) │
   │ Confidence: 94%             │
   │ Severity: CRITICAL          │
   │                             │
   │ Rover Actions:              │
   │ ● Continue exploration      │
   │ ○ Investigate immediately   │
   │ ○ Mark and skip             │
   │                             │
   │ [Confirm]                   │
   └─────────────────────────────┘
   ```

3. **Map updates:**
   - Red pulsing marker at detection location
   - Label: "Victim #1 • Critical"
   - Safe zone highlighted around area

4. **Mission log:**
   ```
   [12:34:56] 🔍 Entered Room 2
   [12:35:03] 👤 HUMAN DETECTED (94% conf)
   [12:35:03] 📍 Position: (285, 142)
   [12:35:03] 🚨 Severity: CRITICAL
   [12:35:04] ✓ Continuing exploration
   ```

### E. Exploration Strategies

**1. Search & Rescue Priority**
```
Algorithm:
- Fast coverage: Prioritize unexplored areas
- Victim detection: Stop at any victim > 80% confidence
- Room clearing: Systematic room-by-room
- Critical first: Investigate critical detections immediately
```

**2. Full Building Scan**
```
Algorithm:
- Complete coverage: Map every accessible area
- Balanced speed: Don't rush, thorough scanning
- Document everything: Log all detections
- Wall mapping: Detailed structural data
```

**3. Structural Assessment**
```
Algorithm:
- Focus on cracks: Prioritize structural damage areas
- Slow and careful: Detailed camera scanning
- Safe zones: Mark all hazardous areas
- Wall integrity: Check load-bearing walls
```

**4. Quick Perimeter**
```
Algorithm:
- Wall following: Fast perimeter scan
- Outer rooms only: Don't enter deep areas
- Speed over accuracy: Quick overview
- Time limit: 5-minute max
```

---

## Technical Implementation

### State Changes Required:

```typescript
interface ExplorationConfig {
  strategy: 'search-rescue' | 'full-scan' | 'structural' | 'quick-perimeter';
  homePosition: { x: number; y: number };
  estimatedBuildingSize: 'small' | 'medium' | 'large';
  prioritizeVictims: boolean;
  investigateImmediately: boolean; // For critical detections
}

interface MapCell {
  x: number;
  y: number;
  explored: boolean;           // Has rover scanned this area?
  visible: boolean;            // Is it in current LiDAR range?
  obstacle: boolean;           // Is there a wall/obstacle?
  scannedAt: number;          // Timestamp when explored
}

interface Frontier {
  id: string;
  position: { x: number; y: number };
  size: number;               // How much unexplored area
  distance: number;           // Distance from rover
  score: number;              // Priority score
  direction: 'north' | 'south' | 'east' | 'west';
}

interface ExplorationState {
  strategy: ExplorationConfig['strategy'];
  currentAction: string;      // "Scanning room 2..."
  progress: number;           // 0-100%
  areaMapped: number;         // m²
  areaTotal: number;          // Estimated total m²
  frontiers: Frontier[];      // Unexplored boundaries
  targetFrontier: string | null;  // Which frontier we're heading to
  roverPath: Array<{ x: number; y: number; timestamp: number }>;
}
```

### Visual Map Implementation:

```typescript
// Fog of war rendering
ctx.fillStyle = '#1a1a1a'; // Unexplored (dark)
mapCells.filter(cell => !cell.explored).forEach(cell => {
  ctx.fillRect(cell.x * cellSize, cell.y * cellSize, cellSize, cellSize);
});

// Explored areas
ctx.fillStyle = '#0f172a'; // Explored (normal)
mapCells.filter(cell => cell.explored).forEach(cell => {
  ctx.fillRect(cell.x * cellSize, cell.y * cellSize, cellSize, cellSize);
});

// Current LiDAR range (bright)
ctx.fillStyle = '#1e3a5f80'; // Semi-transparent bright
ctx.beginPath();
ctx.arc(roverX, roverY, LIDAR_RANGE, 0, Math.PI * 2);
ctx.fill();

// Home position (always visible)
ctx.fillStyle = '#22c55e';
ctx.font = 'bold 20px sans-serif';
ctx.fillText('🏠', homeX - 10, homeY + 10);
ctx.font = 'bold 12px sans-serif';
ctx.fillText('HOME', homeX - 15, homeY + 25);

// Rover path trail
ctx.strokeStyle = '#3b82f640';
ctx.lineWidth = 2;
ctx.setLineDash([2, 4]);
ctx.beginPath();
roverPath.forEach((point, i) => {
  if (i === 0) ctx.moveTo(point.x, point.y);
  else ctx.lineTo(point.x, point.y);
});
ctx.stroke();
ctx.setLineDash([]);
```

---

## User Flow Example

### Mission Start:
1. User clicks "Run Pre-Mission Checklist"
2. All systems green ✓
3. User selects exploration strategy: "Search & Rescue Priority"
4. User confirms home position (building entrance)
5. User clicks "Deploy Mission"

### Exploration Phase:
```
[00:00] 🏠 Mission started at HOME (200, 200)
[00:00] 🤖 Autonomous mode: Search & Rescue
[00:03] 🗺️ Mapping corridor (north)
[00:12] ✓ Corridor mapped (15m)
[00:15] 🔍 Entering Room 1 (east)
[00:23] 👤 HUMAN DETECTED! Confidence: 94%
[00:23] 🚨 CRITICAL - Victim #1 at (285, 142)
[00:24] ✓ Marked for rescue - continuing exploration
[00:30] 🗺️ Room 1 complete (25m²)
[00:33] 🔍 Checking west corridor
[00:45] ⚠️ Crack detected - Severity: HIGH
[00:50] 🗺️ Mapped 45% of estimated area
[01:15] 👤 HUMAN DETECTED! Confidence: 89%
[01:15] 🚨 Victim #2 at (320, 180)
[02:00] ✓ Exploration complete - 100% mapped
[02:00] 📊 Final Report:
        - Area: 135m²
        - Victims: 2 (both critical)
        - Cracks: 3 (1 high, 2 medium)
        - Time: 2m 00s
[02:01] 🏠 Returning to HOME...
```

---

## Implementation Priority

### Phase 1 (Critical - Now):
1. ✅ Add home position marker on map
2. ✅ Remove pre-defined obstacles/waypoints from initial state
3. ✅ Add fog of war (unexplored vs explored)
4. ✅ Add rover path trail
5. ✅ Add exploration strategy selector
6. ✅ Add "Current Action" status display

### Phase 2 (Important):
1. ⚠️ Implement frontier detection algorithm
2. ⚠️ Add coverage percentage display
3. ⚠️ Progressive obstacle discovery
4. ⚠️ Exploration mode descriptions

### Phase 3 (Polish):
1. 🟢 Coverage heatmap overlay
2. 🟢 Room boundary detection
3. 🟢 Smart waypoint generation based on frontiers
4. 🟢 Detection priority queue

---

## Key User-Friendly Features

1. **Clear Home Reference** - Always know where entrance is
2. **Visual Progress** - See percentage mapped in real-time
3. **Understandable Strategy** - Know what rover is doing and why
4. **Progressive Discovery** - Building reveals itself naturally
5. **Smart Notifications** - Only alert on critical findings
6. **Manual Override** - User can take control anytime
7. **Breadcrumb Trail** - See where rover has been
8. **Next Target Indicator** - Know where rover is heading

This makes the system feel like a real rescue mission tool, not just a simulation!
