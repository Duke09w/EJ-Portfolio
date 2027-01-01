"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useState, useRef, useSyncExternalStore } from "react";
import { layers } from "./disciplines";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  Cpu,
  Terminal,
  Sun,
  Moon,
  Menu,
  BriefcaseBusiness,
  ArrowUpRight,
  Download,
  Rotate3D,
  Orbit,
  Search,
  Network,
  ShieldCheck,
  CodeXml,
  Layers,
  Workflow,
} from "lucide-react";
import { motion } from "framer-motion";
import data, { logic, project, path, sections, parts } from "./data";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const Scene = dynamic(() => import("./scene"), {
  ssr: false,
  loading: () => <span role="status">Preparing scene…</span>,
});
const subscribe = (fn: () => void) => {
  window.addEventListener("preferences", fn);
  return () => window.removeEventListener("preferences", fn);
};
const usePro = () =>
  useSyncExternalStore(
    subscribe,
    () => document.body.classList.contains("pro"),
    () => false,
  );
function toggle(key: string) {
  const on = document.body.classList.toggle(key);
  if (key === "light") document.body.classList.toggle("dark", !on);
  window.dispatchEvent(new Event("preferences"));
  try {
    if (key === "light")
      localStorage.setItem("ej-theme", on ? "light" : "dark");
    else localStorage.setItem(key, String(on));
  } catch {}
}
export function Header() {
  const router = useRouter();
  const [open, set] = useState(false),
    [active, select] = useState("home"),
    [reply, print] = useState("Try help or projects");
  const previous = useRef<string[]>([]),
    cursor = useRef(0);
  const dialog = useRef<HTMLDialogElement>(null),
    pro = usePro();
  useEffect(() => {
    try {
      for (const k of ["light", "pro"])
        document.body.classList.toggle(
          k,
          k === "light"
            ? localStorage.getItem("ej-theme") === "light"
            : localStorage.getItem(k) === "true",
        );
    } catch {}
    document.body.classList.toggle(
      "dark",
      !document.body.classList.contains("light"),
    );
    window.dispatchEvent(new Event("preferences"));
    function reveal() {
      const item = document.getElementById(location.hash.slice(1));
      if (item instanceof HTMLDetailsElement) item.open = true;
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    const els = Array.from(document.querySelectorAll("main>section[id]"));
    function scroll() {
      select(
        els.filter((e) => e.getBoundingClientRect().top < 175).at(-1)?.id ||
          "home",
      );
    }
    function shortcut(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        dialog.current?.showModal();
      }
      if (e.key === "Escape") set(false);
    }
    window.addEventListener("keydown", shortcut);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (
        !matchMedia("(prefers-reduced-motion: reduce)").matches &&
        !document.body.classList.contains("pro")
      )
        gsap.to(".progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { scrub: true, start: 0, end: "max" },
        });
    });
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("keydown", shortcut);
      window.removeEventListener("hashchange", reveal);
      ctx.revert();
    };
  }, []);
  return (
    <header>
      <div className="wrap bar">
        <Link href="/#home" className="logo" aria-label="Emmanuel Jean home">
          <Image src="/ej-mark.svg" width={38} height={38} alt="EJ" />
        </Link>
        <nav
          className={open ? "show" : ""}
          onKeyDown={(e) => {
            if (e.key === "Escape") set(false);
          }}
        >
          {sections.map((n) => (
            <a
              key={n}
              onClick={() => set(false)}
              aria-current={
                active === (n === "Overview" ? "home" : n.toLowerCase())
                  ? "location"
                  : undefined
              }
              href={
                n === "Engineering Lab"
                  ? "/lab"
                  : n === "Overview"
                    ? "/#home"
                    : "/#" + n.toLowerCase()
              }
            >
              {n}
            </a>
          ))}
        </nav>
        <div className="controls">
          <a className="hire" href="/contact?topic=job">
            Hire me ↗
          </a>
          <button
            aria-label="Toggle color theme"
            onClick={() => toggle("light")}
          >
            <Sun className="sun" />
            <Moon className="moon" />
          </button>
          <button
            aria-label="Open terminal"
            title="Terminal (Ctrl / ⌘ + K)"
            onClick={() => dialog.current?.showModal()}
          >
            <Terminal />
          </button>
          <button
            className="mode"
            aria-label={pro ? "Full view" : "Compact view"}
            title="Toggle compact view"
            aria-pressed={pro}
            onClick={() => toggle("pro")}
          >
            <BriefcaseBusiness />
            {pro ? "Full" : "Compact"}
            <span> view</span>
          </button>
          <button
            className="menu"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => set(!open)}
          >
            <Menu />
          </button>
        </div>
      </div>
      <div className="progress" />
      <dialog ref={dialog} aria-label="Portfolio terminal">
        <button className="float-right" onClick={() => dialog.current?.close()}>
          Close
        </button>
        <small>emmanuel@portfolio ~ / navigation</small>
        <pre aria-live="polite">{reply}</pre>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const el = e.currentTarget.querySelector("input")!;
            const cmd = el.value.trim().toLowerCase();
            el.value = "";
            const p = project(cmd);
            if (cmd) {
              if (previous.current.length >= 30) previous.current.shift();
              previous.current.push(cmd);
              cursor.current = previous.current.length;
            }
            if (["lab", "resume", "projects"].includes(cmd)) {
              dialog.current?.close();
              router.push("/" + cmd);
            } else if (cmd === "clear") print("");
            else if (cmd === "github") print(data.social.github);
            else if (cmd === "help")
              print(
                sections.join(" · ") +
                  " · lab · resume · github · clear · archive",
              );
            else if (cmd === "archive")
              print(data.projects.map((p) => p.id).join(" · "));
            else if (p || sections.some((x) => x.toLowerCase() === cmd)) {
              dialog.current?.close();
              router.push(
                p
                  ? path(p.id)
                  : cmd === "engineering lab"
                    ? "/lab"
                    : "/#" + (cmd === "overview" ? "home" : cmd),
              );
            } else print("Unknown command. Try help.");
          }}
        >
          <input
            id="cmd"
            list="commands"
            autoComplete="off"
            onKeyDown={(e) => {
              if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
              e.preventDefault();
              cursor.current = Math.min(
                previous.current.length,
                Math.max(0, cursor.current + (e.key === "ArrowUp" ? -1 : 1)),
              );
              e.currentTarget.value = previous.current[cursor.current] || "";
            }}
            aria-label="Command"
            placeholder="> help"
            maxLength={60}
          />
        </form>
        <datalist id="commands">
          {[
            "help",
            "lab",
            "resume",
            "archive",
            ...sections.map((s) => s.toLowerCase()),
            ...data.projects.map((p) => p.id),
          ].map((x) => (
            <option key={x} value={x} />
          ))}
        </datalist>
        <div className="actions">
          <Link href="/projects">Projects</Link>
          <Link href="/lab">Lab</Link>
          <Link href="/resume">Résumé</Link>
          <a href={data.social.github}>GitHub ↗</a>
        </div>
      </dialog>
    </header>
  );
}
export function Hero() {
  const [system, show] = useState(false),
    [explode, set] = useState(false),
    [index, choose] = useState(0),
    [paused, pause] = useState(false),
    [key, reset] = useState(0);
  const [name, detail, id] = layers[index];
  return (
    <figure className={paused ? "assembly paused" : "assembly"}>
      <div className="viewport">
        <Scene
          key={key}
          mode={system ? "chip" : "ej"}
          exploded={explode}
          selected={index}
          choose={choose}
          toggleLayers={() => set((v) => !v)}
          paused={paused}
        />
      </div>
      <div className="actions tools">
        <button onClick={() => set(!explode)} aria-pressed={explode}>
          {explode ? "Assemble" : "Separate layers"}
        </button>
        <button onClick={() => pause(!paused)} aria-pressed={paused}>
          {paused ? "Resume" : "Pause"}
        </button>
        <button
          onClick={() => {
            choose(0);
            set(system);
            pause(false);
            reset(key + 1);
          }}
        >
          Reset
        </button>
      </div>
      <div className="models">
        <button
          aria-pressed={!system}
          onClick={() => {
            show(false);
            set(false);
          }}
        >
          EJ processor
        </button>
        <button
          aria-pressed={system}
          onClick={() => {
            show(true);
            set(true);
          }}
        >
          System architecture
        </button>
      </div>
      {system && (
        <>
          <div className="layerbar">
            {layers.map(([label], i) => (
              <button
                key={label}
                aria-pressed={i === index}
                onClick={() => choose(i)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="readout" aria-live="polite">
            <p>{detail}</p>
            <a href={path(id)}>
              {name} / {project(id).title} ↗
            </a>
          </div>
        </>
      )}{" "}
    </figure>
  );
}
export function Pillars() {
  const [i, choose] = useState(0);
  return (
    <article className="pillars">
      <small>Four areas of practice</small>
      <div className="actions">
        {data.pillars.map(([name], j) => (
          <button key={name} aria-pressed={i === j} onClick={() => choose(j)}>
            <span aria-hidden="true">0{j + 1}</span>
            {name}
          </button>
        ))}
      </div>
      <p key={i} aria-live="polite">
        {data.pillars[i][1]}
      </p>
      <a href={path(data.pillars[i][2])}>Related work ↗</a>
    </article>
  );
}
function Nearby({ children }: { children: React.ReactNode }) {
  const el = useRef<HTMLDivElement>(null),
    [on, set] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => set(e.isIntersecting), {
      rootMargin: "160px",
    });
    obs.observe(el.current!);
    return () => obs.disconnect();
  }, []);
  return (
    <div className="world" ref={el}>
      {on && children}
    </div>
  );
}
export function Skills() {
  const [i, set] = useState(2),
    [q, search] = useState(""),
    [list, view] = useState(false),
    [selected, pick] = useState("ESP32"),
    pro = usePro();
  const groups = data.skills,
    group = groups[i];
  function choose(n: number) {
    set(n);
    pick(groups[n].items[0]);
    search("");
  }
  const matches = data.projects.filter((p) =>
    p.tech.some((t) => t.toLowerCase() === selected.toLowerCase()),
  );
  return pro ? (
    <div className="pair">
      {groups.map((g) => (
        <article key={g.name}>
          <h3>{g.name}</h3>
          <p>{g.application}</p>
          <b>{g.items.join(" · ")}</b>
        </article>
      ))}
    </div>
  ) : (
    <>
      <p>Choose a discipline or search for a tool to see where I used it.</p>
      <div className="actions disciplines">
        {groups.map((g, n) => (
          <button
            key={g.name}
            aria-pressed={n === i && !q}
            onClick={() => {
              choose(n);
              view(false);
            }}
          >
            {g.name}
          </button>
        ))}
      </div>
      <div className="search">
        <Search />
        <input
          aria-label="Search skills"
          value={q}
          placeholder="Search skills, e.g. Python"
          onChange={(e) => search(e.target.value)}
        />
        {!pro && (
          <button onClick={() => view(!list)}>
            {list ? "3D view" : "List view"}
          </button>
        )}
      </div>
      <div className={list || pro ? "" : "pair skill-layout"}>
        {!list && !pro && (
          <Nearby>
            <Scene mode="network" selected={i} choose={choose} />
          </Nearby>
        )}
        <article>
          <small>{q ? "Search results" : group.name}</small>
          <div className="actions">
            {groups.map((g, n) => {
              const items = g.items.filter((t) =>
                q ? t.toLowerCase().includes(q.toLowerCase()) : list || n === i,
              );
              if (!items.length) return null;
              return (
                <div className="skill-group" key={g.name}>
                  {(q || list) && <h4>{g.name}</h4>}
                  {items.map((t) => (
                    <button
                      key={t}
                      aria-pressed={i === n && t === selected}
                      onClick={() => {
                        set(n);
                        pick(t);
                        search("");
                        view(false);
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
          {q &&
            !groups.some((g) =>
              g.items.some((t) => t.toLowerCase().includes(q.toLowerCase())),
            ) && <p>No matches. Try Python or GPIO.</p>}
          <h3 aria-live="polite">{selected}</h3>
          <p>{group.application}</p>
          <small>
            {matches.length
              ? "Projects using this skill"
              : "Related work in this area"}
          </small>
          {(matches.length ? matches : group.links.map(project)).map((p) => (
            <a key={p.id} className="line" href={path(p.id)}>
              {p.title} ↗
            </a>
          ))}
        </article>
      </div>
    </>
  );
}
const icons = [Cpu, Network, CodeXml, Workflow, Layers, Orbit, ShieldCheck];
export function Gallery({ archive = false }: { archive?: boolean }) {
  const [query, search] = useState(""),
    [list, view] = useState(false),
    [featured, only] = useState(!archive),
    [sort, order] = useState(""),
    [filters, set] = useState(["", "", ""]),
    pro = usePro();
  const items = data.projects.filter(
    (p) =>
      (!featured || p.featured) &&
      [p.title, p.summary, p.contribution, p.example, ...p.tech]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      (!filters[0] || filters[0] === p.category) &&
      (!filters[1] || p.tech.includes(filters[1])) &&
      (!filters[2] || p.status === filters[2]),
  );
  if (sort === "title")
    items.sort((a, b) => a.title.localeCompare(b.title, "en"));
  if (sort === "category")
    items.sort((a, b) => a.category.localeCompare(b.category, "en"));
  return (
    <>
      <div className="actions">
        <button
          aria-pressed={featured}
          onClick={() => {
            only(true);
            set(["", "", ""]);
            search("");
          }}
        >
          Featured
        </button>
        <button
          aria-pressed={!featured}
          onClick={() => {
            only(false);
            set(["", "", ""]);
            search("");
          }}
        >
          All projects
        </button>
        <span role="status">{items.length} results</span>
        <select
          aria-label="Sort projects"
          value={sort}
          onChange={(e) => order(e.target.value)}
        >
          <option value="">Recommended</option>
          <option value="title">Title A–Z</option>
          <option value="category">Category</option>
        </select>
        <button
          onClick={() => {
            only(false);
            set(["", "", ""]);
            search("");
            order("");
          }}
        >
          Clear filters
        </button>
        {!pro && (
          <button onClick={() => view(!list)}>
            {list ? "Grid" : "List"} view
          </button>
        )}
      </div>
      <div className="search">
        <Search />
        <input
          placeholder="Search all projects"
          aria-label="Search projects"
          value={query}
          onChange={(e) => {
            only(false);
            search(e.target.value);
          }}
        />
        {["Category", "Technology", "Status"].map((name, n) => (
          <select
            key={name}
            aria-label={name}
            value={filters[n]}
            onChange={(e) => {
              only(false);
              set(filters.map((v, j) => (n === j ? e.target.value : v)));
            }}
          >
            <option value="">{name}</option>
            {[
              ...new Set(
                data.projects.flatMap(
                  (p) => [[p.category], p.tech, [p.status]][n],
                ),
              ),
            ]
              .sort()
              .map((o) => (
                <option key={o}>{o}</option>
              ))}
          </select>
        ))}
      </div>
      <div className="actions categories">
        {[...new Set(data.projects.map((p) => p.category))].map((c) => (
          <button
            key={c}
            aria-pressed={filters[0] === c}
            onClick={() => {
              only(false);
              set([filters[0] === c ? "" : c, filters[1], filters[2]]);
            }}
          >
            {c}
          </button>
        ))}
      </div>
      {!items.length && (
        <p>No matching projects. Select All projects to reset.</p>
      )}
      <div className={list || pro ? "rows" : "cards"}>
        {items.map((p) => {
          const Icon =
            icons[
              [
                "Hardware",
                "Infrastructure",
                "Software",
                "Automation",
                "Digital logic",
                "Design",
                "Security",
              ].indexOf(p.category)
            ] || Orbit;
          return (
            <motion.a
              key={p.id}
              className="card"
              href={path(p.id)}
              whileHover={pro ? {} : { rotateX: 2, y: -3 }}
            >
              <div
                className={"cover " + p.category.split(" ")[0].toLowerCase()}
                aria-hidden="true"
                style={
                  [...logic, "phishing", "monitor", "shield", "jh"].includes(
                    p.id,
                  )
                    ? {
                        backgroundImage:
                          "url(" +
                          (p.id === "shield"
                            ? "/shield-model.png"
                            : p.id === "jh"
                              ? "/jh.svg"
                              : "/lab/" + p.id + ".png") +
                          ")",
                      }
                    : undefined
                }
              >
                {![...logic, "phishing", "monitor", "shield", "jh"].includes(
                  p.id,
                ) && (
                  <>
                    <Icon />
                    <code>{p.tech.slice(0, 2).join(" / ")}</code>
                  </>
                )}
              </div>
              <small>
                {p.category} / {p.status}
              </small>
              <h3>
                {p.title} <ArrowUpRight />
              </h3>
              <p>{p.contribution}</p>
              <div className="tech">
                {p.tech.slice(0, 3).map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <small>Explore project →</small>
            </motion.a>
          );
        })}
      </div>
    </>
  );
}
export function Security() {
  const [i, set] = useState(0);
  const steps = [
    [
      "Mail gateway",
      "Review an unusual sender in a synthetic message.",
      "phishing",
    ],
    [
      "Network sensor",
      "Compare a Snort alert with the traffic timeline.",
      "snort",
    ],
    ["Linux host", "Correlate file changes with the process log.", "audit"],
    ["Log review", "Check the same time window in Splunk.", "splunk"],
    [
      "Response team",
      "Document the evidence and escalate for review.",
      "csirt",
    ],
  ];
  return (
    <article>
      <small>
        Simulated investigation · Step {i + 1} of {steps.length}
      </small>
      <progress
        aria-label="Investigation progress"
        value={i + 1}
        max={steps.length}
      />
      <div className="actions path">
        {steps.map(([title], j) => (
          <button aria-pressed={i === j} key={title} onClick={() => set(j)}>
            {"09:0" + j} / {title}
          </button>
        ))}
      </div>
      <h3>{steps[i][0]}</h3>
      <p aria-live="polite">{steps[i][1]}</p>
      <div className="actions">
        <button onClick={() => set((i + 1) % steps.length)}>
          {i === steps.length - 1 ? "Restart" : "Next event →"}
        </button>
      </div>
      <a href={path(steps[i][2])}>View exercise ↗</a>
    </article>
  );
}
export function Contact({
  form = false,
  business = false,
  job = false,
}: {
  form?: boolean;
  business?: boolean;
  job?: boolean;
}) {
  const [notice, set] = useState("");
  return (
    <>
      <small>Contact / {data.profile.region}</small>
      {form ? (
        <h1>{business ? "Technical collaboration" : "Let’s connect."}</h1>
      ) : (
        <h2>Let’s connect.</h2>
      )}
      <p>
        {business
          ? "Describe your project in general terms. Please leave out passwords, employee records and client data."
          : "I welcome conversations about engineering roles, technical collaborations and project feedback."}
      </p>
      <div className="actions">
        <Link className="btn" href="/contact?topic=job">
          Job opportunity
        </Link>
        <Link className="btn" href="/contact?topic=collaboration">
          Collaborate
        </Link>
        <a className="primary" href={data.social.linkedin}>
          Open LinkedIn profile <ArrowUpRight />
        </a>
        <a href={data.social.github}>GitHub ↗</a>
        <a href={data.assets.resume} download>
          <Download /> Résumé
        </a>
      </div>
      {!form && (
        <a className="line" href="/contact">
          Draft a message ↗
        </a>
      )}
      {form && (
        <article>
          <h3>Draft a LinkedIn message</h3>
          <p>
            Copy your draft, open my LinkedIn profile and select Message. Keep
            confidential details out of your draft. This site does not submit
            it.
          </p>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const field = e.currentTarget.querySelector("textarea")!;
              try {
                await navigator.clipboard.writeText(field.value);
                set("Copied. Open LinkedIn to send.");
              } catch {
                field.select();
                set("Select Copy, then open LinkedIn.");
              }
            }}
          >
            <textarea
              required
              autoComplete="off"
              key={business ? "business" : job ? "job" : "general"}
              defaultValue={
                business
                  ? "Hi Emmanuel, I’d like to collaborate on… The engineering problem is…"
                  : job
                    ? "Hi Emmanuel, I’m reaching out about a role on our team. The position involves… I’d like to discuss…"
                    : ""
              }
              aria-label="Message"
              maxLength={1500}
              placeholder="Hi Emmanuel, I’d like to discuss…"
            />
            <button>Copy message</button>{" "}
            <a
              className="btn"
              target="_blank"
              rel="noopener noreferrer"
              href={data.social.linkedin}
            >
              Continue to LinkedIn ↗
            </a>
            <p role="status">{notice}</p>
          </form>
        </article>
      )}
    </>
  );
}
export function Shield() {
  const [index, select] = useState(0),
    [exploded, explode] = useState(false),
    [logical, view] = useState(false),
    [stage, advance] = useState(0),
    [camera, resetCamera] = useState(0),
    pro = usePro();
  const steps = [
    "Ready · Camera idle",
    "ESP32 · Motion detected",
    "Local Wi-Fi · Telemetry received",
    "Pi 5 · Event recorded",
    "Camera · Frame captured",
    "Dashboard · Motion alert visible",
  ];
  return (
    <article>
      <small>Interactive simulation · Conceptual layout</small>
      <button
        onClick={() => {
          advance(0);
          resetCamera((c) => c + 1);
          select(0);
          explode(false);
          view(false);
        }}
      >
        Reset model
      </button>
      <div className="actions">
        <button onClick={() => view(!logical)}>
          {logical ? "Hardware" : "Architecture"}
        </button>
        {!logical && !pro && (
          <button onClick={() => explode(!exploded)}>
            {exploded ? "Assemble" : "Explode"}
          </button>
        )}
      </div>
      {logical || pro ? (
        <div className="path actions">
          {[3, 0, 9, 1, 2, 10, 11].map((n) => (
            <button
              key={n}
              aria-pressed={index === n}
              onClick={() => select(n)}
            >
              {parts[n][0]}
            </button>
          ))}
        </div>
      ) : (
        <>
          <div className="world">
            <Scene
              key={camera}
              mode="shield"
              selected={index}
              choose={select}
              exploded={exploded}
            />
          </div>
          <small>
            <Rotate3D /> Drag to rotate · Pinch or scroll to zoom
          </small>
        </>
      )}
      <div className="actions">
        {parts.map(([name], n) => (
          <button
            key={name}
            aria-pressed={index === n}
            onClick={() => select(n)}
          >
            {name}
          </button>
        ))}
      </div>
      <p>{parts[index][1]}</p>
      <div className="telemetry">
        <span>
          ESP32 <b>{stage ? "Motion" : "Idle"}</b>
        </span>
        <span>
          Pi 5 <b>{stage >= 3 ? "1 event" : "Waiting"}</b>
        </span>
        <span>
          Camera <b>{stage >= 4 ? "Frame 01" : "Idle"}</b>
        </span>
        <span>
          Clients <b>{stage === 5 ? "Alert" : "Standby"}</b>
        </span>
      </div>
      <div className="actions">
        <button
          className="primary"
          onClick={() => {
            const n = (stage + 1) % steps.length;
            advance(n);
            select([0, 0, 9, 1, 2, 10][n]);
          }}
        >
          {stage === 0
            ? "Simulate motion"
            : stage === 5
              ? "Reset"
              : "Next step"}
        </button>
        <output>{steps[stage]}</output>
      </div>
    </article>
  );
}
