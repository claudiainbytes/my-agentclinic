import Link from "next/link";
import { connection } from "next/server";
import { apiGet } from "../../lib/api";
import type { TherapyWithAilments } from "../../lib/types";

export default async function TherapyList() {
  await connection();
  const therapies = await apiGet<TherapyWithAilments[]>("/therapies");

  if (therapies.length === 0) {
    return <p className="muted">No therapies yet.</p>;
  }

  return (
    <div className="cards">
      {therapies.map((therapy) => (
        <article key={therapy.id}>
          <h3>{therapy.name}</h3>
          <p>
            <span className="pill">{therapy.durationMinutes} min</span>
          </p>
          {therapy.description && <p>{therapy.description}</p>}
          {therapy.ailments.length > 0 && (
            <p>
              Addresses:{" "}
              {therapy.ailments.map((ailment, i) => (
                <span key={ailment.id}>
                  {i > 0 && ", "}
                  <Link href={`/ailments/${ailment.id}`}>{ailment.name}</Link>
                </span>
              ))}
            </p>
          )}
        </article>
      ))}
    </div>
  );
}
