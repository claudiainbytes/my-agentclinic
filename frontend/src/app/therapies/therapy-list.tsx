import { connection } from "next/server";
import { apiGet } from "../../lib/api";
import type { Therapy } from "../../lib/types";

export default async function TherapyList() {
  await connection();
  const therapies = await apiGet<Therapy[]>("/therapies");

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
        </li>
      ))}
    </ul>
  );
}
