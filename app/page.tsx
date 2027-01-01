import Link from "next/link";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import data, { path, project } from "./data";
import { Hero, Skills, Pillars, Contact, Security } from "./ui";
import { Showcase } from "./showcase";
const { profile, education, experience, venture, assets } = data;
function month(value: string) {
  return new Date(value + "-01T12:00:00Z").toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
export default function Page() {
  return (
    <main className="wrap" id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: profile.name,
            sameAs: Object.values(data.social),
            description: profile.bio,
            knowsLanguage: profile.languages,
          }).replace(/</g, "\\u003c"),
        }}
      />
      <section id="home" className="hero">
        <div className="intro">
          <small>
            <i /> Computer engineering · South Florida
          </small>
          <h1>
            Emmanuel
            <br />
            <em>Jean</em>
            <span>.</span>
          </h1>
          <strong className="roles">Embedded systems & automation</strong>
          <p>
            I’m a computer engineering senior at FAU. I build connected devices
            and prototype software for problems I encounter in hiring and
            workforce operations.
          </p>
          <div className="actions">
            <a className="primary" href="#projects">
              Explore my projects <ArrowUpRight />
            </a>
            <a className="btn" href={assets.resume} download>
              <Download /> Download résumé
            </a>
          </div>
          <div className="actions minor">
            <a href={data.social.linkedin}>LinkedIn ↗</a>
            <a href={data.social.github}>GitHub ↗</a>
            <a href="/contact">
              <Mail />
              Contact me
            </a>
          </div>
        </div>
        <Hero />
      </section>
      <div className="stats">
        <Link href="/projects">
          <b>{data.projects.length}</b> Projects
        </Link>
        <a href="#experience">
          <b>100+</b> Employees supported
        </a>
        <a href="#about">
          <b>3</b> Languages
        </a>
      </div>
      <section id="projects">
        <small>01 / Engineering portfolio</small>
        <h2>Selected projects</h2>
        <Showcase />
        <details className="immersive">
          <summary className="roadmap">Prospective projects</summary>
          {data.ideas.map(([title, body, link]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
              {link && <a href={path(link)}>Try the heat simulation ↗</a>}
            </div>
          ))}
        </details>
      </section>
      <section id="education">
        <small>02 / Academic background</small>
        <h2>Education</h2>
        <div className="pair">
          {education.map((e) => (
            <article key={e.name}>
              <small>{e.status}</small>
              <h3>{e.name}</h3>
              <b>{e.degree}</b>
              <p>{e.summary}</p>
              {e.links.map((id) => (
                <a className="line" key={id} href={path(id)}>
                  {project(id).title} ↗
                </a>
              ))}
            </article>
          ))}
        </div>
      </section>
      <section id="about">
        <small>03 / About me</small>
        <div className="pair">
          <div>
            <h2>From operations to engineering.</h2>
            <p>{profile.bio}</p>
            <p>
              In hiring and fraud analysis, I learned to track where information
              changes hands. That same habit guides how I trace a sensor event
              from a circuit board to a dashboard.
            </p>
            <b>{profile.languages.join(" · ")}</b>
          </div>
          <Pillars />
        </div>
      </section>
      <section id="skills">
        <small>04 / Skills in action</small>
        <h2>Technical skills</h2>
        <Skills />
      </section>
      <section id="experience">
        <small>05 / Professional background</small>
        <h2>Experience</h2>
        <p className="career">
          I work at the intersection of engineering and operations. Managing
          hiring at scale has shaped how I design software, especially when a
          workflow needs a clear handoff between people.
        </p>
        {experience.map((e) => (
          <details key={e.id} open={e.id === "fleet" || e.id === "jh"}>
            <summary>
              <small>
                {e.start
                  ? month(e.start) + " – " + (e.end ? month(e.end) : "Present")
                  : "Internship"}
              </small>
              <strong>{e.organization}</strong>
              {e.role}
            </summary>
            <div>
              <p>{e.description}</p>
              <a href={path(e.link)}>{project(e.link).title} ↗</a>
            </div>
          </details>
        ))}
        <div className="career">
          <h3>Fraud analysis, IT support &amp; operations</h3>
          <p>{data.experienceSummary}</p>
        </div>
      </section>
      <section id="defense" className="immersive">
        <small>06 / Interactive demonstrations</small>
        <h2>Engineering lab</h2>
        <div className="actions">
          <Link className="primary" href="/lab">
            Open all simulations ↗
          </Link>
          <Link className="btn" href="/projects/comparator">
            Try digital logic
          </Link>
        </div>
        <h3>Security operations</h3>
        <Security />
      </section>
      <section id="entrepreneurship">
        <article className="venture">
          <small>07 / Co-founder · Pre-launch</small>
          <h2>{venture.name}</h2>
          <b>Co-founder · Service planning and infrastructure</b>
          <p>
            {project("jh").summary} {venture.focus}
          </p>
          <a href={path("jh")}>Explore the roadmap ↗</a>
        </article>
      </section>
      <section id="contact">
        <Contact />
      </section>
    </main>
  );
}
