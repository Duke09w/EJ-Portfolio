import { connection } from "next/server";
import Link from "next/link";
import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "@fontsource-variable/jetbrains-mono";
import "./style.css";
import data, { site } from "./data";
import { Header } from "./ui";
export const metadata: Metadata = {
  icons: { icon: "/ej-mark.svg" },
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
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();
  return (
    <html lang="en">
      <body className="dark">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <footer className="wrap flex justify-between">
          <span>© {data.profile.name}</span>
          <Link href="/projects">Projects</Link>
          <Link href="/journal">Journal</Link>
          <Link href="/privacy">Privacy & Legal</Link>
          <Link href="/resume">Résumé</Link>
          <a href={data.social.linkedin}>LinkedIn</a>
          <a href={data.social.github}>GitHub</a>
          <a href="#main">Back to top ↑</a>
        </footer>
      </body>
    </html>
  );
}
