import { Contact } from "../ui";
export const metadata = { title: "Contact" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>;
}) {
  const business = (await searchParams).topic === "business";
  return (
    <main className="wrap" id="main">
      <section id="contact">
        <Contact form business={business} />
      </section>
    </main>
  );
}
