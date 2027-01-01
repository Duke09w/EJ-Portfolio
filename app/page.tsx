import { headers } from "next/headers";
import Image from "next/image";
import { Focus } from "./focus";

import { disciplines } from "./disciplines";
import { ArrowUpRight, Download } from "lucide-react";
import data, { path, project } from "./data";
import { Hero, Skills, Contact, Pillars } from "./ui";
import { Showcase } from "./showcase";
const { profile, education, experience, assets } = data;
function month(value: string) {
  return new Date(value + "-01T12:00:00Z").toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
export default async function Page() {
  return (
    <main className="wrap" id="main">
      <script
        nonce={(await headers()).get("x-nonce") ?? undefined}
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
          <div className="identity">
            <Image
              className="portrait"
              src="/emmanuel-jean-portrait.jpg"
              width={240}
              height={240}
              preload
              alt="Emmanuel Jean"
            />
            <div>
              <small>Hi, I’m</small>
              <h1>
                Emmanuel <em>Jean</em>
              </h1>
            </div>
          </div>
          <strong className="roles">
            Hardware. Software. Connected Systems.
          </strong>
          {profile.intro.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <div className="actions">
            <a className="primary" href="#projects">
              Explore projects <ArrowUpRight />
            </a>
            <a className="btn" href="#capabilities">
              Technical capabilities
            </a>
          </div>
          <a
            className="line"
            href={data.social.linkedin}
            rel="noopener noreferrer"
            target="_blank"
          >
            Hire me on LinkedIn ↗
          </a>
          {" · "}
          <a className="line" href={assets.resume} download>
            <Download /> Download résumé
          </a>
        </div>
        <Hero />
      </section>
      <div className="shortcuts" aria-label="Portfolio shortcuts">
        {[
          ["#skills", "Skills"],
          ["/projects", "Archive"],
          ["#education", "Education"],
          ["/resume", "Résumé"],
          ["/journal", "Journal"],
          ["#about", "About"],
        ].map(([href, label]) => (
          <a key={href} href={href}>
            {label} ↗
          </a>
        ))}
      </div>
      <Pillars />
      <section id="projects">
        <h2>Selected projects</h2>
        <Showcase />
        <details className="immersive">
          <summary className="roadmap">
            Research & development · concepts
          </summary>
          {data.ideas.map(([title, body, link]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
              {link && <a href={path(link)}>Try the heat simulation ↗</a>}
            </div>
          ))}
        </details>
      </section>
      <section className="personal">
        <small>EJ / Engineering portfolio</small>
        <h2>How I approach a problem</h2>
        <div className="pair">
          <div>
            <h3>From hiring to automation</h3>
            <p>{profile.story}</p>
            <a href={path("recruitment")}>Explore my workflow prototype ↗</a>
          </div>
          <div>
            <h3>From fraud analysis to hardware testing</h3>
            <p>{profile.approach}</p>
            <p>{project("shield").contribution}</p>
            <a href={path("shield")}>See my work on SHIELD ↗</a>
          </div>
        </div>
      </section>
      <section id="capabilities">
        <div id="skills">
          <h2>Skills in action</h2>
          <div className="practice">
            {data.practice.map(([title, tools, example, id]) => (
              <article key={title}>
                <div>
                  <h3>{title}</h3>
                  <strong>{tools}</strong>
                </div>
                <div>
                  <p>{example}</p>
                  <a href={path(id)}>{project(id).title} ↗</a>
                </div>
              </article>
            ))}
          </div>
          <p>
            My programming background also includes C++, C#, data structures and
            Git.
          </p>
          <h3>Interactive skills map</h3>
          <Skills />
        </div>
        <h3>Technical capabilities</h3>
        <div className="matrix">
          {disciplines.map(([slug, label, what, tools, ...ids]) => (
            <details key={slug} id={slug}>
              <summary>{label}</summary>
              <p>{what}</p>
              <small>{tools}</small>
              <p>{project(ids[0]).result}</p>
              {ids.map((id) => (
                <a className="line" key={id} href={path(id)}>
                  {project(id).title} ↗
                </a>
              ))}
              <a href={"#" + slug}># {slug}</a>
            </details>
          ))}
        </div>
      </section>
      <section id="experience">
        <h2>Experience</h2>
        <div className="lens">
          <b>View qualifications by role</b>
          <Focus />
        </div>
        {[...experience].reverse().map((e) => (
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
        <h2>About Emmanuel Jean</h2>
        <p>{profile.bio}</p>
        <p>{profile.goal}</p>{" "}
        <div className="actions">
          <a href="/journal">Engineering journal ↗</a>
          <a href="/lab">Engineering lab ↗</a>
          <a href="/resume">Résumé ↗</a>
        </div>
      </section>
      <section id="contact">
        <div>
          <Contact />
        </div>
        <aside>
          <Image
            src="/EJ-QR.svg"
            alt="QR code for Emmanuel Jean’s portfolio"
            width={168}
            height={168}
          />
          <small>Share portfolio</small>
          <div className="actions">
            <a href="/EJ-QR.png" download>
              PNG ↓
            </a>
            <a href="/EJ-QR.svg" download>
              SVG ↓
            </a>
          </div>
        </aside>
      </section>
    </main>
  );
}
