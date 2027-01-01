import Link from "next/link";
import data, { path } from "./data";
import { Workflow, ChartNoAxesCombined, Radio, Server } from "lucide-react";
const icons = [Workflow, ChartNoAxesCombined, Radio, Server];
export function Services() {
  return (
    <>
      <div className="service-grid">
        {data.venture.services.map(({ title, body, project, label }, i) => {
          const Icon = icons[i];
          return (
            <div key={title}>
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{body}</p>
              <Link href={path(project)}>My work · {label} ↗</Link>
            </div>
          );
        })}
      </div>
      <div className="brief">
        <h3>What would you like to improve?</h3>
        <p>
          Tell me what your team does today, where the work slows down and what
          a better day would look like. A short description is enough.
        </p>
        <div className="actions">
          <a className="primary" href={data.social.linkedin}>
            Talk to me on LinkedIn ↗
          </a>
          <Link className="btn" href="/contact?topic=business">
            Draft a project inquiry
          </Link>
        </div>
      </div>
    </>
  );
}
