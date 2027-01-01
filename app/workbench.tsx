"use client";
import { useState } from "react";
export function Routing() {
  const [source, setSource] = useState("Private subnet"),
    [service, setService] = useState("SSH");
  const allowed =
    source === "Inside VM" ||
    (source === "Private subnet" && service === "SSH");
  return (
    <article>
      <small>Illustrative policy · Running services assumed</small>
      <div className="actions">
        <select
          aria-label="Request origin"
          value={source}
          onChange={(e) => setSource(e.target.value)}
        >
          {["Inside VM", "Private subnet", "Internet"].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        <select
          aria-label="Target service"
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          <option>SSH</option>
          <option>Portfolio</option>
        </select>
      </div>
      <div className="route">
        {source} → {service === "Portfolio" ? "Loopback binding" : "Firewall"} →{" "}
        {service}
      </div>
      <output>{allowed ? "Allowed" : "Blocked"}</output>
      <p>
        {service === "Portfolio"
          ? "Only requests originating inside the guest can connect directly to its loopback address."
          : "The example permits SSH from the private subnet and local machine. Other incoming sources are denied."}
      </p>
    </article>
  );
}
export function Scheduling() {
  const [policy, set] = useState("Arrival order"),
    [length, change] = useState(8);
  const jobs = [
    { id: "A", duration: length },
    { id: "B", duration: 2 },
    { id: "C", duration: 4 },
  ];
  if (policy === "Shortest first") jobs.sort((a, b) => a.duration - b.duration);
  const waits = jobs.map((_, i) =>
    jobs.slice(0, i).reduce((n, j) => n + j.duration, 0),
  );
  return (
    <article>
      <small>All three jobs arrive at time zero</small>
      <label>
        Job A duration · {length} ms
        <input
          type="range"
          min={1}
          max={12}
          value={length}
          onChange={(e) => change(+e.target.value)}
        />
      </label>
      <div className="actions">
        {["Arrival order", "Shortest first"].map((x) => (
          <button key={x} aria-pressed={policy === x} onClick={() => set(x)}>
            {x}
          </button>
        ))}
      </div>
      <div className="gantt">
        {jobs.map((j) => (
          <span style={{ flex: j.duration }} key={j.id}>
            {j.id}
          </span>
        ))}
      </div>
      <p>
        {jobs.map((j, i) => j.id + " waits " + waits[i] + " ms").join(" · ")}
      </p>
      <output>
        Mean wait {(waits.reduce((a, b) => a + b, 0) / 3).toFixed(2)} ms
      </output>
    </article>
  );
}
export function Handoff() {
  const [change, set] = useState("Unchanged"),
    [review, mark] = useState(false);
  return (
    <article>
      <small>Fictional interview · No applicant records</small>
      <p>Original appointment · 10:00 AM</p>
      <div className="actions">
        {["Unchanged", "Moved to 2 PM", "Missing time"].map((x) => (
          <button
            key={x}
            aria-pressed={change === x}
            onClick={() => {
              set(x);
              mark(false);
            }}
          >
            {x}
          </button>
        ))}
      </div>
      <button onClick={() => mark(true)}>Check before submission</button>
      <output>
        {!review
          ? "Awaiting check"
          : change === "Unchanged"
            ? "Match · Ready for recruiter review"
            : change === "Missing time"
              ? "Hold · Request the missing time"
              : "Hold · Refresh the draft and confirm the new time"}
      </output>
    </article>
  );
}
export function Print() {
  return (
    <button className="btn" onClick={() => window.print()}>
      Print this view
    </button>
  );
}

export function Experiment({ children }: { children: React.ReactNode }) {
  const [run, restart] = useState(0);
  return (
    <>
      <div key={run}>{children}</div>
      <button onClick={() => restart(run + 1)}>Reset simulation</button>
    </>
  );
}
export function Instruction() {
  const [step, set] = useState(0),
    [operand, change] = useState(3);
  return (
    <article>
      <label>
        Operand · {operand}
        <input
          type="range"
          min="0"
          max="9"
          value={operand}
          onChange={(e) => {
            change(+e.target.value);
            set(0);
          }}
        />
      </label>
      <output aria-live="polite">
        {
          [
            "Ready",
            "Fetch · Read instruction at address 0",
            "Decode · Add the operand to register A",
            "Execute · Send the sum to the register",
          ][step]
        }
        <br />
        ADD A, {operand} · A = {step === 3 ? 4 + operand : 4} · PC ={" "}
        {step ? 1 : 0}
      </output>
      <button disabled={step === 3} onClick={() => set(step + 1)}>
        Next instruction stage
      </button>
    </article>
  );
}
