import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./style.css";
import data, { site } from "./data";
import { Header } from "./ui";
import { Analytics } from "@vercel/analytics/next";
export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: {
    default: "Emmanuel Jean | Computer Engineering & Cybersecurity",
    template: "%s | Emmanuel Jean",
  },
  description: data.profile.bio,
  openGraph: {
    title: "Emmanuel Jean · Engineering portfolio",
    description: data.profile.bio,
    images: [data.assets.preview],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <footer className="wrap flex justify-between">
          <span>© {data.profile.name}</span>
          <a href="#main">Back to top ↑</a>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
