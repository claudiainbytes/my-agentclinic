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
    <ul className="list">
      {agents.map((agent) => (
        <li key={agent.id}>
          <Link href={`/agents/${agent.id}`}>
            <strong>{agent.name}</strong>
          </Link>
          {agent.description && <p>{agent.description}</p>}
        </li>
      ))}
    </ul>
  );
}
