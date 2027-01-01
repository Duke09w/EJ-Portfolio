import Link from "next/link";
import data from "../data";
export const metadata = { title: "Privacy & Legal" };
export default function Privacy() {
  return (
    <main className="wrap detail policy" id="main">
      <Link href="/">← Portfolio</Link>
      <h1>Privacy &amp; Legal</h1>
      <h2>Visiting this portfolio</h2>
      <p>
        I’m Emmanuel Jean. This site presents my work and qualifications. I
        haven’t added advertising, analytics beacons or tracking cookies. Fonts,
        images and models load from the site. The hosting provider, Vercel, may
        process IP addresses, requested URLs, browser information and timestamps
        to deliver, diagnose and secure requests. Provider logs and retention
        depend on the hosting settings. See{" "}
        <a href="https://vercel.com/legal/privacy-policy">
          Vercel’s privacy policy
        </a>
        .
      </p>
      <h2>Preferences and interactions</h2>
      <p>
        Each page load starts in dark mode. Light mode stays in page memory.
        Compact view uses the <code>pro</code> key in local storage.
        Clear site data to reset it. The navigation terminal keeps its history in page memory.
        It opens portfolio pages and cannot run shell commands. Simulations use
        example data. Filters and drafting run in your browser. Avoid sharing
        sensitive information or typing secrets.
      </p>
      <h2>Contact and other sites</h2>
      <p>
        The draft tool does not submit a message. Copy writes to your device
        clipboard when permitted. Clipboard history or sync may retain it.
        LinkedIn handles messages you choose to send there. I use correspondence
        to respond to your inquiry. External links, including GitHub and
        LinkedIn, follow those services’ policies. For privacy, correction,
        accessibility or rights requests,{" "}
        <a href={data.social.linkedin}>contact me through LinkedIn</a>.
      </p>
      <h2>Credits and limits</h2>
      <p>
        Project descriptions distinguish coursework, personal experiments, team
        contributions and professional experience. They do not grant rights to
        team, employer or third-party materials or imply endorsement. Names and
        marks belong to their respective owners. Educational work does not imply
        professional licensure. SHIELD is an educational prototype, not a
        certified security or life-safety system. Do not rely on simulations for
        safety, security or hiring decisions.
      </p>
      <p>
        Three.js, React, Next.js, Lucide and other libraries have separate
        terms. Inter, Manrope and JetBrains Mono are locally hosted under the
        SIL Open Font License. GSAP uses its{" "}
        <a href="https://gsap.com/standard-license/">standard license</a>. See
        the <a href="/notices.txt">dependency notices and license texts</a>.
      </p>
    </main>
  );
}
