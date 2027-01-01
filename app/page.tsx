import Image from "next/image";
import { Focus } from "./focus";
import { notes } from "./notes";
import { Services } from "./services";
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
          <strong className="roles">{profile.headline}</strong>
          <p>{profile.statement}</p>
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
            <a href="#entrepreneurship">JH Tech House ↓</a>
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
        <h2>Selected projects</h2>
        <div className="lens">
          <b>Explore a career focus</b>
          <Focus />
        </div>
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
        <h2>Education</h2>
        <div className="pair">
          {education.map((e) => (
            <article key={e.name}>
              <h3>{e.name}</h3>
              <b>{e.degree}</b>
              <p>{e.summary}</p>
              {e.name === "Florida Atlantic University" && (
                <>
                  <p>
                    <strong>{data.achievement}</strong>
                  </p>
                  <a className="line" href={path("csirt")}>
                    Explore my incident response exercise ↗
                  </a>
                </>
              )}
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
        <div className="pair">
          <div>
            <Image
              className="portrait"
              src="/emmanuel-jean-portrait.jpg"
              width={152}
              height={152}
              alt="Emmanuel Jean"
            />
            <h2>How I work</h2>
            <p>{profile.bio}</p>
            <p>{profile.story}</p>
            <p>{profile.approach}</p>
            <p>{profile.goal}</p>
            <a className="line" href="#entrepreneurship">
              Meet JH Tech House ↓
            </a>
            <b>{profile.languages.join(" · ")}</b>
          </div>
          <Pillars />
        </div>
      </section>
      <section id="skills">
        <h2>Technical skills</h2>
        <div className="tiers">
          {[
            [
              "Core strengths",
              "Embedded development, Python automation and workforce operations",
            ],
            [
              "Applied in projects",
              "VHDL, C++, network analysis, Linux and Docker",
            ],
            ["Developing", "Edge computing and local AI for connected devices"],
          ].map(([k, v]) => (
            <div key={k}>
              <small>{k}</small>
              <p>{v}</p>
            </div>
          ))}
        </div>
        <Skills />
      </section>
      <section id="experience">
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
      <section id="journal" className="immersive">
        <h2>Engineering journal</h2>
        {notes.map((n) => (
          <Link key={n.id} className="entry" href={"/journal#" + n.id}>
            <small>{n.tag}</small>
            <b>{n.title} ↗</b>
          </Link>
        ))}
        <Link href="/journal" className="btn">
          Read the journal
        </Link>
      </section>
      <section id="entrepreneurship">
        <article className="venture">
          <small>Co-founder · Pre-launch</small>
          <h2 className="jhbrand">
            <Image src="/jh.svg" width={56} height={56} alt="" />
            {venture.name}
          </h2>
          <p>
            Our goal is to give small teams practical tools they can understand,
            maintain and adapt as their business grows.
          </p>
          <p>{venture.focus}</p>
          <Link href={path("jh")}>My role and our approach ↗</Link>
          <Services />
        </article>
      </section>
      <section id="contact">
        <Contact />
      </section>
    </main>
  );
}
