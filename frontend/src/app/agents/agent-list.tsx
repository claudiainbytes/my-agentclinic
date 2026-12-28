import Link from "next/link";
import { connection } from "next/server";
import { apiGet } from "../../lib/api";
import type { Agent } from "../../lib/types";

export default async function AgentList() {
  await connection();
  const agents = await apiGet<Agent[]>("/agents");

  if (agents.length === 0) {
    return <p className="muted">No agents yet.</p>;
  }

  return (
    <div className="cards">
      {agents.map((agent) => (
        <article key={agent.id}>
          <h3>
            <Link href={`/agents/${agent.id}`}>{agent.name}</Link>
          </h3>
          <p>
            {agent.description || (
              <span className="muted">No description yet.</span>
            )}
          </p>
        </article>
      ))}
    </div>
  );
}
