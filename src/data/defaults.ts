import type { Experience, Profile, Project, Publication, SiteContent, SkillGroup } from "@/lib/types";

/**
 * Built-in content. The site shows this until a database is connected, and
 * the admin dashboard imports it into the database on first login. After
 * that, edit content from /admin instead of this file.
 */

const profile: Profile = {
  name: "Laksamana Dzikri Al Jauzi",
  shortName: "Dzikri",
  roles: ["Full Stack Developer", "Edge AI Engineer", "Problem Solver"],
  location: "Semarang, Indonesia",
  email: "laksamanadzikri9@gmail.com",
  photo: "/images/profile/photo.webp",
  cvUrl: "/cv/CV_Laksamana_Dzikri.pdf",
  available: true,
  availabilityText: "Open to opportunities",
  intro:
    "I build production web platforms end-to-end and squeeze real-time performance out of AI on edge hardware. From a Laravel or Next.js app serving real users to a perception pipeline running at 25 FPS on a Jetson, I care about the same thing: software that is fast, reliable, and actually ships.",
  github: "https://github.com/jauzi-anything",
  linkedin: "https://www.linkedin.com/in/dzikri-aljauzi",
  aboutWho:
    "I'm a Computer Engineering Technology graduate from Semarang State Polytechnic who works across two worlds: full-stack web development and applied AI research. I've shipped and maintained production websites for a company, and built edge perception systems for autonomous vehicles in research labs.",
  aboutApproach:
    "I start from the problem, measure before optimizing, and keep things simple enough to maintain. Whether it's a role-based admin dashboard or an A* planner, I aim for clean architecture, measurable results, and an interface people can use without a manual.",
  aboutNote: "Currently open to full-time roles in full-stack web & applied AI.",
  chips: ["Fresh Graduate · GPA 3.61", "Next.js & Laravel", "Edge AI on Jetson"],
  marquee: ["Full Stack Developer", "Edge AI Engineer", "Next.js", "Laravel", "TensorRT", "Clean Code"],
  details: [
    { label: "Name", value: "Laksamana Dzikri Al Jauzi" },
    { label: "Based in", value: "Semarang, Indonesia" },
    { label: "Education", value: "B.A.Sc. Computer Engineering Technology" },
    { label: "Campus", value: "Semarang State Polytechnic" },
    { label: "GPA", value: "3.61 / 4.00" },
    { label: "Graduated", value: "September 2026" },
  ],
  stats: [
    { value: 115, suffix: "×", label: "faster A* path planner after optimization" },
    { value: 25, suffix: " FPS", label: "real-time edge perception on Jetson Orin NX" },
    { value: 50, suffix: "K+", label: "multi-sensor driving records engineered" },
    { value: 3, suffix: "", label: "production-grade platforms shipped" },
  ],
};

const experiences: Experience[] = [
  {
    id: "bebas-digital",
    role: "Full Stack Web Developer",
    company: "Bebas Digital Indonesia",
    type: "",
    location: "Indonesia",
    period: "Dec 2026 — Present",
    summary:
      "Build front-end interfaces, RESTful APIs, and database-backed features across Next.js and Laravel in a PR-reviewed development team, while supporting production deployments and server operations.",
    highlightValue: "2 stacks",
    highlightLabel: "Next.js & Laravel in production",
    points: [
      "Build front-end interfaces, RESTful APIs, and database-backed features using Next.js (TypeScript, Prisma) and Laravel (Inertia.js, React, Tailwind CSS) in a PR-reviewed development team.",
      "Implement and maintain role-based access control (RBAC) across user-facing and admin modules.",
      "Investigate and ship production bug fixes to keep live web platforms stable and reliable.",
      "Handle Linux VPS deployments, server maintenance, and Cloudflare DNS and proxy configuration.",
    ],
    tags: ["Next.js", "TypeScript", "Prisma", "Laravel", "Inertia.js", "React", "Tailwind CSS", "RESTful APIs", "Linux VPS", "Cloudflare"],
    logo: "/images/experience/bebas-digital-indonesia/logo.webp",
    gallery: [],
    published: true,
  },
  {
    id: "polines",
    role: "Research Assistant",
    company: "Semarang State Polytechnic",
    type: "Research",
    location: "Semarang, Indonesia",
    period: "Feb 2026 — Aug 2026",
    summary:
      "Research assistant to my lecturer's doctoral research on autonomous-vehicle perception, alongside my thesis on a closely related topic. My part was not the model itself but getting it to run in real time on edge AI hardware.",
    highlightValue: "219→2 ms",
    highlightLabel: "A* planner latency",
    points: [
      "Joined the team with a fellow student to support our lecturer's research; in return we could use the lab's facilities to build our thesis projects.",
      "The team developed YOLO-AFPA, an object and distance detection model. I focused on deploying it to edge AI: real-time inference software and quantization for NVIDIA Jetson Orin NX.",
      "Deployed detection models via ONNX Runtime and TensorRT with FP16/INT8; FP16 reduced latency by 31% (36.6 → 25.3 ms) with under 0.2-point mAP50 loss.",
      "Built an end-to-end edge perception and path-planning system on the Jetson: YOLO detection, stereo depth, BEV projection, occupancy grid mapping, and A* planning, running at ~25 FPS.",
      "Optimized the A* planner with Numba JIT, lookup tables, and a weighted heuristic, cutting latency from 219 ms to ~2 ms (~115×) with identical output paths.",
      "Outputs: the Edge Perception & Planner project, a paper in Jurnal Nasional Teknik Elektro, and two copyright registrations (HKI): the YOLO-AFPAMCD model and Mevision, the real-time object detection system.",
    ],
    tags: ["Python", "YOLO", "TensorRT", "ONNX Runtime", "Quantization", "Numba", "Jetson Orin NX"],
    logo: "/images/experience/research-assistant-polines/logo.webp",
    gallery: [
      { url: "/images/experience/research-assistant-polines/thesis-presentation.webp", caption: "Presenting my thesis on BEV and occupancy grid path planning" },
      { url: "/images/experience/research-assistant-polines/jetson-dev-setup.webp", caption: "Development setup with the Jetson and its display" },
      { url: "/images/experience/research-assistant-polines/jetson-workstation.webp", caption: "Testing inference on the Jetson in the lab" },
      { url: "/images/experience/research-assistant-polines/final-project-expo.webp", caption: "Final project exhibition, Department of Electrical Engineering" },
      { url: "/images/experience/research-assistant-polines/final-project-expo-visit.webp", caption: "Demonstrating the system to a visitor at the exhibition" },
    ],
    published: true,
  },
  {
    id: "brin",
    role: "Research Intern",
    company: "National Research and Innovation Agency (BRIN)",
    type: "Internship",
    location: "Indonesia",
    period: "Aug 2025 — Dec 2025",
    summary:
      "Learned smart mechatronics at BRIN's Research Center for Smart Mechatronics, working on MEVI, an autonomous driving car. After several hands-on mechatronics experiments, my final project was an end-to-end autonomous driving dataset.",
    highlightValue: "6",
    highlightLabel: "sensors synchronized",
    points: [
      "Tried several mechatronics projects around the MEVI autonomous car, learning through trial and error on real hardware.",
      "Final project: an end-to-end autonomous driving dataset, with a 50,000-record pipeline that synchronizes 6 multi-modal sensors: cameras, LiDAR, IMU, GPS, and wheel encoders.",
      "Prototyped a predictive model for waypoint navigation and analyzed training loss to establish baselines for obstacle avoidance.",
      "Redesigned the UI/UX of the MEVI dashboard and supported the work behind its copyright registration (HKI), Dashboard MEVI PLUS.",
    ],
    tags: ["Mechatronics", "Python", "LiDAR", "Sensor Fusion", "Deep Learning", "UI/UX"],
    logo: "/images/experience/research-intern-brin/logo.webp",
    gallery: [
      { url: "/images/experience/research-intern-brin/mevi-field-test.webp", caption: "Field test with the MEVI autonomous car" },
      { url: "/images/experience/research-intern-brin/mevi-road-test.webp", caption: "MEVI on a test drive around the campus" },
      { url: "/images/experience/research-intern-brin/mevi-cockpit.webp", caption: "Driver's view of the MEVI cockpit and dashboard" },
      { url: "/images/experience/research-intern-brin/mevi-lab-work.webp", caption: "Working on MEVI in the lab" },
      { url: "/images/experience/research-intern-brin/brin-team.webp", caption: "With the team at the Research Center for Smart Mechatronics" },
      { url: "/images/experience/research-intern-brin/mevi-lab-team.webp", caption: "In the lab with the autonomous vehicles" },
    ],
    published: true,
  },
];

const projects: Project[] = [
  {
    id: "easy-canbus-analytics",
    slug: "easy-canbus-analytics",
    title: "Easy CANBUS Analytics",
    tagline: "Browser-based EV CAN bus telemetry & efficiency analyzer",
    year: "2026",
    category: "data",
    role: "Solo Developer",
    status: "live",
    duration: "Dec 2026",
    description:
      "A local-first, offline-capable PWA that turns Vector ASC CAN bus logs and DBC files into EV efficiency analytics, energy flow breakdowns, BI-style briefings, and Excel, PNG, or CSV exports — processed 100% in the browser without uploading vehicle data.",
    overview:
      "Easy CANBUS Analytics is a local-first web application built to simplify electric vehicle (EV) telemetry analysis. It lets engineers drop Vector ASC CAN bus log recordings and DBC definition files straight into the browser to inspect efficiency (km/kWh), energy distribution, signal behavior, and data quality — with no software installation and no cloud uploads.\n\nThe entire pipeline — folder/ZIP intake, multi-encoding DBC parsing (UTF-8, GBK/GB18030, Windows-1252), 11-bit/29-bit CAN frame and multiplexed signal decoding, time-series resampling, V×I and SOC efficiency calculations, and Excel/PNG/CSV report generation — runs inside dedicated Web Workers. Analysis results, vehicle profiles, signal templates, and briefing layouts are persisted locally in IndexedDB so saved reports reopen offline.\n\nBuilt from the ground up as a solo project, the live demo ships with a built-in synthetic 2-day EV route dataset so visitors can explore every analytics tab, chart, and export workflow immediately without needing real CAN logs.",
    problem:
      "Electric vehicle testing generates thousands of raw CAN bus log files across multi-day routes, but turning those recordings into clear engineering answers is usually fragmented and slow. Engineers often juggle ad-hoc scripts, manual Excel sheets, and separate charting tools just to compare daily efficiency, separate traction from auxiliary power consumption, or spot signal anomalies.\n\nAt the same time, operational vehicle logs are large and confidential. Uploading raw telemetry to a remote server raises data-privacy concerns and adds infrastructure overhead, while processing multi-day logs directly in a browser requires careful memory budgeting so the interface stays responsive and never crashes.",
    solution:
      "I designed a 100% client-side, event-driven architecture separating the React UI from two specialized Web Workers: an Engine Worker (parsing, decoding, aggregation, efficiency math, memory estimation) and an Export Worker (XLSX, CSV, PNG, and ZIP generation). Workers communicate over a command/event bus without polling, while compressed binary grids and metadata live in IndexedDB alongside a pre-flight feasibility check that estimates RAM and runtime before a run starts.\n\nTo deliver complete insights without leaving the app, the workspace provides interactive analytics tabs (Overview, Efficiency, Energy Flow, synchronized Signals with raw-frame zoom, and Data Quality) plus a BI-style Briefing Dashboard Builder with 6 widget types, reusable templates, fullscreen presentation mode, and PDF printing.\n\nFor production, the app is packaged in a multi-stage Docker image (Node 24 builder to unprivileged Nginx on port 3000) with strict COOP, COEP, and CSP headers behind Traefik and Cloudflare. GitHub Actions CI/CD runs typecheck, lint, 41 unit tests, image build, header/SPA/PWA smoke tests, and a 13-step Playwright E2E suite against the production container before pushing to GHCR and deploying to the VPS over Tailscale SSH.",
    learnings:
      "Building a heavy telemetry-processing pipeline entirely inside the browser showed that memory architecture and user transparency matter more than raw parsing speed: pre-flight memory budgeting, compact binary grid storage in IndexedDB, and safe cross-tab database schema migrations are what keep the app stable in real use. Running Playwright E2E tests directly against the production Nginx container in CI also proved its worth by catching a strict CSP mismatch (inlined font data: URIs) before it ever reached production.",
    points: [
      "Designed a client-only architecture using dedicated Web Workers, a command/event bus, IndexedDB persistence, and offline PWA support.",
      "Built a multi-encoding DBC parser (UTF-8, GBK/GB18030, Windows-1252) supporting 29-bit CAN IDs, multiplexed signals, and automatic EV efficiency signal detection.",
      "Created a pre-flight feasibility estimator that projects RAM and runtime and suggests resolution or day-range adjustments before processing starts.",
      "Built interactive EV analytics views: daily efficiency (V×I & SOC), energy flow diagrams (Sankey & auxiliary donut), synchronized uPlot signal charts with raw-frame zoom, and data quality scoring.",
      "Developed a BI-style Briefing Dashboard Builder with 6 widget types (KPI, timeseries, scatter, histogram, summary, note), reusable templates, pin-from-signals, fullscreen Present mode, and JSON layout export/import.",
      "Implemented an offline Export Worker generating Excel workbooks (.xlsx), PNG charts, time-series CSV, and raw CSV as ZIP bundles or direct local folder output.",
      "Added workspace productivity features: built-in 2-day synthetic EV sample report, side-by-side analysis comparison, Command Palette (Ctrl/Cmd+K), dark mode, and mobile-responsive layout.",
      "Shipped an unprivileged Nginx Docker image (strict CSP/COOP/COEP) with GitHub Actions CI/CD covering 41 unit tests, container smoke tests, 13-step Playwright E2E, GHCR publishing, and Tailscale SSH auto-deploy.",
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Vite 8",
      "IndexedDB",
      "Web Workers",
      "uPlot",
      "PWA",
      "Docker",
      "Nginx",
      "Traefik",
      "Cloudflare",
      "GitHub Actions",
      "Playwright",
      "Vitest",
      "Git",
    ],
    features: [
      {
        title: "Zero-Upload Local Processing",
        description: "All DBC parsing, Vector ASC decoding, and analytics run in local browser Web Workers; vehicle logs never leave the device.",
      },
      {
        title: "Pre-Flight Memory Feasibility Check",
        description: "Estimates RAM usage and runtime before processing starts, with one-click adjustments when a dataset nears browser memory limits.",
      },
      {
        title: "EV Efficiency & Energy Breakdown",
        description: "Computes daily km/kWh via V×I and SOC methods, maps traction vs. auxiliary energy flow, and summarizes vehicle operating hours.",
      },
      {
        title: "Synchronized Signal Explorer",
        description: "High-speed uPlot time-series charts with cross-signal zoom sync, 1/2-column layouts, category filters, and raw-frame inspection.",
      },
      {
        title: "BI-Style Briefing Dashboard Builder",
        description: "Builds presentation-ready briefings from built-in or custom templates (KPI, timeseries, scatter, histogram, summary, note) with fullscreen mode and PDF print.",
      },
      {
        title: "Multi-Format Offline Export",
        description: "Generates Excel (.xlsx) workbooks, PNG charts, time-series CSV, and raw CSV directly in the browser as ZIP archives or to a local folder.",
      },
      {
        title: "Built-in Sample Report & Comparison",
        description: "Includes a 2-day synthetic EV route dataset for instant exploration, plus side-by-side metric comparison between two saved analyses.",
      },
      {
        title: "Workspace UX, Dark Mode & Offline PWA",
        description: "Features a Command Palette (Ctrl/Cmd+K), vehicle profile and signal template management, light/dark themes, responsive layout, and full offline access.",
      },
    ],
    metrics: [
      { value: "100% Local", label: "in-browser processing, zero log uploads" },
      { value: "Offline PWA", label: "works offline after the first visit" },
      { value: "41+ Tests", label: "unit, 13-step E2E & Docker smoke tests in CI" },
      { value: "4 Formats", label: "Excel (.xlsx), PNG charts, time-series & raw CSV" },
    ],
    gallery: [
      {
        url: "/images/projects/easy-canbus-analytics/01-cover-overview.webp",
        caption: "EV analysis overview: distance and km/kWh KPIs, daily efficiency trends, and automatic insights computed in the browser",
      },
      {
        url: "/images/projects/easy-canbus-analytics/02-landing-and-intake.webp",
        caption: "Tool-first workspace and local DBC + Vector ASC file intake with automatic EV efficiency signal detection",
      },
      {
        url: "/images/projects/easy-canbus-analytics/03-signal-picker-feasibility.webp",
        caption: "Signal picker with categories, sparkline previews, and pre-flight memory and runtime feasibility checks",
      },
      {
        url: "/images/projects/easy-canbus-analytics/04-energy-flow-and-efficiency.webp",
        caption: "Daily energy breakdown (traction, auxiliaries, regen) and auxiliary load donut (air compressor, steering pump, HVAC)",
      },
      {
        url: "/images/projects/easy-canbus-analytics/05-signals-explorer.webp",
        caption: "Synchronized uPlot time-series explorer with 2-column layout, average lines, interactive zoom, and pin-to-Briefing",
      },
      {
        url: "/images/projects/easy-canbus-analytics/06-briefing-builder-dark.webp",
        caption: "Briefing Dashboard Builder in dark mode: KPI widgets, Motor Torque vs RPM scatter plot, and speed distribution histogram",
      },
      {
        url: "/images/projects/easy-canbus-analytics/07-export-and-quality.webp",
        caption: "Data quality score, multi-format export dialog (Excel, PNG, CSV/ZIP), and local IndexedDB storage management",
      },
    ],
    coverImage: "/images/projects/easy-canbus-analytics/01-cover-overview.webp",
    preview: "dashboard",
    liveUrl: "https://canbus.jauzi.my.id",
    repoUrl: "https://github.com/jauzi-anything/easy-canbus-analytics",
    featured: true,
    published: true,
  },
  {
    id: "maven-roasters-bi",
    slug: "maven-roasters-bi",
    title: "Maven Roasters Sales Analysis",
    tagline: "Business intelligence in Excel",
    year: "2026",
    category: "data",
    role: "Business Intelligence Analyst",
    status: "completed",
    duration: "Oct 2026",
    description:
      "Which products, stores, and hours drive a coffee chain's revenue? A full BI project in Excel, from business questions and KPIs to a tested, interactive dashboard with recommendations for the owner.",
    overview:
      "Maven Roasters is a coffee chain with three stores in New York. Its owner needs to plan stock, staff schedules, and promotions, and for that needs to know which products, stores, and hours carry the revenue.\n\nI took the BI analyst role and ran the project end to end in Microsoft Excel: business requirements, data preparation, data quality, transformation, data modeling, and an interactive dashboard with insights and recommendations.\n\nThe data is Maven Analytics' Coffee Shop Sales dataset (public domain, fictional): 149,116 transactions across 3 stores and 80 products, January to June 2023. This is a solo portfolio project. I used an AI assistant (Claude in Excel) for parts of the work and verified every figure with a second, independent calculation.",
    problem:
      "The owner had six months of raw transactions but no clear view of what drives revenue. The data also had problems that could quietly distort the numbers: duplicate rows, products sold at more than one price, untidy product names, and missing transaction IDs.",
    solution:
      "I turned the owner's needs into 8 business questions and 9 clearly defined KPIs. Before any analysis, I documented the source and license, built a data dictionary, and reconciled the working file against the original with zero differences.\n\nData issues were flagged in documented helper columns instead of being deleted, so the source data stays untouched. I then built a star schema (one fact table with product, store, and calendar tables) and a one-page dashboard: 4 KPI cards, 5 charts, and 3 slicers driven by 6 PivotTables. Each chart title states its conclusion and is calculated by formula, so it stays correct when the filters change.\n\nEvery dashboard number was tested against an independent calculation: 11/11 model checks, 8/8 transformation checks, 5/5 PivotTable checks, 4/4 KPI card checks, and slicer checks with zero difference.",
    learnings:
      "A dashboard is only as useful as the trust behind its numbers. Testing each figure a second way and writing down every data decision took more time than building the charts, but it is what makes the recommendations safe to act on. The dataset is fictional and covers only six months without cost or customer data, so the causes behind each insight are stated as hypotheses.",
    points: [
      "Turned the owner's needs into 8 business questions and 9 KPIs with precise definitions.",
      "Reconciled the working file with the source, then profiled data quality and ran exploratory analysis.",
      "Flagged 402 duplicate rows, 15 products with more than one price, 1,952 untidy product names, and 340 missing transaction IDs, without changing the source data.",
      "Built a star schema and a one-page dashboard with 4 KPI cards, 5 charts, and 3 slicers on 6 PivotTables.",
      "Tested every dashboard number against an independent calculation: 28/28 checks passed, with zero slicer differences.",
      "Delivered three insights: June revenue was 2.04× January, driven by more transactions rather than bigger baskets; revenue peaks at 10:00 and one store earns only 0.5% after 19:00; Coffee and Tea make up 66.7% of revenue.",
      "Recommended staffing and stock for June-level volume, scheduling around the hourly pattern, and reviewing tail products one by one before cutting them.",
    ],
    stack: ["Microsoft Excel", "PivotTables", "XLOOKUP", "SUMIFS", "Dynamic arrays", "Star schema", "Data visualization"],
    features: [
      { title: "Business questions & KPIs", description: "8 questions and 9 KPIs with precise definitions, agreed before any analysis." },
      { title: "Data reconciliation", description: "Working file matched to the source: 149,116 rows and total revenue, zero differences." },
      { title: "Data quality checks", description: "Completeness, uniqueness, validity, and consistency, plus whether the data can answer each question." },
      { title: "Exploratory analysis", description: "Descriptive statistics, IQR outliers, monthly trend, hourly pattern, hour-by-store heatmap, and Pareto." },
      { title: "Documented transformation", description: "Helper columns with a change log; data issues flagged, never deleted." },
      { title: "Star schema", description: "One fact table with product, store, and calendar tables, checked with 11 reconciliation tests." },
      { title: "Interactive dashboard", description: "4 KPI cards, 5 charts, and 3 slicers; one click updates every card and chart." },
      { title: "Insights & recommendations", description: "Three findings for the owner, each with evidence, limits, and a next step." },
    ],
    metrics: [
      { value: "149K", label: "transactions analyzed" },
      { value: "9", label: "KPIs defined" },
      { value: "28/28", label: "number checks passed" },
      { value: "0", label: "reconciliation differences" },
    ],
    gallery: [
      { url: "/images/projects/maven-roasters-bi/01-dashboard.webp", caption: "Dashboard: KPI cards, conclusion-style chart titles, and slicers for store, month, and category" },
      { url: "/images/projects/maven-roasters-bi/02-insights.webp", caption: "Summary for the owner: three insights, recommendations, and the calculations behind them" },
      { url: "/images/projects/maven-roasters-bi/03-kpi-definitions.webp", caption: "Business questions, KPI definitions, and time segments" },
      { url: "/images/projects/maven-roasters-bi/04-source-reconciliation.webp", caption: "Data source, license, inventory, and reconciliation with the original file" },
      { url: "/images/projects/maven-roasters-bi/05-data-dictionary.webp", caption: "Data dictionary for the 11 source columns" },
      { url: "/images/projects/maven-roasters-bi/06-data-quality.webp", caption: "Data quality findings and whether the data is fit for each question" },
      { url: "/images/projects/maven-roasters-bi/07-eda.webp", caption: "Exploratory analysis: descriptive statistics, outliers, trends, and charts" },
      { url: "/images/projects/maven-roasters-bi/08-transformation-log.webp", caption: "Transformation log: helper columns and decisions on data issues" },
      { url: "/images/projects/maven-roasters-bi/09-star-schema.webp", caption: "Star schema with 11 reconciliation tests and the lookup logic" },
      { url: "/images/projects/maven-roasters-bi/10-pivot-tests.webp", caption: "The six PivotTables behind the dashboard, tested against SUMIFS" },
      { url: "/images/projects/maven-roasters-bi/11-transactions.webp", caption: "Transaction data (columns A–K) and documented helper columns (L–Y)" },
    ],
    coverImage: "/images/projects/maven-roasters-bi/01-dashboard.webp",
    preview: "dashboard",
    liveUrl: "",
    repoUrl: "",
    featured: true,
    published: true,
  },
  {
    id: "edge-perception",
    slug: "edge-perception",
    title: "Edge Perception & Planner",
    tagline: "Real-time autonomy on Jetson",
    year: "2026",
    category: "ai",
    role: "Research Assistant",
    status: "research",
    duration: "Feb 2026 — Aug 2026",
    description:
      "A camera-to-path pipeline for an autonomous platform that detects obstacles, builds a bird's-eye occupancy map, and plans a route — all on a Jetson Orin NX in real time.",
    overview:
      "This research project puts a complete perception and planning stack on a single NVIDIA Jetson Orin NX. Camera frames go in; a drivable path comes out.\n\nThe pipeline runs YOLO object detection and stereo depth, projects the results into a bird's-eye view, builds an occupancy grid from it, and plans a path across that grid with A*. End to end, it runs at around 25 FPS on the device.\n\nThe road scenes in the screenshots are sample frames from the KITTI Vision Benchmark dataset (Geiger et al., Karlsruhe Institute of Technology and Toyota Technological Institute at Chicago), used under CC BY-NC-SA 3.0.",
    problem:
      "An autonomous platform has to perceive and plan on the hardware it carries. The first working version of the pipeline ran at about 4 FPS, too slow for real-time use, and the path planner alone took 219 ms per frame.",
    solution:
      "I optimized the pipeline stage by stage. The A* planner was rewritten around Numba JIT compilation, precomputed lookup tables, and a weighted heuristic, taking it from 219 ms to roughly 2 ms per plan while producing identical paths.\n\nOn the perception side, the detection models were exported through ONNX Runtime and TensorRT and evaluated at FP16 and INT8 precision. FP16 cut detection latency by 31% (36.6 ms to 25.3 ms) while costing less than 0.2 points of mAP50.",
    learnings:
      "The biggest gain did not come from the neural network. Speeding up the planner is what lifted the whole pipeline from 4 to 25 FPS, with no change in the paths it produces.",
    points: [
      "YOLO detection + stereo depth → BEV projection → occupancy grid → A* planning, at ~25 FPS end-to-end.",
      "A* planner optimized ~115× (219 ms → ~2 ms) with Numba JIT, lookup tables, and a weighted heuristic — identical output paths.",
      "TensorRT FP16 cut detection latency by 31% with under 0.2-point mAP50 loss.",
      "Registered as a computer program copyright (HKI): Mevision, a real-time object detection system (Reg. No. 001649100).",
    ],
    stack: ["Python", "YOLO", "TensorRT", "ONNX Runtime", "Numba", "NVIDIA Jetson"],
    features: [
      { title: "Object detection", description: "YOLO models deployed through ONNX Runtime and TensorRT." },
      { title: "Stereo depth", description: "Depth estimated from a stereo camera pair." },
      { title: "Bird's-eye projection", description: "Detections and depth are projected into a top-down view." },
      { title: "Occupancy grid", description: "The top-down view becomes a grid of free and blocked cells." },
      { title: "A* path planning", description: "A route is planned across the grid in about 2 ms." },
    ],
    metrics: [
      { value: "115×", label: "faster A* planner" },
      { value: "25 FPS", label: "end-to-end on Jetson Orin NX" },
      { value: "−31%", label: "detection latency with FP16" },
      { value: "<0.2", label: "mAP50 points lost" },
    ],
    gallery: [
      { url: "/images/projects/edge-perception/01-overview.webp", caption: "Overview: detection, depth, BEV, and occupancy grid side by side. Frames: KITTI dataset (CC BY-NC-SA 3.0)" },
      { url: "/images/projects/edge-perception/02-all-views.webp", caption: "All views running live on the Jetson. Frames: KITTI dataset (CC BY-NC-SA 3.0)" },
      { url: "/images/projects/edge-perception/03-detection.webp", caption: "Object detection with distance estimates and the planned path. Frames: KITTI dataset (CC BY-NC-SA 3.0)" },
    ],
    coverImage: "/images/projects/edge-perception/01-overview.webp",
    preview: "edge",
    liveUrl: "",
    repoUrl: "",
    featured: true,
    published: true,
  },
  {
    id: "mevi-dashboard",
    slug: "mevi-dashboard",
    title: "MEVI Vehicle Dashboard",
    tagline: "Autonomous vehicle UI & data",
    year: "2025",
    category: "ai",
    role: "Research Intern · BRIN",
    status: "completed",
    duration: "Aug 2025 — Dec 2025",
    description:
      "A redesigned operator dashboard for the MEVI autonomous vehicle, plus the data pipeline behind its driving model.",
    overview:
      "During my internship at Indonesia's National Research and Innovation Agency (BRIN), I worked on MEVI, an autonomous vehicle project. My work covered two ends of the system: the dashboard operators use to run the vehicle, and the dataset used to train its driving model.",
    problem:
      "The vehicle's dashboard made its core functions harder to reach than they should be. Separately, training a driving model needs recordings from several different sensors lined up in time — cameras, LiDAR, IMU, GPS, and wheel encoders each produce data in their own format and at their own rate.",
    solution:
      "I redesigned the dashboard's UI/UX so the functions operators use most are more accessible. For the data side, I engineered a pipeline that synchronizes all six sensors into a single driving dataset of 50,000 records.\n\nOn top of that dataset I prototyped a predictive model for waypoint navigation and analyzed its training loss to establish baselines for obstacle avoidance.",
    learnings: "",
    points: [
      "Reworked the dashboard UI/UX so core vehicle functions are easier to reach and read.",
      "50,000-record dataset pipeline synchronizing cameras, LiDAR, IMU, GPS, and encoders.",
      "Waypoint-navigation model prototype with loss analysis to set obstacle-avoidance baselines.",
    ],
    stack: ["UI/UX", "Python", "Sensor Fusion", "Deep Learning"],
    features: [
      { title: "Dashboard redesign", description: "Core vehicle functions made more accessible to operators." },
      { title: "Sensor synchronization", description: "Cameras, LiDAR, IMU, GPS, and encoders aligned into one dataset." },
      { title: "Waypoint model", description: "A predictive navigation prototype with baseline loss analysis." },
    ],
    metrics: [
      { value: "50K", label: "driving records" },
      { value: "6", label: "sensors synchronized" },
    ],
    gallery: [
      { url: "/images/projects/mevi-dashboard/01-map.webp", caption: "Dashboard redesign: navigation view" },
      { url: "/images/projects/mevi-dashboard/02-data.webp", caption: "Dashboard redesign: data visualization view" },
      { url: "/images/projects/mevi-dashboard/03-vehicle.webp", caption: "Vehicle model shown in the dashboard" },
    ],
    coverImage: "/images/projects/mevi-dashboard/01-map.webp",
    preview: "dashboard",
    liveUrl: "",
    repoUrl: "",
    featured: true,
    published: true,
  },
  {
    id: "autonomous-driving-dataset",
    slug: "autonomous-driving-dataset",
    title: "End-to-End Autonomous Driving Dataset",
    tagline: "Multimodal driving data pipeline",
    year: "2025",
    category: "ai",
    role: "Research Intern · BRIN",
    status: "research",
    duration: "Aug 2025 — Dec 2025",
    description:
      "A pipeline that records, synchronizes, and labels multimodal driving data from a test vehicle, for training end-to-end autonomous driving models.",
    overview:
      "End-to-end driving models learn to steer and brake straight from sensor data. Training them needs recordings in which camera, depth, LiDAR, and vehicle state line up frame by frame.\n\nThis was my final project as a research intern at BRIN, built around the MEVI test vehicle. It covers the whole path from the sensors on the car to a labeled, per-frame dataset. The dataset and code are not public; this page shows a preview of my contribution.",
    problem:
      "Each sensor on the vehicle produces data in its own format and at its own rate. A camera frame, a LiDAR sweep, and a steering reading taken at the same moment arrive as separate streams, and a driving model cannot learn from them until they are matched in time and labeled.",
    solution:
      "I integrated the sensors under ROS so that one launch file records everything to a rosbag. A ROS node then synchronizes camera, depth, and LiDAR by timestamp and exports every frame with its sensor and control readings.\n\nA preprocessing stage adds what training needs: routes and local waypoints from GPS and AHRS, IMU yaw drift correction, and semantic labels for camera images and LiDAR point clouds. In poor lighting, LiDAR odometry replaces visual-inertial odometry for the vehicle pose.",
    learnings:
      "Most of the work in a driving dataset is not the model but the plumbing: getting clocks, formats, and coordinate frames to agree. Visualizing every frame early made sync and labeling errors easy to spot.",
    points: [
      "Integrated a ROS sensor suite on the test vehicle: ZED 2i stereo RGB-D camera, Velodyne VLP-16 LiDAR, IMU, GPS, and steering and velocity feedback from Teensy microcontrollers, all recorded from one launch file.",
      "Built a ROS node that time-synchronizes camera, depth, and LiDAR with message_filters and exports each frame as RGB, depth, point cloud, and YAML metadata.",
      "Built preprocessing for routes and waypoints, IMU yaw drift correction, and semantic labels for camera images (SegFormer) and LiDAR point clouds (PolarSeg), with domain adaptation for night images.",
      "Used LeGO-LOAM LiDAR odometry for the vehicle pose in poor lighting, such as at night or in glare.",
      "Generated multi-view visualizations for every frame to check data quality, and containerized the environment with Docker.",
    ],
    stack: ["ROS", "Python", "OpenCV", "NumPy", "PyTorch", "SegFormer", "LeGO-LOAM", "Docker", "Linux"],
    features: [
      { title: "Sensor integration", description: "Stereo camera, LiDAR, IMU, GPS, and vehicle feedback recorded together under ROS." },
      { title: "Time synchronization", description: "Camera, depth, and LiDAR matched by timestamp and exported frame by frame." },
      { title: "Routes and waypoints", description: "Generated from GPS and AHRS, with IMU drift corrected." },
      { title: "Semantic labels", description: "Segmentation for camera images and LiDAR point clouds, day and night." },
      { title: "Pose in low light", description: "LiDAR odometry keeps the vehicle pose reliable at night or in glare." },
      { title: "Frame visualizations", description: "A multi-view image per frame for checking data quality." },
    ],
    metrics: [
      { value: "50K", label: "driving records" },
      { value: "6", label: "sensors synchronized" },
    ],
    gallery: [
      { url: "/images/projects/autonomous-driving-dataset/01-frame-views.webp", caption: "One frame: RGB, depth, segmentation, LiDAR views, sensor readings, and waypoints" },
    ],
    coverImage: "/images/projects/autonomous-driving-dataset/01-frame-views.webp",
    preview: "generic",
    liveUrl: "",
    repoUrl: "",
    featured: true,
    published: true,
  },
];

const skills: SkillGroup[] = [
  {
    title: "Frontend",
    caption: "Interfaces that are fast, responsive, and easy to use.",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML/CSS"],
  },
  {
    title: "Backend & Data",
    caption: "APIs, auth, payments, and the databases behind them.",
    items: ["Laravel", "Inertia.js", "PHP", "Prisma", "PostgreSQL", "MySQL"],
  },
  {
    title: "DevOps & Cloud",
    caption: "Shipping it, and keeping it online.",
    items: ["Docker", "Nginx", "Cloudflare", "Vercel", "Railway", "Git"],
  },
  {
    title: "AI & Edge",
    caption: "Perception models tuned for real-time hardware.",
    items: ["Python", "YOLO", "TensorRT", "ONNX Runtime", "Numba", "NVIDIA Jetson"],
  },
];

/**
 * Papers, HKI, thesis and certificates. The Publications section stays hidden
 * while this list is empty. Example entry:
 *
 * {
 *   kind: "paper", // "paper" | "ip" | "thesis" | "certification" | "award"
 *   title: "Paper title",
 *   issuer: "Journal or conference name",
 *   year: "2026",
 *   authors: "L. D. Al Jauzi, A. Author",
 *   identifier: "10.xxxx/xxxxx",
 *   description: "One or two sentences on what it is about.",
 *   image: "/images/publications/paper-cover.webp",
 *   url: "https://doi.org/10.xxxx/xxxxx",
 * }
 */
const publications: Publication[] = [
  {
    kind: "paper",
    title: "Real-Time Edge Computing Framework for Autonomous Vehicles Using Two-Scale YOLO with ASPP-FPN-PANet Fusion",
    issuer: "Jurnal Nasional Teknik Elektro, Vol. 15 No. 3",
    year: "2026",
    authors: "Mardiyono, M. A. Riyadi, Y. Putrasari, Prayitno, K. Santoso, T. D. Atmaja, L. D. Al Jauzi, D. F. Supriyadi",
    identifier: "DOI 10.25077/jnte.v15n3.1648.2026",
    description:
      "A two-scale YOLOv8 variant with ASPP and FPN–PANet fusion, deployed on a Jetson Orin NX with TensorRT FP16: 60.75 FPS at 16.46 ms latency, 17.9% faster than the YOLOv8n baseline.",
    image: "",
    url: "https://doi.org/10.25077/jnte.v15n3.1648.2026",
  },
  {
    kind: "ip",
    title: "Model AI YOLO-AFPAMCD: Agregasi Fitur Multi-Skala ASPP-FPN-PANet dan Optimalisasi Wise-IoU v3 untuk Persepsi Kendaraan Otonom",
    issuer: "DJKI, Ministry of Law",
    year: "2026",
    authors: "Mardiyono, M. A. Riyadi, Y. Putrasari, Prayitno, L. D. Al Jauzi, D. F. Supriyadi",
    identifier: "Reg. No. 001593652",
    description: "Copyright registration (computer program) for the perception model behind the research above.",
    image: "",
    url: "/images/publications/hki-yolo-afpamcd.pdf",
  },
  {
    kind: "ip",
    title: "Mevision – Sistem Deteksi Objek Secara Real Time",
    issuer: "DJKI, Ministry of Law · held by BRIN",
    year: "2026",
    authors: "Y. Putrasari, Mardiyono, et al. (14 creators, incl. L. D. Al Jauzi)",
    identifier: "Reg. No. 001649100",
    description: "Copyright registration (computer program) for the real-time object detection system behind the Edge Perception & Planner project.",
    image: "",
    url: "/images/publications/hki-mevision.pdf",
  },
  {
    kind: "ip",
    title: "Dashboard MEVI PLUS",
    issuer: "DJKI, Ministry of Law · held by BRIN",
    year: "2026",
    authors: "N. Hasanah, B. Wahono, et al. (13 creators)",
    identifier: "Reg. No. 001220919",
    description: "Copyright registration (computer program) for the MEVI autonomous car dashboard, from BRIN's Research Center for Smart Mechatronics.",
    image: "",
    url: "/images/publications/hki-dashboard-mevi-plus.pdf",
  },
  {
    kind: "thesis",
    title: "Sistem Penentuan Jalur dan Titik Tuju Kendaraan Otonom Menggunakan Bird Eye View (BEV) dan Occupancy Grid Mapping (OGM)",
    issuer: "Semarang State Polytechnic",
    year: "2026",
    authors: "",
    identifier: "",
    description: "Path and destination planning for an autonomous vehicle from a bird's-eye view of the road and an occupancy grid map.",
    image: "",
    url: "",
  },
  {
    kind: "certification",
    title: "TOEIC Listening & Reading: 925",
    issuer: "ETS",
    year: "2025",
    authors: "",
    identifier: "",
    description: "Listening 485 and Reading 440, out of 495 each.",
    image: "",
    url: "/images/certifications/toeic-score-report.pdf",
  },
  {
    kind: "certification",
    title: "MikroTik Certified Network Associate (MTCNA)",
    issuer: "MikroTik",
    year: "2026",
    authors: "",
    identifier: "2602NA8024",
    description: "Valid for three years from February 2026.",
    image: "",
    url: "/images/certifications/mtcna.pdf",
  },
  {
    kind: "certification",
    title: "Big Data Analyst Associate",
    issuer: "SOLUSI247",
    year: "",
    authors: "",
    identifier: "SCA511-2306-2508012834",
    description: "Valid until August 2029.",
    image: "",
    url: "/images/certifications/solusi247-big-data-analyst.pdf",
  },
];

export const defaultContent: SiteContent = { profile, skills, publications, experiences, projects, source: "defaults" };
