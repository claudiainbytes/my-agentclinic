import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ApiError, apiGet } from "../../../lib/api";
import type { AgentWithAilments } from "../../../lib/types";

export default async function AgentDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;

  let agent: AgentWithAilments;
  try {
    agent = await apiGet<AgentWithAilments>(
      `/agents/${encodeURIComponent(id)}`,
    );
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) notFound();
    throw err;
  }

  return (
    <article>
      <h2>{agent.name}</h2>
      <p>{agent.description || "No description yet."}</p>
      <p className="muted">
        Registered {new Date(agent.createdAt).toLocaleDateString("en-US")}
      </p>
      <h3>Ailments</h3>
      {agent.ailments.length === 0 ? (
        <p className="muted">No ailments recorded.</p>
      ) : (
        <div className="cards">
          {agent.ailments.map((ailment) => (
            <article key={ailment.id}>
              <h3>{ailment.name}</h3>
              {ailment.description && <p>{ailment.description}</p>}
            </article>
          ))}
        </div>
      )}
    </article>
  );
}
