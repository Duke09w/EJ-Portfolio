import { readFileSync, writeFileSync } from "node:fs";
const d = JSON.parse(readFileSync("app/portfolio.json", "utf8"));
const escape = (x) =>
  String(x ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const cards = (list, title, sub, body) =>
  list
    .map(
      (x) =>
        `<article><small>${escape(sub(x))}</small><h3>${escape(title(x))}</h3><p>${escape(body(x))}</p></article>`,
    )
    .join("");
writeFileSync(
  "Open Portfolio.html",
  `<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Emmanuel Jean | Engineering portfolio</title>
<style>
body{background:#111315;color:#f1f5f9;font:17px/1.6 system-ui;margin:auto;width:min(92%,1050px);padding:3vh 0 10vh}
nav,div{display:flex;gap:1em;flex-wrap:wrap}nav{align-items:center}nav strong{margin-right:auto}
a,small{color:#22d3ee;font-weight:650}h1{font-size:clamp(3rem,8vw,6rem);letter-spacing:-.06em;margin:6vh 0 0;line-height:1.1}
h2{margin:2em 0 .6em}h3{line-height:1.3;margin:.5em 0}p{max-width:74ch;color:#c2cad6}
article,details{background:#1c2025;border:1px solid #393633;border-radius:18px;padding:1.2em;box-shadow:0 8px 24px #194c7710;flex:1 1 350px}
details{margin:.7em 0}summary{cursor:pointer;font-weight:700}summary:hover{color:#22d3ee}
</style>
<nav id="top"><strong>EJ / Portfolio</strong><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="${d.social.github}">GitHub</a><a href="${d.social.linkedin}">LinkedIn</a></nav>
<img alt="Emmanuel Jean" style="margin-top:2em;border-radius:50%;object-fit:cover;object-position:center 62%" width="136" height="136" src="data:image/jpeg;base64,${readFileSync("public/emmanuel-jean-portrait.jpg").toString("base64")}"><h1>${escape(d.profile.name)}</h1><h3>${escape(d.profile.headline)}</h3>${d.profile.intro.map(t=>"<p>"+escape(t)+"</p>").join("")}
<p>${escape(d.profile.story)}</p><p>${escape(d.profile.approach)}</p><h2>Education</h2><p>${escape(d.achievement)}</p><div>${cards(
    d.education,
    (x) => x.name,
    (x) => x.degree,
    (x) => x.summary,
  )}</div>
<h2 id="projects">Projects</h2>
${d.projects.map((x, i) => `<details ${i === 0 ? "open" : ""}><summary>${escape(x.title)}</summary><small>${escape(x.context)} · ${escape(x.status)}</small><p>${escape(x.summary)}</p><h3>Practical application</h3><p>${escape(x.application)}</p><h3>My contribution</h3><p>${escape(x.contribution)}</p><h3>How it works</h3><p>${escape(x.architecture)}</p><h3>Worked example</h3><p>${escape(x.example)}</p>${x.challenge ? `<h3>Engineering challenge</h3><p>${escape(x.challenge)}</p>` : ""}<h3>Results &amp; scope</h3><p>${escape(x.result)}</p>${x.next ? `<h3>Next steps</h3><p>${escape(x.next)}</p>` : ""}<small>${escape(x.tech.join(" · "))}</small></details>`).join("")}
<h2 id="skills">Skills in practice</h2><div>${cards(
    d.skills,
    (x) => x.name,
    (x) => x.items.join(" · "),
    (x) => x.application,
  )}</div>
<h2>Experience</h2><div>${cards(
    d.experience,
    (x) => x.organization,
    (x) => x.role,
    (x) => x.description,
  )}</div>
<h3>Additional experience</h3><p>${escape(d.experienceSummary)}</p>
<h2>Research & development</h2><div>${cards(
    d.ideas,
    (x) => x[0],
    () => "Concept",
    (x) => x[1],
  )}</div>
<p><a href="#top">Back to top ↑</a></p></html>`,
);
