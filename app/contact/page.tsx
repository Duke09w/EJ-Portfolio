import { Contact } from "../ui";
export const metadata = { title: "Contact" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>;
}) {
  const { topic } = await searchParams;
  return (
    <main className="wrap" id="main">
      <section id="contact">
        <Contact
          key={topic}
          form
          business={topic === "collaboration" || topic === "business"}
          job={topic === "job"}
        />
      </section>
    </main>
  );
}
