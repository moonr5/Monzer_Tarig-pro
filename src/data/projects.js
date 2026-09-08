/**
 * Official project case studies.
 * category: 'strategy' | 'technology' | 'impact'
 * listed: false hides a thin entry from Work until real media exists.
 */
export const projects = [
  {
    id: "ai-data-center",
    name: "AI Data Center Development",
    tagline: "Infrastructure and investment exploration for large-scale AI computing capacity in Indonesia.",
    category: "strategy",
    problem: [
      "AI computing demand is outpacing available, financeable data-center capacity.",
      "Developers and investors need a clear view of power, cooling, grid access, and partnership structure before capital can move.",
    ],
    solution: [
      "Supported opportunity identification and outreach for AI data-center and power-infrastructure concepts.",
      "Mapped developers and analysed investor requirements.",
      "Prepared technical briefings on cooling, redundancy, and grid integration.",
    ],
    techStack: ["AI Infrastructure", "Power Systems", "Cooling", "Investment Structuring", "Partnerships"],
    outcome: [
      "Advanced discussions around 50–200 MW AI data-center opportunities, with longer-horizon concepts approaching 300 MW.",
      "Work covered gas-turbine energy options, absorption cooling, UPS architecture, PLN integration, solar, and Tier III design principles.",
      "Status: active strategic development.",
    ],
  },
  {
    id: "sea-cucumber",
    name: "Sea Cucumber Business Development",
    tagline: "A marine-resource project linking local fishermen, processing, and export markets.",
    category: "impact",
    problem: [
      "Indonesia has substantial sea-cucumber resources, but value is often lost before export.",
      "Collection is fragmented, grading is inconsistent, processing is limited, and access to international buyers is weak.",
    ],
    solution: [
      "As project manager for strategic development, coordinated the operating model: fishermen, collectors, divers, training, equipment, drying and storage, quality grading, and export pathways.",
      "Worked alongside an international industry specialist with 25 years of experience.",
    ],
    techStack: ["Project Management", "Supply Chain", "Export Markets", "Stakeholder Management", "Investor Materials"],
    outcome: [
      "Built the project structure, risk assessment, investor teaser, NDA framework, and local-stakeholder map.",
      "The concept combines Indonesian marine resources, community employment, international expertise, and processing capacity.",
      "Status: project development and investor preparation.",
    ],
    books: [{ src: "/books/sea-cucumber-teaser.pdf", title: "Investor teaser" }],
  },
  {
    id: "maritime-blue-economy",
    name: "Maritime & Blue Economy",
    tagline: "Boat building, marine services, and community-focused maritime development with Agara Global Maritime.",
    category: "impact",
    problem:
      "Maritime opportunity in Indonesia is often treated as isolated boat-building or services work, rather than as a blue-economy system that can employ local communities and attract partners.",
    solution: [
      "Supported business development for Agara Global Maritime across local boat building, marine services, and community-linked maritime programmes.",
      "Included representation around INMARIN in Jakarta.",
    ],
    techStack: ["Blue Economy", "Business Development", "Maritime Services", "Community Development"],
    outcome: [
      "Positioned maritime activity as both a commercial and community-development platform.",
      "Status: ongoing opportunity development within the AGM / Stratcon network.",
    ],
  },
  {
    id: "iot-telemetry",
    name: "SGU Smart Vehicle Telemetry",
    tagline: "Bachelor thesis: IoT telemetry, GPS, fuel integrity, OBD-II tamper detection, and AI fleet intelligence.",
    category: "technology",
    thumbnail: "/thesis/01-gps-tracking.png",
    gallery: [
      { src: "/thesis/01-gps-tracking.png", caption: "Live GPS tracking dashboard." },
      { src: "/thesis/02-geofence-outside.png", caption: "Geofence alert when the vehicle is outside the zone." },
      { src: "/thesis/03-behavior-events.png", caption: "Driver-behaviour events by category." },
      { src: "/thesis/04-fuel-theft.png", caption: "Fuel-integrity / extraction detection." },
      { src: "/thesis/05-ai-intelligence.png", caption: "Gemini-assisted fleet intelligence." },
      { src: "/thesis/06-ai-analyst.png", caption: "AI analyst view of telemetry." },
      { src: "/thesis/07-postgres-stats.png", caption: "PostgreSQL ingest and query stats." },
      { src: "/thesis/08-telegram-report.jpg", caption: "Telegram fleet report from M&A_TrackerBOT." },
      { src: "/thesis/09-obd-vehicle.jpg", caption: "OBD-II unit installed on the Volvo FH16." },
      { src: "/thesis/10-obd-enclosure.jpg", caption: "Telemetry enclosure, assembled." },
      { src: "/thesis/14-obd2-connector.png", caption: "OBD-II connector and CAN interface." },
      { src: "/thesis/13-telegram-bot.png", caption: "Telegram bot for live snapshots and queries." },
    ],
    videos: [
      { src: "/thesis/12-field-test.mp4", caption: "In-vehicle prototype and live telemetry dashboard." },
      { src: "/thesis/11-obd-cad.mp4", caption: "OBD-II unit enclosure in Autodesk Inventor." },
    ],
    problem: [
      "Conventional GPS and OBD-II trackers are easy to disconnect or manipulate.",
      "In Indonesian logistics — fuel theft, intermittent connectivity, and long corridors — operators lose visibility the moment a device is unplugged or a signal is jammed.",
    ],
    solution: [
      "Designed and field-tested an independent Vehicle Telemetry Unit on ESP32-C3: OBD-II (MCP2515), GPS, LTE, dual differential fuel-flow sensors, tamper sensing, local storage, and solar-assisted power that runs without vehicle ignition.",
      "Designed the OBD-II enclosure in Autodesk Inventor.",
      "Routed telemetry through MQTT into a dashboard with geofencing, six-category driver behaviour classification, Gemini-assisted intelligence, and a Telegram bot (M&A_TrackerBOT) for live snapshots and natural-language queries.",
      "Supervisors: Leonard Rusli and Rusman Rusyadi, Swiss German University.",
    ],
    techStack: [
      "ESP32-C3",
      "OBD-II / CAN",
      "GPS",
      "LTE / MQTT",
      "Differential fuel sensing",
      "Autodesk Inventor",
      "PostgreSQL",
      "Gemini API",
      "Telegram",
    ],
    outcome: [
      "Field-validated on a Volvo FH16 (8,500 kg) along the Tangerang–Alam Sutera corridor, April–May 2026.",
      "Detected fuel extraction with the cap closed; classified 295 behavioural events with zero false positives in baseline operation.",
      "Ingested 13,700 telemetry records at 290 µs mean write latency and 99.99% cache hit rate; delivered AI PDF fleet reports on Telegram in under two minutes.",
      "Status: completed thesis, field-tested production deployment.",
    ],
    books: [
      { src: "/books/thesis.pdf", title: "Thesis" },
      { src: "/books/telemetry-manual.pdf", title: "User manual" },
    ],
  },
  {
    id: "amr-ros",
    name: "Autonomous Mobile Robot — ROS & LiDAR",
    tagline: "SGU Hybrid and Electric Vehicles lab platform: ROS 2 perception, LiDAR mapping, and indoor navigation.",
    category: "technology",
    thumbnail: "/practice/amr-sgu.jpg",
    gallery: [
      { src: "/practice/amr-sgu.jpg", caption: "AMR platform in the SGU Hybrid and Electric Vehicles lab." },
      { src: "/practice/amr-internals.jpg", caption: "Onboard compute, power, and sensor wiring." },
      { src: "/practice/amr-ros.jpg", caption: "ROS 2 Jazzy / RViz LaserScan during mapping." },
    ],
    problem:
      "Indoor autonomous movement needs reliable perception and localization on a constrained research platform — mapping the room, seeing obstacles, and keeping the stack inspectable while the hardware is still open.",
    solution: [
      "Integrated an industrial mobile base in Swiss German University’s Hybrid and Electric Vehicles lab.",
      "Mounted a depth camera and proximity sensors on the chassis, with onboard compute over Ethernet.",
      "Ran a ROS 2 Jazzy stack with RViz LaserScan visualization for mapping and obstacle-aware navigation.",
    ],
    techStack: ["ROS 2 Jazzy", "RViz", "LiDAR / LaserScan", "Depth camera", "Ethernet", "Embedded power"],
    outcome: [
      "Built and operated the platform in the SGU lab for mapping, localization, and indoor navigation development.",
      "Status: lab research and engineering.",
    ],
  },
  {
    id: "siemens-pulomas",
    name: "Siemens Pulomas Internship",
    tagline: "SGU internship at PT Siemens Indonesia: sheet-metal machines, shop-floor IoT, Node-RED, and a Raspberry Pi panel project.",
    category: "technology",
    thumbnail: "/siemens/nodered-dashboard.jpg",
    gallery: [
      { src: "/siemens/nodered-dashboard.jpg", caption: "PT Siemens Indonesia Node-RED dashboard — sensor values and working hours." },
      { src: "/siemens/nodered-flow.jpg", caption: "Node-RED flow programmed from the machine IoT cube." },
      { src: "/siemens/sensor-test-tool.png", caption: "SENSOR Acceptance Test Tool on the Pulomas shop floor." },
      { src: "/siemens/s7-1200.jpg", caption: "SIMATIC S7-1200 and SITOP PSU100M in a wired control enclosure." },
      { src: "/siemens/cabinet.jpg", caption: "Industrial cabinet hardware documented on the line." },
      { src: "/siemens/iot-project.png", caption: "Raspberry Pi home-automation distribution panel — final project with Ahmed." },
      { src: "/siemens/production-flow.png", caption: "LV production flow at Pulomas." },
      { src: "/siemens/trubend.png", caption: "TruBend 3100 sheet-metal bending line." },
      { src: "/siemens/trupunch.jpg", caption: "TruPunch 5000 — sharp-edge and nesting notes." },
    ],
    problem: [
      "The Pulomas factory needed shop-floor visibility and cleaner sheet-metal work.",
      "TruPunch 5000 left sharp edges that were hand-deburred.",
      "Nesting could stall when a shape needed more tools than the turret held, and machine data was hard to see remotely.",
    ],
    solution: [
      "Installed sensors and programmed Node-RED from the IoT cube: a PT Siemens Indonesia dashboard for sensor values and working hours, with Telegram, WhatsApp, and email alerts on temperature and runtime.",
      "Proposed a dual-disc tool so TruPunch could treat edges in the same pass as cutting, and flagged the 18-tool nesting limit for Trumpf support.",
      "Documented LV production flow and industrial hardware in use — SIMATIC S7-1200, SITOP PSU100M, SENSOR Acceptance Test Tool, PULS 24 V supply, Phoenix Contact Ethernet, Beckhoff C6015, YR40.241 redundancy, FL MGUARD VPN.",
      "Final project with Ahmed: Raspberry Pi home-automation distribution panel, supervisor Matlaul Anwar.",
    ],
    techStack: [
      "Node-RED",
      "IoT cube",
      "Telegram / WhatsApp",
      "Raspberry Pi",
      "TruBend 3100",
      "TruPunch 5000",
      "SIMATIC S7-1200",
      "Industrial Ethernet",
    ],
    outcome: [
      "Passed the IoT competency.",
      "Completed the Siemens Regional IoT Training Program (APAC) — a Siemens-led regional program with hands-on practical exercises and real industrial use cases.",
      "After Siemens, Coursera, and LinkedIn certificates, the supervisor asked him to organise the training centre.",
      "Status: completed internship, November 2023 – January 2024.",
    ],
  },
  {
    id: "delivery-robot",
    name: "Autonomous Delivery Robot",
    tagline: "A mechatronics platform for practical autonomous delivery, combining mechanics, electronics, and control.",
    category: "technology",
    listed: false,
    problem:
      "Campus and indoor delivery still depends on people for short, repeatable tasks. The engineering challenge is reliable navigation and motion control on a constrained, low-cost platform.",
    solution: [
      "Built an autonomous mobile robot for cup-of-water delivery using ESP32, GPS, sensors, BTS7960 motor drive, SIM7080 communications, encoder-based odometry, steering control, and PID tuning (KP 1.7, KI 0, KD 1.2).",
    ],
    techStack: ["ESP32", "PID Control", "GPS", "SIM7080", "Motor Control", "Sensors"],
    outcome: [
      "Demonstrated a full mechatronics stack — mechanical design, electronics, communications, and closed-loop control — consistent with a Swiss German University mechatronics programme.",
      "Status: completed engineering project.",
    ],
  },
  {
    id: "washup",
    name: "WashUp",
    tagline: "Mobile app for on-demand car wash: AI scheduling, service booking, and vehicle location.",
    category: "technology",
    thumbnail: "/apps/washup.png",
    gallery: [{ src: "/apps/washup.png", caption: "WashUp — home, smart scheduling, and vehicle location." }],
    problem:
      "Booking a wash still means calling around, guessing the weather, and hoping a partner is free at the right hour.",
    solution: [
      "Designed WashUp: a mobile app with WashUp AI recommendations (vehicle, weather, partner availability).",
      "Smart time slots, Quick Wash and Deepdive services with listed prices, and a map to set the vehicle location.",
    ],
    techStack: ["Mobile UI", "AI scheduling", "Maps"],
    outcome: [
      "App screens for home, smart scheduling, and location.",
      "Status: product design.",
    ],
    books: [{ src: "/books/washup.pdf", title: "WashUp deck" }],
  },
  {
    id: "ev-charging",
    name: "Smart EV Charging",
    tagline: "Market, partnership, and technology exploration for Indonesia’s charging ecosystem.",
    category: "strategy",
    problem: [
      "Indonesia’s EV transition needs more than imported hardware.",
      "Operators need market access, corporate partners, and an analytics layer that makes a charging network manageable.",
    ],
    solution: [
      "Explored a smart-charging venture combining Chinese technology providers, Indonesian corporate partners, AI analytics, and operational dashboards.",
      "Focused on market development and technology integration rather than product invention alone.",
    ],
    techStack: ["EV Infrastructure", "Partnerships", "AI Analytics", "Market Development"],
    outcome: [
      "Mapped partnership routes with major Indonesian companies and framed the commercial model for smart charging.",
      "Status: opportunity and partnership development.",
    ],
  },
];

export function isListed(project) {
  return project.listed !== false;
}

export function listedProjects() {
  return projects.filter(isListed);
}
