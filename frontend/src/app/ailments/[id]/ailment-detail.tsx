import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ApiError, apiGet } from "../../../lib/api";
import type { AilmentWithTherapies } from "../../../lib/types";

export default async function AilmentDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;

  let ailment: AilmentWithTherapies;
  try {
    ailment = await apiGet<AilmentWithTherapies>(
      `/ailments/${encodeURIComponent(id)}`,
    );
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) notFound();
    throw err;
  }

  return (
    <article>
      <h2>{ailment.name}</h2>
      <p>{ailment.description}</p>
      <h3>Therapies that help</h3>
      {ailment.therapies.length === 0 ? (
        <p className="muted">No therapies address this ailment yet.</p>
      ) : (
        <div className="cards">
          {ailment.therapies.map((therapy) => (
            <article key={therapy.id}>
              <h3>{therapy.name}</h3>
              <p>
                <span className="pill">{therapy.durationMinutes} min</span>
              </p>
              {therapy.description && <p>{therapy.description}</p>}
            </article>
          ))}
        </div>
      )}
    </article>
  );
}
