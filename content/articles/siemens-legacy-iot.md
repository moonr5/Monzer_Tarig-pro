title: Connecting legacy shop-floor machines to IoT: lessons from Siemens
description: Monzer Tarig Abdalla on manufacturing digitalization at PT Siemens Indonesia: PLCs, Node-RED dashboards and IoT on legacy equipment.
date: 2026-12-16
---
Most factories don't get to start from scratch. They run machines that are years or decades old, and they still want real-time data. During my manufacturing engineering internship at PT Siemens Indonesia in Jakarta, I worked on exactly this problem.

## The challenge
Legacy equipment was never designed to talk to modern monitoring tools. Some machines have no network interface at all. Replacing them is expensive and disruptive, so the practical answer is to add a data layer around them.

## What we built
I supported manufacturing digitalization and automation on the shop floor:

- **Integrating PLCs with higher-level systems**, including SIMATIC S7-1200 controllers in wired control enclosures.
- **IoT on legacy equipment**, connecting shop-floor data to modern monitoring tools.
- **Node-RED flows and dashboards** showing sensor values and machine working hours.
- **A sensor acceptance test tool** used on the shop floor.

I also documented production flows and worked around sheet-metal lines such as TruBend bending and TruPunch punching machines, and assisted engineers with panel assembly, wiring and equipment setup.

## Lessons for any digitalization project
**Start with the question, not the sensor.** "How many hours did this machine actually run?" is a better starting point than "let's connect everything."

**Respect the people on the floor.** Operators know which machines misbehave and why. Their knowledge makes the data meaningful.

**Simple tools go far.** Node-RED let us move from raw signals to a working dashboard quickly, which built trust before investing in bigger systems.

**Integration is the real work.** Getting a PLC, a gateway and a dashboard to agree on data is where most of the time goes, and it's the same lesson I now apply to ERP and AI systems.
