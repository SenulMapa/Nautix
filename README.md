# Nautix

Nautix is an IoT-based aquarium monitoring and control system designed to monitor aquarium conditions, identify critical environmental changes, and support intelligent aquarium management.

## Project Overview

The system integrates sensors, microcontrollers, cloud infrastructure, and a mobile application to provide real-time aquarium monitoring and control.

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

## Technology Stack

| Component | Technology |
|---|---|
| Website | HTML, CSS, JavaScript |
| Backend | Bun, TypeScript |
| Messaging | MQTT |
| MQTT Broker | HiveMQ Cloud |
| Database | Supabase (PostgreSQL) |
| Hardware | ESP32 |
| Mobile Application | React Native |

## Repository Structure

```text
Nautix/
├── website/          # Project website
├── backend/          # Backend and cloud infrastructure
├── mobile/           # React Native mobile application
├── hardware/         # ESP32 firmware and hardware integration
├── documentation/    # Project documentation
└── README.md         # Main project documentation
```

## Development

Each component is maintained in its respective directory within this repository.

Refer to the README inside each component directory for its specific setup instructions and development guidelines.

## Project Status

Currently under development as part of a university software engineering project.