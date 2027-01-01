import Link from "next/link";
import Image from "next/image";
import { path, project } from "./data";
import {
  ArrowUpRight,
  ChevronRight,
  Database,
  Workflow,
  MousePointerClick,
  Cpu,
  Binary,
  CheckCircle2,
  Container,
  Server,
  Laptop,
  Thermometer,
  Radio,
  Bell,
  Camera,
  Monitor,
} from "lucide-react";

const diagrams = {
  phishing: [
    [Monitor, "Traffic"],
    [Database, "Evidence"],
    [CheckCircle2, "Triage"],
  ],
  shield: [
    [Radio, "ESP32"],
    [Camera, "Pi 5 + camera"],
    [Monitor, "Dashboard"],
  ],
  recruitment: [
    [Database, "Sheets"],
    [Workflow, "Python"],
    [MousePointerClick, "Paycor"],
  ],
  comparator: [
    [Binary, "A · B"],
    [Cpu, "Comparator"],
    [CheckCircle2, "<  =  >"],
  ],
  monitor: [
    [Thermometer, "Sensors"],
    [Radio, "ESP32"],
    [Bell, "Alert rule"],
  ],
  "home-lab": [
    [Laptop, "Windows"],
    [Server, "Ubuntu VM"],
    [Container, "Docker"],
  ],
} as const;
export const featured = Object.keys(diagrams);
export function Diagram({ id }: { id: string }) {
  const flow = diagrams[id as keyof typeof diagrams];
  if (!flow) return null;
  return (
    <div className="schematic" role="group" aria-label="System diagram">
      {flow.map(([Icon, label], i) => (
        <div key={label}>
          {i > 0 && <ChevronRight className="connector" />}
          <Icon />
          {label}
        </div>
      ))}
    </div>
  );
}
export function Showcase() {
  return (
    <div className="showcase">
      {featured.map((id, i) => {
        const p = project(id);
        return (
          <a key={id} href={path(id)} className={"feature f" + i}>
            {i === 0 ? (
              <div className="hardware">
                <Image
                  src="/shield-model.png"
                  alt="Interactive SHIELD model showing sensors, controllers and clients"
                  width={1200}
                  height={520}
                  unoptimized
                />
                <small>Interactive hardware model</small>
              </div>
            ) : (
              <Diagram id={id} />
            )}
            <div className="featurebody">
              <small>
                {p.category} · {p.status}
              </small>
              <h3>{p.title}</h3>
              <p>{p.contribution}</p>
              {i === 0 && (
                <div className="metrics">
                  <span>
                    <b>46</b> checks passed
                  </span>
                  <span>
                    <b>244</b> events synced
                  </span>
                </div>
              )}
              <div className="tech">
                {p.tech.slice(0, 3).map((x) => (
                  <span key={x}>{x}</span>
                ))}
              </div>
              <strong>
                View project <ArrowUpRight />
              </strong>
            </div>
          </a>
        );
      })}
      <Link className="primary" href="/projects">
        Browse project archive <ArrowUpRight />
      </Link>
    </div>
  );
}
