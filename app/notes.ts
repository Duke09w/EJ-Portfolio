export const notes = [
  {
    id: "shield",
    title: "Did the door actually lock?",
    tag: "Embedded systems",
    text: [
      "A keypad accepts a code. The ESP32 sends an event. The dashboard updates. It’s tempting to label the door locked at that point. But all the software knows is that the command traveled through the system.",
      "On SHIELD, I helped test wiring, keypad mappings and connectivity. Our team verified the camera feed, dashboard and API. An earlier regression run passed 46 checks and synchronized 244 historical events. Those software checks still leave a mechanical question open.",
      "My next test would pair the command with independent position feedback. I’d record the request time and the sensor response separately. If the response never arrives, the dashboard should show an unconfirmed state. That distinction matters to anyone relying on the display.",
    ],
  },
  {
    id: "recruitment",
    title: "Where I draw the line in hiring automation",
    tag: "Operations",
    text: [
      "Moving an interview creates a small chain of updates. A recruiter changes the schedule, copies the details into a form and checks the record. If the time changes again during that handoff, a perfectly copied value can still be wrong.",
      "I built a Python and Playwright prototype around the repetitive transfer between Google Sheets and a scheduling form. The narrow scope was deliberate. The tool can prepare fields while the recruiter retains responsibility for decisions.",
      "Before a pilot, I would test a missing time, a duplicate row and an interview rescheduled during entry. The question is whether the workflow stops for review. Only after those checks would I measure time saved.",
    ],
  },
  {
    id: "home-lab",
    title: "What HTTP 200 taught me about hosting",
    tag: "Infrastructure",
    text: [
      "When my portfolio container returned HTTP 200 inside Ubuntu, it proved the application could answer a local request. A browser on Windows still needed a path to that service.",
      "I bound Docker to the guest’s loopback interface and tested a temporary Cloudflare tunnel. That let me consider application health, network access and public availability separately.",
      "For the public portfolio I chose Vercel with GitHub deployments. I stopped the temporary tunnel and local container and restricted SSH to the private VMware subnet. The lab can now be powered down without taking the portfolio offline.",
    ],
  },
  {
    id: "comparator",
    title: "Sixteen inputs, one useful invariant",
    tag: "Digital design",
    text: [
      "Two two-bit numbers give four choices on each side. I can write out every pair in a four-by-four table and mark which output should be active.",
      "I implemented the comparator four ways in VHDL. For each pair, exactly one of less than, equal to and greater than should be high. But checking that rule alone would miss swapped outputs.",
      "A second check is to exchange the two operands. Equality should stay unchanged and the other two outputs should swap. Try 1 and 2 in the simulator, then reverse them.",
    ],
  },
];
