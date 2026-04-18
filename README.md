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

## Notes

- The app is currently structured as a frontend simulation / digital twin interface.
- Production deployment with real rover hardware would still require backend integration, hardware communication, and field validation.

## Repository

GitHub repository: [Rescue-Rover](https://github.com/xchloeec/Rescue-Rover)
