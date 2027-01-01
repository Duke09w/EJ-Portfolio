import Link from "next/link";
import { Gallery } from "../ui";
export const metadata = { title: "Project archive" };
export default function Archive() {
  return (
    <main className="wrap detail" id="main">
      <Link href="/#projects">← Selected projects</Link>
      <h1>Project archive</h1>
      <Gallery archive />
    </main>
  );
}
