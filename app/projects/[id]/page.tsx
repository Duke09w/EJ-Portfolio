import { notes } from "../../notes";
import { briefs } from "../../briefs";
import { Routing, Handoff, Scheduling } from "../../workbench";
import { Services } from "../../services";
import { Diagram } from "../../showcase";
import Link from "next/link";
import { notFound } from "next/navigation";
import data, { logic, path, project } from "../../data";
import { Shield, Security } from "../../ui";
import Lab, { Heat } from "../../lab";
type Route = { params: Promise<{ id: string }> };
export function generateStaticParams() {
  return data.projects.map(({ id }) => ({ id }));
}
export async function generateMetadata({ params }: Route) {
  const p = project((await params).id);
  if (!p) notFound();
  return {
    title: p.title,
    description: p.summary,
    openGraph: {
      title: p.title,
      description: p.summary,
      images: [data.assets.preview],
    },
  };
}
export default async function Detail({ params }: Route) {
  const { id } = await params,
    p = project(id);
  if (!p) notFound();
  const score = (other: typeof p) =>
    other.tech.filter((t) => p.tech.includes(t)).length * 2 +
    Number(p.category === other.category);
  const related = data.projects
    .filter((o) => o.id !== id && score(o))
    .sort((a, b) => score(b) - score(a))
    .slice(0, 3);
  return (
    <main className="wrap detail" id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: p.title,
            description: p.summary,
            author: { "@type": "Person", name: data.profile.name },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Link href="/projects">← Projects</Link>
      <small>
        {p.category} / {p.status}
      </small>
      <h1>{p.title}</h1>
      {p.period && <b>{p.period}</b>}
      <p>{p.summary}</p>
      <div className="actions">
        {p.tech.map((t) => (
          <b className="tag" key={t}>
            {t}
          </b>
        ))}
      </div>
      <article className="impact">
        <small>
          {id === "jh"
            ? "A possible first engagement"
            : "Practical application"}
        </small>
        <p>{p.application}</p>
      </article>
      {briefs[id] && (
        <>
          <h3>Design objective</h3>
          <p>{briefs[id][0]}</p>
        </>
      )}
      <Diagram id={id} />
      <h3>My contribution</h3>
      <p>{p.contribution}</p>
      {briefs[id] && (
        <>
          <h3>Implementation</h3>
          <p>{briefs[id][1]}</p>
        </>
      )}
      {id === "shield" && (
        <details className="labrow">
          <summary>Prototype components</summary>
          <p>Controller and host · ESP32 and Raspberry Pi 5</p>
          <p>Inputs · Camera, PIR motion sensor and keypad</p>
          <p>Outputs · OLED display, servo, buzzer and LEDs</p>
          <p>Interfaces · Wi-Fi, HTTP, MJPEG, GPIO and I²C</p>
        </details>
      )}
      {id === "shield" && <Shield />}
      {id === "home-lab" && <Routing />}
      {id === "os" && <Scheduling />}
      {id === "recruitment" && <Handoff />}
      {logic.includes(id) && <Lab id={id} />}
      {id === "monitor" && <Heat />}
      {p.category === "Security" && <Security />}
      <div className="pair">
        <article>
          <h3>How it works</h3>
          <p>{p.architecture}</p>
        </article>
        <article>
          <h3>Results & scope</h3>
          <p>{p.result}</p>
        </article>
      </div>
      {briefs[id] && (
        <>
          <h3>Testing & verification</h3>
          <p>{briefs[id][2]}</p>
        </>
      )}
      {notes
        .filter((n) => n.id === id)
        .map((n) => (
          <Link key={id} className="line" href={"/journal#" + id}>
            Journal · {n.title} ↗
          </Link>
        ))}
      <article className="example">
        <h3>Worked example</h3>
        <p>{p.example}</p>
      </article>
      {p.challenge && (
        <>
          <h3>Engineering challenge</h3>
          <p>{p.challenge}</p>
        </>
      )}
      {p.next && (
        <>
          <h3>Next steps</h3>
          <p>{p.next}</p>
        </>
      )}
      {id === "jh" && (
        <article className="venture">
          <h2>What we’re building</h2>
          <p>{data.venture.focus}</p>
          <Services />
        </article>
      )}
      {data.venture.services.some((s) => s.project === id) && (
        <Link className="line" href="/projects/jh">
          Have a similar challenge? Explore JH Tech House ↗
        </Link>
      )}
      {id === "home-lab" && (
        <a href={data.social.github + "/EJ-Portfolio/blob/main/compose.yaml"}>
          Docker Compose configuration ↗
        </a>
      )}
      {id === "portfolio" && (
        <a href={data.social.github + "/EJ-Portfolio"}>Source on GitHub ↗</a>
      )}
      {!!related.length && (
        <section>
          <h3>Related projects</h3>
          {related.map((r) => (
            <a className="line" key={r.id} href={path(r.id)}>
              {r.title} ↗
            </a>
          ))}
        </section>
      )}
    </main>
  );
}
