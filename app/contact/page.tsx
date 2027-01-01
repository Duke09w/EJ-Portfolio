import { Contact } from "../ui";
export const metadata = { title: "Contact" };
export default function Page() {
  return (
    <main className="wrap" id="main">
      <section id="contact">
        <Contact form />
      </section>
    </main>
  );
}
