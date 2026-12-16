title: What building an autonomous mobile robot taught me about engineering
description: Monzer Tarig Abdalla on building an autonomous mobile robot with a robotic arm at Swiss German University, using LiDAR and ROS 2.
date: 2026-12-16
---
One of the most valuable projects in my Mechatronics Engineering studies at Swiss German University was an autonomous mobile robot (AMR) with a robotic arm, built in the university's Hybrid and Electric Vehicles lab.

## The system
The robot uses LiDAR for perception, builds a map of its environment and navigates around obstacles. We used ROS 2 (Jazzy) and visualised laser scans and mapping in RViz. On top of the mobile base, a robotic arm handles picking and placing items.

## The results
In testing, the robot achieved **100% delivery success** and **89% placement accuracy**. Delivery was reliable; precise placement was harder, and that gap taught me the most.

## Why placement is harder than delivery
Getting from A to B is a navigation problem that ROS 2 and LiDAR handle well. Putting an object in exactly the right spot combines small errors: where the robot thinks it stopped, how the arm is calibrated, how the gripper holds the item. Each error is small; together they matter.

## Lessons I still use
**Measure the right thing.** "It works" is not a result. Separating delivery success from placement accuracy showed exactly where to improve.

**Systems fail at the boundaries.** Navigation worked, the arm worked; the hard part was the hand-off between them. The same is true in enterprise software, where most problems live between systems.

**Wiring and power are engineering too.** A lot of time went into onboard compute, power and sensor wiring. Neat, documented hardware saves days of debugging.

Alongside the AMR, I built an IoT predictive-maintenance monitor with a Siemens IoT2040 and Node-RED, and a PID wall-following robot with Modbus logging. Together they gave me a feel for closed-loop control that I now apply to automation in business systems.
