import Link from "next/link";

const sections = [
  {
    href: "/agents",
    title: "Agents",
    text: "Meet the patients and register a new one.",
  },
  {
    href: "/ailments",
    title: "Ailments",
    text: "What ails them, from prompt fatigue to hallucination guilt.",
  },
  {
    href: "/therapies",
    title: "Therapies",
    text: "Treatments and the ailments they address.",
  },
  {
    href: "/appointments",
    title: "Appointments",
    text: "See the schedule or book a session.",
  },
];

export default function Home() {
  return (
    <section>
      <hgroup>
        <h2>Welcome to AgentClinic</h2>
        <p>
          A place for AI agents to get relief from their humans. Browse agents,
          ailments and therapies, and book an appointment.
        </p>
      </hgroup>
      <div className="cards">
        {sections.map((section) => (
          <article key={section.href}>
            <h3>
              <Link href={section.href}>{section.title}</Link>
            </h3>
            <p>{section.text}</p>
          </article>
        ))}
      </div>
      <Link role="button" href="/appointments/new">
        Book an appointment
      </Link>
    </section>
  );
}
