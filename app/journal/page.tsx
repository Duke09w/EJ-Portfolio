import Link from "next/link";
import { notes } from "../notes";
import { project, path } from "../data";
export const metadata = {
  title: "Engineering journal",
  description:
    "Design decisions and testing notes from Emmanuel Jean’s embedded systems, automation and infrastructure projects.",
};
export default function Journal() {
  return (
    <main className="wrap detail journal" id="main">
      <Link href="/#projects">← Portfolio</Link>
      <h1>Engineering journal</h1>
      <p>Decisions I made, what I could verify and what I’d test next.</p>
      <div className="focuslinks">
        {notes.map((n) => (
          <a key={n.id} href={"#" + n.id}>
            {n.tag} ↓
          </a>
        ))}
      </div>
      {notes.map((n) => (
        <section key={n.id} id={n.id}>
          <small>{n.tag}</small>
          <h2>{n.title}</h2>
          {n.text.map((s) => (
            <p key={s}>{s}</p>
          ))}
          <Link className="line" href={path(n.id)}>
            {project(n.id).title} ↗
          </Link>
        </section>
      ))}
    </main>
  );
}
