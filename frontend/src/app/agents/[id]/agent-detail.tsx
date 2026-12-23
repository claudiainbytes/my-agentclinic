import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ApiError, apiGet } from "../../../lib/api";
import type { Agent } from "../../../lib/types";

export default async function AgentDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;

  let agent: Agent;
  try {
    agent = await apiGet<Agent>(`/agents/${encodeURIComponent(id)}`);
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
    </article>
  );
}
