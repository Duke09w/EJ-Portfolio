import data from "./portfolio.json";
export default data;
export type Portfolio = typeof data;
export type Project = Portfolio["projects"][number];
export const project = (id: string) => data.projects.find((p) => p.id === id)!;
export const path = (id: string) => "/projects/" + id;
const deployment = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const site =
  process.env.SITE_URL?.replace(/\/+$/, "") ||
  (deployment ? `https://${deployment}` : "http://localhost:3000");
export const sections = [
  "Home",
  "Education",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Entrepreneurship",
  "Contact",
];
export const logic = [
  "comparator",
  "alu",
  "multiplier",
  "rotator",
  "registers",
  "nor",
];
export const parts = [
  ["ESP32", "Reads device inputs and sends telemetry over Wi-Fi."],
  [
    "Raspberry Pi 5",
    "Hosts the local API, processes events and serves monitoring clients.",
  ],
  [
    "Camera",
    "Provides the local MJPEG feed. Camera streaming was demonstrated.",
  ],
  ["PIR sensor", "Reports motion to the controller."],
  ["OLED", "Provides local feedback on the earlier prototype."],
  ["Keypad", "Accepts user input on the earlier physical prototype."],
  [
    "Servo",
    "Actuates the prototype lock. Final physical feedback remains unverified.",
  ],
  ["Buzzer", "Provides an audible alarm on the earlier prototype."],
  ["LEDs", "Indicate local alarm state."],
  [
    "Wi-Fi",
    "Connects device telemetry and client requests to the local service.",
  ],
  ["Web dashboard", "Displays camera images and event history in a browser."],
  ["Windows client", "A C# and WPF interface for monitoring the system."],
];
