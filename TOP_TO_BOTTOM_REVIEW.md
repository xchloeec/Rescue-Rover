# Top-to-Bottom System Review

## ❌ CRITICAL ISSUES FOUND

### 1. **Exploration Strategy Not Wired Up**
**Location:** `App.tsx` line 28
```typescript
// MISSING:
const { setExplorationStrategy } = useEnhancedRoverState();

// Need to extract this function and pass to MissionDashboard
```

**Impact:** Users cannot select exploration strategy before deployment
**Fix:** Extract function and pass to MissionDashboard

---

### 2. **MissionDashboard Missing Strategy Selector**
**Location:** `MissionDashboard.tsx`
**Issue:** No UI to select exploration strategy (Search & Rescue / Full Scan / etc.)

**Missing UI:**
```
Before deploying, user should see:
┌─────────────────────────────┐
│ 🎯 Exploration Strategy:    │
│ ● Search & Rescue Priority  │
│ ○ Full Building Scan        │
│ ○ Structural Assessment     │
│ ○ Quick Perimeter Only      │
└─────────────────────────────┘
```

**Impact:** Always uses default "search-rescue" strategy
**Fix:** Add strategy selector UI in MissionDashboard

---

### 3. **Current Action Status Not Displayed**
**Location:** Multiple dashboards
**Issue:** `state.currentAction` exists but not shown anywhere

**Should show:**
- Mission Dashboard: "Status: Scanning Room 2..."
- Navigation Dashboard: "🔍 Mapping corridor (north)"
- Header subtitle: Current action instead of generic text

**Impact:** User doesn't know what rover is doing
**Fix:** Add currentAction display in Mission and Navigation dashboards

---

### 4. **Exploration Progress Not Shown**
**Location:** MissionDashboard
**Issue:** `state.explorationProgress` (0-100%) not displayed

**Should show:**
```
Progress: ████████░░░░ 65%
Area Mapped: 87.5 m² / 135 m² estimated
```

**Impact:** User can't see how much of building is explored
**Fix:** Add progress bar in Mission Dashboard

---

### 5. **Autonomous Waypoint Visualization Missing**
**Location:** NavigationDashboard
**Issue:** Waypoints exist but not drawn on map when in autonomous mode

**Currently missing:**
- Waypoint markers (numbered 1, 2, 3...)
- Line showing path to next waypoint
- Visual indicator of which waypoint is active

**Impact:** In autonomous mode, can't see where rover is going
**Fix:** Draw waypoints on navigation map

---

## ⚠️ MEDIUM PRIORITY ISSUES

### 6. **No "Home Distance" Indicator**
**Useful for:** Knowing how far rover is from entrance

**Should show:**
```
Status Bar:
🏠 Distance: 12.5m from HOME
```

### 7. **No Real-Time "Current Action" Updates**
**Issue:** `state.currentAction` set to static strings, doesn't update based on what rover is actually doing

**Should update dynamically:**
```
Manual mode:
- "Manual control"
- "Stopped"

Autonomous mode:
- "Navigating to waypoint 2/9"
- "Scanning area..."
- "Detection found - investigating"
- "Returning to HOME"
```

### 8. **Victim/Crack Summary Not Clear**
**Location:** Mission Dashboard

**Current:** Shows "Victim (5)" in legend
**Better:** Dedicated summary box:
```
┌──────────────────────┐
│ DETECTIONS SUMMARY   │
│ 👤 Victims: 3        │
│    - Critical: 2     │
│    - High: 1         │
│ ⚠️ Cracks: 5         │
│    - Critical: 1     │
│    - High: 2         │
│    - Medium: 2       │
└──────────────────────┘
```

### 9. **No Frontier/Exploration Visualization**
**Advanced Feature:** Show unexplored areas vs explored areas

**Fog of war** - Would be impressive but complex:
- Dark gray = Unexplored
- Normal gray = Explored
- Bright = Current LiDAR view

### 10. **Obstacle Discovery Not Implemented**
**Current:** Obstacles removed from initial state (good!)
**Missing:** New obstacles should be discovered via LiDAR as rover moves

**Should happen:**
```
Rover moves to new area →
LiDAR detects wall →
Obstacle added to state.obstacles →
Drawn on map as black squares
```

---

## 🟢 MINOR ENHANCEMENTS

### 11. **Mission Timer Should Pause on E-Stop**
**Current:** Timer keeps running during emergency stop
**Better:** Pause timer when E-stop active

### 12. **Battery Drain Too Slow**
**Current:** 0.02% per update when moving = ~83 minutes battery life
**Realistic:** Should drain to 20% in about 10-15 minutes of simulation

### 13. **No "Mission Summary" at End**
**When mission completes, should show:**
```
┌────────────────────────────┐
│ 🎉 MISSION COMPLETE        │
│                            │
│ Duration: 5m 23s           │
│ Area Mapped: 135.2 m²      │
│ Distance: 87.5 m           │
│                            │
│ Detections:                │
│ 👤 3 Victims (2 critical)  │
│ ⚠️ 5 Cracks (1 critical)   │
│                            │
│ [View Full Report]         │
│ [Start New Mission]        │
└────────────────────────────┘
```

### 14. **Rover Path Trail Fades Over Time**
**Enhancement:** Make older path points more transparent
```typescript
const age = Date.now() - point.timestamp;
const opacity = Math.max(0.2, 1 - age / 60000); // Fade over 1 minute
ctx.strokeStyle = `rgba(59, 130, 246, ${opacity * 0.25})`;
```

### 15. **Detection Notification Sounds**
**Enhancement:** Play sound when critical detection found
```typescript
if (detection.severity === 'critical') {
  // Play alert sound
  new Audio('/alert.mp3').play();
}
```

### 16. **Export Mission Report**
**Feature:** Export button in Logs dashboard
- Exports CSV with all detections
- Includes timestamps, positions, severity
- Useful for rescue team documentation

---

## 📊 DASHBOARD-SPECIFIC ISSUES

### Mission Dashboard ✅ Mostly Good
- ✅ Emergency controls work
- ✅ Detection summary shown
- ✅ Recent detections list
- ❌ Missing exploration strategy selector
- ❌ Missing current action status
- ❌ Missing exploration progress bar

### Navigation Dashboard ✅ Good
- ✅ Map with home marker
- ✅ Rover path trail
- ✅ Victim/crack markers with numbers
- ✅ Joystick control works
- ❌ Missing waypoint visualization in autonomous mode
- ❌ Missing "next target" indicator

### AI Vision Dashboard ✅ Good
- ✅ Camera feed simulation
- ✅ Detection gallery with numbers
- ✅ Coordinates shown
- ✅ Double-click navigation works
- 🟢 Could add: Live bounding boxes on feed

### Diagnostics Dashboard ✅ Good
- ✅ All metrics displayed
- ✅ RQ1, RQ2, RQ3 validation
- ✅ Health status indicators
- 🟢 Could add: Historical graphs

### Settings Dashboard ✅ Good
- ✅ Simulation mode controls
- ✅ Battery recharge
- ✅ All settings present
- 🟢 Could add: Exploration strategy selector here too

### Logs Dashboard ✅ Good
- ✅ Filters work
- ✅ Event timeline
- ✅ Export options
- 🟢 Could add: Search function

---

## 🎯 PRIORITY FIX ORDER

### Phase 1: Critical (Fix Now)
1. **Add exploration strategy selector** to Mission Dashboard
2. **Wire up setExplorationStrategy** in App.tsx
3. **Display current action status** in Mission Dashboard
4. **Show exploration progress** (0-100%) in Mission Dashboard
5. **Draw waypoints on map** when in autonomous mode

### Phase 2: Important (Next)
6. **Update currentAction dynamically** based on what rover is doing
7. **Add home distance** indicator
8. **Add victim/crack severity breakdown** summary
9. **Improve battery drain rate** to be more realistic

### Phase 3: Polish (Optional)
10. Mission completion summary modal
11. Rover path trail fade effect
12. Export mission report feature
13. Fog of war visualization
14. LiDAR-based obstacle discovery

---

## 🧪 TESTING CHECKLIST

### Core Functionality
- [ ] Manual control works (joystick)
- [ ] Autonomous mode generates waypoints
- [ ] Autonomous mode navigates to waypoints
- [ ] E-stop halts everything immediately
- [ ] Return to home works
- [ ] Battery drains realistically
- [ ] Simulation mode creates detections

### Victim Tracking
- [ ] Victims numbered V1, V2, V3...
- [ ] Numbers shown on map
- [ ] Numbers shown in all dashboards
- [ ] Position coordinates accurate
- [ ] Double-click navigation works

### Exploration
- [ ] Can select exploration strategy
- [ ] Strategy affects waypoint pattern
- [ ] Current action updates in real-time
- [ ] Progress percentage increases
- [ ] Waypoints visible on map

### Data Consistency
- [ ] Detection count same across all dashboards
- [ ] Map markers match gallery items
- [ ] Logs match detections
- [ ] Position data synchronized

---

## 📝 CODE QUALITY ISSUES

### TypeScript Warnings
```
Check for:
- Unused imports
- Any type assertions
- Missing prop types
- Inconsistent interfaces
```

### Performance Concerns
```
- Canvas redraws every frame (OK for now)
- Detection array grows unbounded (FIXED with MAX_DETECTIONS)
- Rover path array grows unbounded (FIXED with .slice(-100))
```

### Code Duplication
```
Detection rendering logic appears in:
- NavigationDashboard
- AIVisionDashboard  
- MissionDashboard

Could extract to shared component?
```

---

## 🚀 SUMMARY OF REQUIRED FIXES

**Must Fix (Breaks core functionality):**
1. ✅ Exploration strategy selector UI
2. ✅ Wire up setExplorationStrategy
3. ✅ Display current action
4. ✅ Show exploration progress
5. ✅ Visualize waypoints in autonomous mode

**Should Fix (Improves UX significantly):**
6. ⚠️ Dynamic currentAction updates
7. ⚠️ Home distance indicator
8. ⚠️ Better victim/crack summary
9. ⚠️ Realistic battery drain

**Nice to Have (Polish):**
10. 🟢 Mission completion summary
11. 🟢 Export reports
12. 🟢 Fog of war
13. 🟢 Sound effects

---

## 📋 FILES THAT NEED UPDATES

1. **`App.tsx`** - Extract and pass setExplorationStrategy
2. **`MissionDashboard.tsx`** - Add strategy selector, progress bar, current action
3. **`NavigationDashboard.tsx`** - Draw waypoints on map
4. **`useEnhancedRoverState.ts`** - Update currentAction dynamically
5. **`DiagnosticsDashboard.tsx`** - No changes needed ✅
6. **`AIVisionDashboard.tsx`** - No changes needed ✅
7. **`SettingsDashboard.tsx`** - No changes needed ✅
8. **`LogsDashboard.tsx`** - No changes needed ✅

**Total files needing updates: 4**
**Total files already good: 4**

System is **70% complete** - just needs the exploration UI wired up!
