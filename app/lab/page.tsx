import {
  Experiment,
  Instruction,
  Routing,
  Handoff,
  Scheduling,
} from "../workbench";
import Link from "next/link";
import { logic, path, project } from "../data";
import { Security, Shield } from "../ui";
import Lab, { Heat } from "../lab";
export const metadata = { title: "Engineering lab" };
function category(id: string) {
  return (
    (
      {
        "home-lab": "Network infrastructure",
        os: "Operating systems",
        recruitment: "Software automation",
        shield: "Embedded systems",
        monitor: "Embedded systems",
        phishing: "Cybersecurity",
        cpu: "Computer architecture",
      } as Record<string, string>
    )[id] || "Digital logic"
  );
}
const objectives: Record<string, string> = {
  cpu: "Step through one simplified ADD instruction. Watch the program counter and register A, initially 4.",
  shield: "Trace motion from a sensor to an alert.",
  monitor: "Compare duration and temperature thresholds.",
  comparator: "Check when exactly one comparison output is active.",
  alu: "Explore overflow in six-bit arithmetic.",
  multiplier: "Compare eight-bit inputs and their full product.",
  rotator: "Follow a bit as it wraps around a word.",
  registers: "Write a value and check other addresses.",
  nor: "Compare each input pair with the NOR truth table.",
  phishing: "Follow an alert through an incident handoff.",
  os: "Compare mean waiting times with the same three jobs.",
  recruitment: "Spot stale appointments before a recruiter submits a form.",
  "home-lab": "Compare a local connection with a request from another device.",
};
export default function Labs() {
  return (
    <main className="wrap detail" id="main">
      <Link href="/#capabilities">← Portfolio</Link>
      <h1>Engineering lab</h1>
      <p>
        Experiment with simulated inputs. Each model links to the work behind
        it.
      </p>
      {[
        "cpu",
        "home-lab",
        "os",
        "recruitment",
        "shield",
        "monitor",
        ...logic,
        "phishing",
      ].map((id) => (
        <details id={id} key={id} className="labrow">
          <summary>
            <small>{category(id)}</small>
            {id === "cpu"
              ? "CPU instruction cycle"
              : id === "phishing"
                ? "Security operations"
                : project(id).title}
          </summary>
          <p>{objectives[id]}</p>
          <Experiment>
            {id === "cpu" ? (
              <Instruction />
            ) : id === "home-lab" ? (
              <Routing />
            ) : id === "os" ? (
              <Scheduling />
            ) : id === "recruitment" ? (
              <Handoff />
            ) : id === "shield" ? (
              <Shield />
            ) : id === "monitor" ? (
              <Heat />
            ) : id === "phishing" ? (
              <Security />
            ) : (
              <Lab id={id} />
            )}
          </Experiment>
          <a className="line" href={path(id === "cpu" ? "alu" : id)}>
            View project ↗
          </a>
        </details>
      ))}
    </main>
  );
}
