export const briefs: Record<string, string[]> = {
  phishing: [
    "Determine whether a suspicious email warrants escalation.",
    "Correlate message clues with observed network destinations and record the evidence behind each conclusion.",
    "Compare the timeline with a known benign session. The lab models triage and does not establish whether a real device was compromised.",
  ],
  shield: [
    "Connect a motion event to a camera view and an alert while keeping device access separate from viewer access.",
    "A PIR sensor feeds the ESP32. The Pi receives telemetry over Wi-Fi and serves the camera feed and event history to the web and Windows clients.",
    "Our team verified the stream, dashboard and API. The 46 passing checks and 244 historical events came from an earlier regression run. A physical lock position test remains open.",
  ],
  monitor: [
    "Distinguish a sustained change from a brief spike across sensor samples.",
    "The ESP32 brings light, distance and temperature signals into one loop. The lab isolates the thermal rule to make it easier to test.",
    "Try 30°C at five minutes, then 31°C at four and five minutes. Only the last combination should warn. These are simulation checks. Physical calibration is a separate step.",
  ],
  recruitment: [
    "Reduce repeated data entry while keeping a recruiter responsible for final review.",
    "The Python prototype reads schedule fields from Google Sheets. Playwright maps them to the browser form. A revised appointment can make a draft stale.",
    "The exercise below models a proposed review step. Try a changed time and a missing time. Both should pause the workflow. A live pilot would measure corrections and completion time.",
  ],
  comparator: [
    "Produce a single valid comparison for each pair of two-bit numbers.",
    "Four VHDL architectures express the same relation. The interactive model shows the expected one-hot output for each input pair.",
    "Use equal operands, reverse an unequal pair and check both boundaries. An FPGA test would compare all 16 pairs across all four implementations against the same reference.",
  ],
  "home-lab": [
    "Serve the same application locally and publicly without making a personal computer a permanent hosting dependency.",
    "I used VMware NAT, Ubuntu, Docker Compose and a loopback port. A temporary outbound tunnel was the public test path. GitHub now triggers Vercel deployments.",
    "I checked container health, confirmed HTTP 200 locally and reviewed the listening sockets after shutdown. The tunnel registration confirmed a connection to Cloudflare, separate from the local HTTP check.",
  ],
  swiftride: [
    "Keep driver assignment independent of changing service tier prices.",
    "Customer, trip and driver classes hold state. A shared fare interface delegates pricing to the selected tier.",
    "A useful regression test holds distance and driver constant and changes the tier. Only the price should change. Additional tests would cover zero distance and no available driver.",
  ],
};
