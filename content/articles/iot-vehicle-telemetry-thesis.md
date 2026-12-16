title: Building an IoT vehicle telemetry and tamper-detection system for trucks
description: Monzer Tarig Abdalla on his Swiss German University thesis: ESP32-C3, OBD-II, GPS, LTE and Gemini AI on a Volvo FH16.
date: 2026-12-16
---
For my Mechatronics Engineering thesis at Swiss German University, I built a telemetry and tamper-detection system for commercial vehicles. The goal was simple to state and hard to build: give a fleet owner a live, trustworthy view of each truck, and alert them when something is wrong.

## The hardware
The in-vehicle unit is built around an ESP32-C3 microcontroller. It reads engine and vehicle data through the OBD-II port and CAN interface, gets position from GPS, and sends everything over LTE. I designed the enclosure in Autodesk Inventor and tested the unit on a Volvo FH16.

## What the system detects
Raw data is not useful on its own. The system turns it into events a fleet manager actually cares about:

- **Live GPS tracking** on a dashboard.
- **Geofence alerts** when a vehicle leaves its permitted zone.
- **Driver-behaviour events**, grouped by category.
- **Fuel-integrity checks** to flag possible fuel extraction.
- **Tamper detection** when the device or its connection is interfered with.

## Where AI helps
Telemetry produces a lot of numbers. I added a Gemini-assisted analyst layer that summarises what happened to a vehicle and answers questions in plain language. A Telegram bot sends fleet reports and live snapshots, so a manager can check a truck from their phone without opening a dashboard. Data is stored in PostgreSQL for history and analysis.

## What I learned
**Field testing changes everything.** A design that works on the bench meets vibration, heat, poor signal and unexpected wiring in a real truck.

**Alerts must be trusted.** If a system cries wolf, people ignore it. Much of the work was tuning detection so that alerts are meaningful.

**AI is most useful at the end of the pipeline.** The model doesn't replace good sensors and clean data; it makes them easier to understand.

The work is being prepared as a journal paper, currently in revision. It connects directly to my later work: Fleet Track, a multi-tenant fleet-tracking SaaS, grew out of the same problem.
