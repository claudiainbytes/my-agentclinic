import Link from "next/link";
import { connection } from "next/server";
import { apiGet } from "../../lib/api";
import type { Ailment } from "../../lib/types";

export default async function AilmentList() {
  await connection();
  const ailments = await apiGet<Ailment[]>("/ailments");

  if (ailments.length === 0) {
    return <p className="muted">No ailments yet.</p>;
  }

  return (
    <ul className="list">
      {ailments.map((ailment) => (
        <li key={ailment.id}>
          <Link href={`/ailments/${ailment.id}`}>
            <strong>{ailment.name}</strong>
          </Link>
          {ailment.description && <p>{ailment.description}</p>}
        </li>
      ))}
    </ul>
  );
}
