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
    <ul className="list">
      {therapies.map((therapy) => (
        <li key={therapy.id}>
          <strong>{therapy.name}</strong>{" "}
          <span className="muted">· {therapy.durationMinutes} min</span>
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
        </li>
      ))}
    </ul>
  );
}
