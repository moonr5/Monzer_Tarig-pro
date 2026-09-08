/** Robotics, autonomy, and embedded-mechatronics work. */
export const robotics = [
  {
    id: "amr-ros",
    name: "Autonomous Mobile Robot — ROS & LiDAR",
    stack: "ROS 2 Jazzy · LiDAR",
    href: "/work/amr-ros",
    summary: "SGU Hybrid and Electric Vehicles lab robot with LiDAR perception, mapping, and obstacle-aware navigation.",
    points: [
      "Industrial mobile base with depth camera, proximity sensors, Ethernet, and onboard power.",
      "ROS 2 Jazzy stack with RViz LaserScan visualization for mapping and localization.",
      "Path planning, obstacle avoidance, and autonomous indoor navigation.",
    ],
    images: [
      { src: "/practice/amr-sgu.jpg", caption: "AMR platform in the SGU HEV lab." },
      { src: "/practice/amr-internals.jpg", caption: "Onboard compute, power, and sensor wiring." },
      { src: "/practice/amr-ros.jpg", caption: "ROS 2 Jazzy / RViz LaserScan." },
    ],
  },
  {
    id: "av-fusion",
    name: "Autonomous Vehicle — Multi-Sensor Fusion",
    stack: "Sensor fusion · V2X",
    summary: "Vehicle prototype using multiple sensors and fusion for environmental awareness.",
    points: [
      "Multi-sensor perception for vehicle awareness.",
      "Autonomous navigation and control concepts.",
      "Related to V2I / V2X architecture work.",
    ],
  },
  {
    id: "iot-telemetry",
    name: "Smart Vehicle Telemetry — ESP32, Cellular IoT & V2X",
    stack: "ESP32-C3 · Thesis",
    href: "/work/iot-telemetry",
    summary:
      "Field-tested fleet system: GPS, fuel integrity, OBD-II tamper detection, and AI-assisted telemetry.",
    points: [
      "ESP32-C3 with SIM7080G LTE-M/NB-IoT, NEO-6M GPS, dual fuel-flow sensors, and OBD-II.",
      "MQTT/REST cloud telemetry, offline logging, solar and 18650 BMS power.",
      "Field-tested on a Volvo FH16 — about 3.4-day battery autonomy and 100% packet delivery in the reported test.",
      "Full case study on Work, including hardware, Inventor enclosure, and in-vehicle footage.",
    ],
    images: [
      { src: "/thesis/10-obd-enclosure.jpg", caption: "Telemetry enclosure, assembled." },
      { src: "/thesis/09-obd-vehicle.jpg", caption: "OBD-II unit on the Volvo FH16." },
    ],
  },
  {
    id: "esp32-android",
    name: "ESP32 + Android IoT System",
    stack: "ESP32 · Jetpack Compose",
    summary: "Wireless monitoring and control between embedded hardware and a mobile application.",
    points: [
      "ESP32 hardware integration with an Android application.",
      "Jetpack Compose interface for device monitoring and control.",
      "Wireless communication between the phone and the embedded unit.",
    ],
  },
  {
    id: "industrial-automation",
    name: "Industrial Automation — PLC, SCADA & IIoT",
    stack: "PLC · SCADA · Node-RED",
    href: "/work/siemens-pulomas",
    summary: "Shop-floor IoT at Siemens Pulomas, plus industrial control and Industry 4.0 integration.",
    points: [
      "Siemens Pulomas: sensors, Node-RED, and a live machine dashboard with Telegram alerts.",
      "PLC, SCADA, sensors, and actuators in industrial control systems.",
      "MES / IIoT and Industry 4.0 system integration.",
    ],
    images: [
      { src: "/siemens/nodered-dashboard.jpg", caption: "Node-RED machine dashboard — open the Siemens case study for the full set." },
    ],
  },
];
