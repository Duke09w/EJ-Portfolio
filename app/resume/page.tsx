import data, { project, path } from "../data";
import { featured } from "../showcase";
export const metadata = { title: "Professional summary" };
export default function Resume() {
  return (
    <main className="wrap detail cv" id="main">
      <small>Computer engineering / {data.profile.region}</small>
      <h1>{data.profile.name}</h1>
      <p>{data.profile.bio}</p>
      <div className="actions">
        <a className="primary" href={data.assets.resume} download>
          Download résumé
        </a>
        <a href={data.social.linkedin}>LinkedIn ↗</a>
        <a href={data.social.github}>GitHub ↗</a>
      </div>
      <h2>Education</h2>
      {data.education.map((e) => (
        <p key={e.name}>
          <b>{e.name}</b> · {e.degree} · {e.status}
        </p>
      ))}
      <h2>Core skills</h2>
      {data.skills.slice(0, 5).map((g) => (
        <p key={g.name}>
          <b>{g.name}</b> · {g.items.slice(0, 5).join(", ")}
        </p>
      ))}
      <h2>Selected projects</h2>
      {featured.map((id) => (
        <div key={id}>
          <a className="line" href={path(id)}>
            {project(id).title} ↗
          </a>
          <p>{project(id).result}</p>
        </div>
      ))}
      <h2>Experience</h2>
      {data.experience.map((e) => (
        <div key={e.id}>
          <b>
            {e.organization} · {e.role}
          </b>
          {e.start && (
            <small>
              {e.start} – {e.end || "Present"}
            </small>
          )}
          <p>{e.description}</p>
        </div>
      ))}
      <h3>Additional experience</h3>
      <p>{data.experienceSummary}</p>
    </main>
  );
}
