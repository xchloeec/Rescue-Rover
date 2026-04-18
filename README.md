# Rescue Rover Digital Twin Control System

A mobile-first control interface for a rescue rover, built to support disaster-response missions with navigation, monitoring, AI detection, and mission logging in one place.

## Overview

This project provides a digital twin style dashboard for a rescue robot workflow. It is designed around three practical needs:

- Engineering visibility with measurable system metrics
- Maintainable software structure with centralized state
- Fast field operation for rescue teams

## Main Features

- Mission dashboard for high-level mission status and alerts
- Navigation dashboard with joystick control and map visualization
- Diagnostics dashboard with power, compute, network, sensor, SLAM, and AI metrics
- Logs dashboard with filtering and export-oriented views
- AI detection workflow for victims and structural cracks
- Autonomous waypoint navigation and return-to-home support
- Emergency stop and low-battery safety handling
- Simulation mode for demos and testing

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React

## Project Structure

```text
src/
  app/
    App.tsx
    hooks/
      useEnhancedRoverState.ts
    components/
      dashboards/
      controls/
      mobile/
      ui/
```

## Documentation

- `README.md`: project overview, setup, and Android workflow
- `SYSTEM_ARCHITECTURE.md`: high-level UI and state architecture
- `ATTRIBUTIONS.md`: third-party attribution notes

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Run In Android Studio

This project is already connected to Capacitor Android, so you can preview it in the Android emulator like a mobile app.

Prepare and sync the Android project:

```bash
npm run android:sync:open
```

Or do it in two steps:

```bash
npm run cap:sync
npm run android:open
```

Then in Android Studio:

1. Wait for Gradle Sync to finish
2. Select an emulator or create one in Device Manager
3. Click `Run`

Important:

- After any UI/code change in the web app, run `npm run cap:sync` again before launching from Android Studio
- Open the generated Android project from `android/`
- The Android app is a Capacitor container around the current web UI, so it behaves like an app in the emulator without rewriting the interface in native Android code

## Notes

- The app is currently structured as a frontend simulation / digital twin interface.
- Production deployment with real rover hardware would still require backend integration, hardware communication, and field validation.

## Repository

GitHub repository: [Rescue-Rover](https://github.com/xchloeec/Rescue-Rover)
