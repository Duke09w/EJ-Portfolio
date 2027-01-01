import Link from "next/link";
import { logic, path, project } from "../data";
import { Security, Shield } from "../ui";
import Lab, { Heat } from "../lab";
export const metadata = { title: "Engineering lab" };
export default function Labs() {
  return (
    <main className="wrap detail" id="main">
      <Link href="/#defense">← Portfolio</Link>
      <h1>Engineering lab</h1>
      <p>
        Experiment with simulated inputs. Each model links to the work behind
        it.
      </p>
      {["shield", "monitor", ...logic, "phishing"].map((id) => (
        <details key={id} className="labrow">
          <summary>
            {id === "phishing" ? "Security operations" : project(id).title}
          </summary>
          {id === "shield" ? (
            <Shield />
          ) : id === "monitor" ? (
            <Heat />
          ) : id === "phishing" ? (
            <Security />
          ) : (
            <Lab id={id} />
          )}
          <a className="line" href={path(id)}>
            View project ↗
          </a>
        </details>
      ))}
    </main>
  );
}
