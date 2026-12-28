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
    <div className="cards">
      {ailments.map((ailment) => (
        <article key={ailment.id}>
          <h3>
            <Link href={`/ailments/${ailment.id}`}>{ailment.name}</Link>
          </h3>
          {ailment.description && <p>{ailment.description}</p>}
        </article>
      ))}
    </div>
  );
}
