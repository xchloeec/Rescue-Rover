# System Architecture

## Overview

The app is a mobile-first control surface for a rescue rover simulation. It is built as a single-page React application with a centralized state hook that feeds every dashboard.

## Main Layers

### UI Shell

- `src/app/App.tsx` owns tab selection, deployment gating, and top-level layout.
- The shell exposes six operator-facing tabs: mission, navigation, AI vision, diagnostics, logs, and settings.
- The Android build wraps the same UI through Capacitor, so browser and emulator behavior stay aligned.

### State And Simulation

- `src/app/hooks/useEnhancedRoverState.ts` is the primary state engine.
- It manages telemetry, rover position, mission progress, detections, logs, alerts, and safety behavior.
- Simulation timers generate movement, battery drain, thermal changes, AI detections, and autonomous waypoint progress.

### Dashboard Modules

- `MissionDashboard.tsx`: mission summary, alerts, detections, and safety actions
- `NavigationDashboard.tsx`: joystick controls, SLAM map, waypoint workflows, and route state
- `AIVisionDashboard.tsx`: camera simulation, threshold-based detection review, and jump-to-detection actions
- `DiagnosticsDashboard.tsx`: system health and performance metrics
- `LogsDashboard.tsx`: event history and traceability views
- `SettingsDashboard.tsx`: operator configuration and simulation controls

## Data Flow

1. `App.tsx` reads the rover state from `useEnhancedRoverState`.
2. The hook exposes state plus action handlers for movement, mission control, and emergency actions.
3. Dashboard components receive the same shared state so metrics, map position, alerts, and detections stay in sync.
4. Actions from the dashboards write back through hook handlers instead of mutating local copies.

## Operational Flow

1. The session starts with a pre-mission checklist.
2. After deployment, the operator works through the tabbed dashboards.
3. Manual and autonomous navigation update the same rover position and telemetry model.
4. AI detections feed both the AI vision dashboard and the mission and logging views.
5. Safety controls such as emergency stop, low-battery alerts, and return-to-home remain globally available.

## Android Packaging

- `capacitor.config.ts` points Capacitor at the Vite production build in `dist/`.
- `android/` contains the generated Android Studio project.
- `npm run cap:sync` rebuilds the web UI and copies it into the Android project before emulator testing.
