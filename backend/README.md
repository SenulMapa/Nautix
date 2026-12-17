# Nautix – Backend & Cloud

Backend and cloud infrastructure for **Nautix**, an IoT-based aquarium monitoring and control system.

## Project Overview

Nautix aims to monitor aquarium conditions, detect critical parameters and support automated aquarium control through an IoT-based system.

## Technology Stack

- **Runtime:** Bun
- **Language:** TypeScript
- **Messaging Protocol:** MQTT
- **MQTT Broker:** HiveMQ Cloud
- **Database:** Supabase (PostgreSQL)
- **Hardware:** ESP32
- **Mobile Application:** React Native

## System Architecture

```text
Aquarium Sensors
       |
      ESP32
       |
      MQTT
       |
  HiveMQ Cloud
       |
Bun / TypeScript Backend
       |
    Supabase
       |
 React Native App
```

## Development Scope

### Sprint 2 – Core Sensor Telemetry & Cloud Integration
- MQTT publisher and subscriber integration.
- Sensor telemetry validation and processing.
- Store incoming telemetry in Supabase.

### Sprint 3 – Automated Actuation, Species Profiles & Power Failover
- Critical parameter alerting engine.
- Local hardware buzzer integration.
- Mobile push notifications.

### Sprint 4 – End-to-End Integration & Final Release
- Historical telemetry graphs.
- CSV telemetry export.
- Sensor calibration utility.

## Project Status

Currently in the preparation and backend foundation stage.

**Note:** Sprint responsibilities describe planned work and do not imply that these features have already been implemented.
