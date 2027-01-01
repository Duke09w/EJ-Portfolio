import { ArrowUpRight, Download, ArrowDown, Mail } from "lucide-react";
import data, { path, project } from "./data";
import { Hero, Skills, Gallery, Pillars, Contact, Security } from "./ui";
const { profile, education, experience, venture, assets } = data;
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
            <i /> {profile.region} &nbsp; / &nbsp; Portfolio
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
            <a className="btn" href="#experience">
              View experience <ArrowDown />
            </a>
          </div>
          <div className="actions minor">
            <a href={assets.resume} download>
              <Download />
              Download résumé
            </a>
            <a href="/contact">
              <Mail />
              Contact me
            </a>
          </div>
        </div>
        <Hero />
      </section>
      <section id="education">
        <small>01 / Academic background</small>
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
        <small>02 / About me</small>
        <div className="pair">
          <div>
            <h2>Hi, I’m Emmanuel.</h2>
            <p>{profile.bio}</p>
            <b>{profile.languages.join(" · ")}</b>
          </div>
          <Pillars />
        </div>
      </section>
      <section id="skills">
        <small>03 / Skills in action</small>
        <h2>Technical skills</h2>
        <Skills />
      </section>
      <section id="projects">
        <small>04 / Selected work & archive</small>
        <h2>Projects</h2>
        <Gallery />
        <details className="immersive">
          <summary>Prospective projects</summary>
          {data.ideas.map(([title, body, link]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
              {link && <a href={path(link)}>Try the heat simulation ↗</a>}
            </div>
          ))}
        </details>
      </section>
      <section id="experience">
        <small>05 / Beyond the classroom</small>
        <h2>Experience</h2>
        {experience.map((e) => (
          <details key={e.id}>
            <summary>
              <small>
                {e.start
                  ? e.start + " — " + (e.end || "Present")
                  : "Dates unconfirmed"}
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
      </section>
      <section id="defense" className="immersive">
        <small>06 / Security operations</small>
        <h2>Defensive analysis</h2>
        <Security />
      </section>
      <section id="entrepreneurship">
        <article className="venture">
          <small>07 / Co-founder · Pre-launch</small>
          <h2>{venture.name}</h2>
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
