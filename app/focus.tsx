import Link from "next/link";
export const tracks = [
  {
    id: "embedded",
    name: "Embedded engineering",
    summary:
      "I work from the sensor to the dashboard, tracing how hardware inputs become software decisions.",
    projects: ["shield", "monitor", "comparator", "registers"],
    skills: [2, 3, 0],
  },
  {
    id: "security",
    name: "Cybersecurity",
    summary:
      "I bring experience investigating fraud to defensive labs in traffic analysis, file auditing and incident reporting.",
    projects: ["phishing", "audit", "snort", "splunk", "csirt"],
    skills: [4, 5, 0],
  },
  {
    id: "software",
    name: "Software engineering",
    summary:
      "I use Python, C++ and web technologies to model processes, separate responsibilities and make behavior testable.",
    projects: ["swiftride", "cpp", "python", "portfolio"],
    skills: [0, 1, 7],
  },
  {
    id: "infrastructure",
    name: "IT & infrastructure",
    summary:
      "I’ve supported users and managed permissions, then applied those skills to deploying and isolating services in a Linux home lab.",
    projects: ["home-lab", "audit", "portfolio"],
    skills: [5, 4, 0],
  },
  {
    id: "operations",
    name: "Automation & operations",
    summary:
      "I coordinate workforce processes for more than 100 employees. That work shapes which steps I automate and where I keep a human review.",
    projects: ["recruitment", "compliance", "swiftride", "jh"],
    skills: [7, 8, 0],
  },
];
export function Focus({ active }: { active?: string }) {
  return (
    <div className="focuslinks" role="group" aria-label="Career perspectives">
      {active && <Link href="/resume">All areas</Link>}
      {tracks.map((t) => (
        <Link
          key={t.id}
          aria-current={t.id === active ? "page" : undefined}
          href={"/resume?focus=" + t.id}
        >
          {t.name} ↗
        </Link>
      ))}
    </div>
  );
}
